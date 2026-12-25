const crypto = require('crypto');
const { Lead } = require('../models/Lead');
const { Client } = require('../models/Client');
const Service = require('../models/Service');
const Portfolio = require('../models/Portfolio');
const Blog = require('../models/Blog');
const {
  KnownVisitor,
  DailyVisitorDedupe,
  DailyTrafficStats,
  PageTrafficStats,
  GlobalTrafficStats,
} = require('../models/SiteVisit');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const getIstDateKey = (offsetDays = 0) => {
  const target = new Date(Date.now() + offsetDays * 24 * 60 * 60 * 1000);
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(target);
};

const normalizeTrackedPath = (rawPath) => {
  const base = String(rawPath || '/')
    .split('?')[0]
    .split('#')[0]
    .trim();
  if (!base || base === '/') return '/';
  const cleaned = base.replace(/\/+$/, '');
  return (cleaned.startsWith('/') ? cleaned : `/${cleaned}`).slice(0, 160);
};

const inferDevice = (rawDevice, ua = '') => {
  if (rawDevice === 'mobile' || rawDevice === 'tablet' || rawDevice === 'desktop') return rawDevice;
  const lower = String(ua).toLowerCase();
  if (/ipad|tablet|playbook|silk/.test(lower)) return 'tablet';
  if (/mobi|android|iphone|ipod/.test(lower)) return 'mobile';
  return 'desktop';
};

const resolveVisitorId = (rawId, req) => {
  const cleaned = String(rawId || '')
    .replace(/[^a-zA-Z0-9_-]/g, '')
    .slice(0, 80);
  if (cleaned.length >= 8) return cleaned;

  const ip = String(req.ip || req.headers['x-forwarded-for'] || 'unknown');
  const ua = String(req.headers['user-agent'] || 'unknown');
  const salt = process.env.JWT_ACCESS_SECRET || 'growup-visit-salt';
  return `h_${crypto.createHash('sha256').update(`${ip}|${ua}|${salt}`).digest('hex').slice(0, 28)}`;
};

const recordVisit = asyncHandler(async (req, res) => {
  const cleanPath = normalizeTrackedPath(req.body?.path);
  if (cleanPath === '/admin' || cleanPath.startsWith('/admin/')) {
    return res.status(200).json(new ApiResponse(200, { tracked: false }, 'Admin routes are excluded'));
  }

  const visitorId = resolveVisitorId(req.body?.visitorId, req);
  const device = inferDevice(req.body?.device, req.headers['user-agent']);
  const dateKey = getIstDateKey(0);
  const now = new Date();
  const deviceField =
    device === 'mobile' ? 'mobileViews' : device === 'tablet' ? 'tabletViews' : 'desktopViews';

  const [knownRes, dedupeRes] = await Promise.all([
    KnownVisitor.updateOne(
      { visitorId },
      {
        $setOnInsert: { firstSeenAt: now },
        $set: { lastSeenAt: now, lastPath: cleanPath, device },
        $inc: { visitCount: 1 },
      },
      { upsert: true }
    ),
    DailyVisitorDedupe.updateOne(
      { date: dateKey, visitorId },
      { $setOnInsert: { createdAt: now } },
      { upsert: true }
    ),
    PageTrafficStats.updateOne(
      { path: cleanPath },
      { $inc: { views: 1 }, $set: { lastVisitedAt: now } },
      { upsert: true }
    ),
  ]);

  const isNewAllTimeVisitor = Boolean(knownRes?.upsertedCount);
  const isNewDailyVisitor = Boolean(dedupeRes?.upsertedCount);

  await Promise.all([
    DailyTrafficStats.updateOne(
      { date: dateKey },
      {
        $inc: {
          pageViews: 1,
          uniqueVisitors: isNewDailyVisitor ? 1 : 0,
          [deviceField]: 1,
        },
      },
      { upsert: true }
    ),
    GlobalTrafficStats.updateOne(
      { key: 'global' },
      {
        $inc: {
          totalPageViews: 1,
          totalUniqueVisitors: isNewAllTimeVisitor ? 1 : 0,
          [deviceField]: 1,
        },
      },
      { upsert: true }
    ),
  ]);

  res.status(200).json(new ApiResponse(200, { tracked: true }, 'Visit recorded'));
});

const getOverview = asyncHandler(async (_req, res) => {
  const todayKey = getIstDateKey(0);
  const last14Keys = Array.from({ length: 14 }, (_, idx) => getIstDateKey(idx - 13));
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

  const [
    totalLeads,
    leadsByStatusAgg,
    leadsByTypeAgg,
    totalClients,
    activeClients,
    revenueAgg,
    activeServices,
    portfolioCount,
    publishedBlogs,
    recentLeads,
    globalTraffic,
    knownVisitorsCount,
    last7DaysVisitors,
    dailyStatsDocs,
    topPages,
  ] = await Promise.all([
    Lead.countDocuments(),
    Lead.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    Lead.aggregate([{ $group: { _id: '$inquiryType', count: { $sum: 1 } } }]),
    Client.countDocuments(),
    Client.countDocuments({ status: 'active' }),
    Client.aggregate([{ $group: { _id: null, totalValue: { $sum: '$contractValue' } } }]),
    Service.countDocuments({ isActive: true }),
    Portfolio.countDocuments({ isPublished: true }),
    Blog.countDocuments({ isPublished: true }),
    Lead.find().select('fullName businessName inquiryType status requiredService createdAt').sort({ createdAt: -1 }).limit(5),
    GlobalTrafficStats.findOne({ key: 'global' }).lean(),
    KnownVisitor.countDocuments(),
    KnownVisitor.countDocuments({ lastSeenAt: { $gte: sevenDaysAgo } }),
    DailyTrafficStats.find({ date: { $in: last14Keys } }).lean(),
    PageTrafficStats.find().sort({ views: -1 }).limit(8).select('path views -_id').lean(),
  ]);

  const toMap = (arr) => arr.reduce((acc, item) => ({ ...acc, [item._id]: item.count }), {});
  const dailyMap = new Map(dailyStatsDocs.map((doc) => [doc.date, doc]));
  const dailyStats = last14Keys.map((date) => {
    const row = dailyMap.get(date);
    return {
      date,
      uniqueVisitors: row?.uniqueVisitors || 0,
      pageViews: row?.pageViews || 0,
    };
  });
  const todayStats = dailyMap.get(todayKey);

  const overview = {
    leads: {
      total: totalLeads,
      byStatus: toMap(leadsByStatusAgg),
      byInquiryType: toMap(leadsByTypeAgg),
      recent: recentLeads,
    },
    clients: {
      total: totalClients,
      active: activeClients,
      totalContractValue: revenueAgg[0]?.totalValue || 0,
    },
    content: {
      activeServices,
      portfolioCount,
      publishedBlogs,
    },
    visitors: {
      totalVisitors: Math.max(globalTraffic?.totalUniqueVisitors || 0, knownVisitorsCount || 0),
      totalPageViews: globalTraffic?.totalPageViews || 0,
      todayVisitors: todayStats?.uniqueVisitors || 0,
      todayPageViews: todayStats?.pageViews || 0,
      last7DaysVisitors: last7DaysVisitors || 0,
      devices: {
        mobile: globalTraffic?.mobileViews || 0,
        desktop: globalTraffic?.desktopViews || 0,
        tablet: globalTraffic?.tabletViews || 0,
      },
      dailyStats,
      topPages: topPages || [],
    },
  };

  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.status(200).json(new ApiResponse(200, overview, 'Analytics overview fetched'));
});

module.exports = { getOverview, recordVisit };
