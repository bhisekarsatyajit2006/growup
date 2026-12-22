const express = require('express');
const { z } = require('zod');
const { listNotifications, sendTestNotification } = require('../controllers/notification.controller');
const { verifyJWT, authorizeRoles } = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');

const testSchema = z.object({
  channel: z.enum(['email', 'whatsapp']),
  to: z.string().trim().optional(),
  subject: z.string().trim().optional(),
  message: z.string().trim().min(2).max(1000),
});

const router = express.Router();

router.use(verifyJWT);

router.get('/', authorizeRoles('super_admin', 'admin', 'sales_manager', 'marketing_manager'), listNotifications);
router.post('/test', authorizeRoles('super_admin', 'admin'), validate(testSchema), sendTestNotification);

module.exports = router;
