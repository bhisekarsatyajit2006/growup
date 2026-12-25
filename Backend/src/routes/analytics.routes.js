const express = require('express');
const { z } = require('zod');
const { getOverview, recordVisit } = require('../controllers/analytics.controller');
const { verifyJWT, authorizeRoles } = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');

const visitSchema = z.object({
  visitorId: z.string().trim().max(120).optional(),
  path: z.string().trim().max(240).optional(),
  device: z.enum(['mobile', 'desktop', 'tablet']).optional(),
});

const router = express.Router();

router.post('/visit', validate(visitSchema), recordVisit);

router.get(
  '/overview',
  verifyJWT,
  authorizeRoles('super_admin', 'admin', 'marketing_manager', 'sales_manager'),
  getOverview
);

module.exports = router;
