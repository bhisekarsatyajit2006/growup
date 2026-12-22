const express = require('express');
const {
  submitAuditLead,
  submitContactLead,
  listLeads,
  getLeadById,
  updateLead,
  assignLead,
  deleteLead,
} = require('../controllers/lead.controller');
const { verifyJWT, authorizeRoles } = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const {
  auditLeadSchema,
  contactLeadSchema,
  updateLeadSchema,
  assignLeadSchema,
} = require('../validators/lead.validator');

const router = express.Router();

router.post('/audit', validate(auditLeadSchema), submitAuditLead);
router.post('/contact', validate(contactLeadSchema), submitContactLead);

router.use(verifyJWT);

router.get('/', authorizeRoles('super_admin', 'admin', 'sales_manager', 'marketing_manager'), listLeads);
router.get('/:id', authorizeRoles('super_admin', 'admin', 'sales_manager', 'marketing_manager'), getLeadById);
router.patch('/:id', authorizeRoles('super_admin', 'admin', 'sales_manager'), validate(updateLeadSchema), updateLead);
router.patch('/:id/assign', authorizeRoles('super_admin', 'admin', 'sales_manager'), validate(assignLeadSchema), assignLead);
router.delete('/:id', authorizeRoles('super_admin', 'admin'), deleteLead);

module.exports = router;
