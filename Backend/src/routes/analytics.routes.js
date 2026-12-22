const express = require('express');
const { getOverview } = require('../controllers/analytics.controller');
const { verifyJWT, authorizeRoles } = require('../middlewares/auth.middleware');

const router = express.Router();

router.get(
  '/overview',
  verifyJWT,
  authorizeRoles('super_admin', 'admin', 'marketing_manager', 'sales_manager'),
  getOverview
);

module.exports = router;
