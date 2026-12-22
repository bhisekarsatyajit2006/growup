const express = require('express');
const {
  listTestimonials,
  createTestimonial,
  createPublicTestimonial,
  updateTestimonial,
  deleteTestimonial,
} = require('../controllers/testimonial.controller');
const { verifyJWT, authorizeRoles } = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const { createTestimonialSchema, updateTestimonialSchema } = require('../validators/content.validator');

const router = express.Router();
const contentRoles = authorizeRoles('super_admin', 'admin', 'content_manager', 'marketing_manager');

router.get('/', listTestimonials);
router.post('/public', validate(createTestimonialSchema), createPublicTestimonial);

router.post('/', verifyJWT, contentRoles, validate(createTestimonialSchema), createTestimonial);
router.patch('/:id', verifyJWT, contentRoles, validate(updateTestimonialSchema), updateTestimonial);
router.delete('/:id', verifyJWT, authorizeRoles('super_admin', 'admin'), deleteTestimonial);

module.exports = router;
