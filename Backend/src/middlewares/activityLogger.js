const ActivityLog = require('../models/ActivityLog');

const MUTATING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

const activityLogger = (req, res, next) => {
  if (!MUTATING_METHODS.has(req.method)) {
    return next();
  }

  res.on('finish', () => {
    ActivityLog.create({
      actor: req.user?._id || null,
      actorEmail: req.user?.email || 'anonymous',
      actorRole: req.user?.role || 'public',
      method: req.method,
      path: req.originalUrl,
      statusCode: res.statusCode,
      ip: req.ip || '',
      userAgent: req.get('user-agent') || '',
    }).catch((err) => {
      console.error('Activity log error:', err.message);
    });
  });

  next();
};

module.exports = activityLogger;
