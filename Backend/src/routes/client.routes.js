const express = require('express');
const {
  convertLeadToClient,
  createClient,
  listClients,
  getClientById,
  updateClient,
  deleteClient,
} = require('../controllers/client.controller');
const { verifyJWT, authorizeRoles } = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const {
  createClientSchema,
  updateClientSchema,
  convertLeadSchema,
} = require('../validators/client.validator');

const router = express.Router();

router.use(verifyJWT);

router.post('/convert/:leadId', authorizeRoles('super_admin', 'admin', 'sales_manager'), validate(convertLeadSchema), convertLeadToClient);
router.get('/', authorizeRoles('super_admin', 'admin', 'sales_manager', 'marketing_manager'), listClients);
router.post('/', authorizeRoles('super_admin', 'admin', 'sales_manager'), validate(createClientSchema), createClient);
router.get('/:id', authorizeRoles('super_admin', 'admin', 'sales_manager', 'marketing_manager'), getClientById);
router.patch('/:id', authorizeRoles('super_admin', 'admin', 'sales_manager'), validate(updateClientSchema), updateClient);
router.delete('/:id', authorizeRoles('super_admin', 'admin'), deleteClient);

module.exports = router;
