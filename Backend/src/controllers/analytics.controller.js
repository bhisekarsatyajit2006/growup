const { Lead } = require('../models/Lead');
const { Client } = require('../models/Client');
const Service = require('../models/Service');
const Portfolio = require('../models/Portfolio');
const Blog = require('../models/Blog');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const getOverview = asyncHandler(async (_req, res) => {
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
  ]);

  const toMap = (arr) => arr.reduce((acc, item) => ({ ...acc, [item._id]: item.count }), {});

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
  };

  res.status(200).json(new ApiResponse(200, overview, 'Analytics overview fetched'));
});

module.exports = { getOverview };
