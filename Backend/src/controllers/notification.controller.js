const Notification = require('../models/Notification');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const { getPagination, buildPaginationMeta } = require('../utils/pagination');
const { sendEmailAlert, sendWhatsAppAlert } = require('../services/notificationService');

const listNotifications = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const filter = {};
  if (req.query.channel) filter.channel = req.query.channel;
  if (req.query.status) filter.status = req.query.status;

  const [notifications, total] = await Promise.all([
    Notification.find(filter).populate('relatedLead', 'fullName mobileNumber').sort({ createdAt: -1 }).skip(skip).limit(limit),
    Notification.countDocuments(filter),
  ]);

  res.status(200).json(
    new ApiResponse(200, { notifications }, 'Notifications fetched', buildPaginationMeta(page, limit, total))
  );
});

const sendTestNotification = asyncHandler(async (req, res) => {
  const { channel, to, subject, message } = req.body;
  const result =
    channel === 'whatsapp'
      ? await sendWhatsAppAlert({ to, message })
      : await sendEmailAlert({
          to: to || process.env.ADMIN_ALERT_EMAIL,
          subject: subject || '[GROWUP DIGITAL] Test Notification',
          text: message,
          html: `<p>${message}</p>`,
        });

  res.status(200).json(new ApiResponse(200, { result }, 'Test notification processed'));
});

module.exports = { listNotifications, sendTestNotification };
