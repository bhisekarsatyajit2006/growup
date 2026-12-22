const express = require('express');
const {
  listServices,
  getServiceBySlug,
  createService,
  updateService,
  deleteService,
} = require('../controllers/service.controller');
const { verifyJWT, authorizeRoles } = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const { createServiceSchema, updateServiceSchema } = require('../validators/content.validator');

const router = express.Router();
const contentRoles = authorizeRoles('super_admin', 'admin', 'content_manager', 'marketing_manager');

router.get('/', listServices);
router.get('/:slug', getServiceBySlug);

router.post('/', verifyJWT, contentRoles, validate(createServiceSchema), createService);
router.patch('/:id', verifyJWT, contentRoles, validate(updateServiceSchema), updateService);
router.delete('/:id', verifyJWT, authorizeRoles('super_admin', 'admin'), deleteService);

module.exports = router;
