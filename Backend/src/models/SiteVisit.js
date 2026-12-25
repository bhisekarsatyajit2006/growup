const mongoose = require('mongoose');

const knownVisitorSchema = new mongoose.Schema(
  {
    visitorId: { type: String, required: true, unique: true, trim: true, maxlength: 120 },
    firstSeenAt: { type: Date, default: Date.now },
    lastSeenAt: { type: Date, default: Date.now, index: true },
    lastPath: { type: String, trim: true, default: '/' },
    device: { type: String, enum: ['mobile', 'desktop', 'tablet'], default: 'desktop' },
    visitCount: { type: Number, default: 1, min: 1 },
  },
  { timestamps: false }
);

const dailyVisitorDedupeSchema = new mongoose.Schema(
  {
    date: { type: String, required: true, trim: true },
    visitorId: { type: String, required: true, trim: true },
    createdAt: { type: Date, default: Date.now, expires: 60 * 60 * 24 * 60 },
  },
  { timestamps: false }
);
dailyVisitorDedupeSchema.index({ date: 1, visitorId: 1 }, { unique: true });

const dailyTrafficStatsSchema = new mongoose.Schema(
  {
    date: { type: String, required: true, unique: true, trim: true },
    uniqueVisitors: { type: Number, default: 0, min: 0 },
    pageViews: { type: Number, default: 0, min: 0 },
    mobileViews: { type: Number, default: 0, min: 0 },
    desktopViews: { type: Number, default: 0, min: 0 },
    tabletViews: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

const pageTrafficStatsSchema = new mongoose.Schema(
  {
    path: { type: String, required: true, unique: true, trim: true, maxlength: 200 },
    views: { type: Number, default: 0, min: 0 },
    lastVisitedAt: { type: Date, default: Date.now },
  },
  { timestamps: false }
);

const globalTrafficStatsSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'global', unique: true },
    totalUniqueVisitors: { type: Number, default: 0, min: 0 },
    totalPageViews: { type: Number, default: 0, min: 0 },
    mobileViews: { type: Number, default: 0, min: 0 },
    desktopViews: { type: Number, default: 0, min: 0 },
    tabletViews: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

const KnownVisitor = mongoose.models.KnownVisitor || mongoose.model('KnownVisitor', knownVisitorSchema);
const DailyVisitorDedupe =
  mongoose.models.DailyVisitorDedupe || mongoose.model('DailyVisitorDedupe', dailyVisitorDedupeSchema);
const DailyTrafficStats =
  mongoose.models.DailyTrafficStats || mongoose.model('DailyTrafficStats', dailyTrafficStatsSchema);
const PageTrafficStats =
  mongoose.models.PageTrafficStats || mongoose.model('PageTrafficStats', pageTrafficStatsSchema);
const GlobalTrafficStats =
  mongoose.models.GlobalTrafficStats || mongoose.model('GlobalTrafficStats', globalTrafficStatsSchema);

module.exports = {
  KnownVisitor,
  DailyVisitorDedupe,
  DailyTrafficStats,
  PageTrafficStats,
  GlobalTrafficStats,
};
