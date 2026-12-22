const ActivityLog = require('../models/ActivityLog');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const { getPagination, buildPaginationMeta } = require('../utils/pagination');

const listActivityLogs = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const filter = {};
  if (req.query.method) filter.method = req.query.method.toUpperCase();
  if (req.query.actor) filter.actor = req.query.actor;

  const [logs, total] = await Promise.all([
    ActivityLog.find(filter).populate('actor', 'name email role').sort({ createdAt: -1 }).skip(skip).limit(limit),
    ActivityLog.countDocuments(filter),
  ]);

  res.status(200).json(new ApiResponse(200, { logs }, 'Activity logs fetched', buildPaginationMeta(page, limit, total)));
});

module.exports = { listActivityLogs };
