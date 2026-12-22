const express = require('express');
const {
  listPortfolio,
  getPortfolioBySlug,
  createPortfolio,
  updatePortfolio,
  deletePortfolio,
} = require('../controllers/portfolio.controller');
const { verifyJWT, authorizeRoles } = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const { createPortfolioSchema, updatePortfolioSchema } = require('../validators/content.validator');

const router = express.Router();
const contentRoles = authorizeRoles('super_admin', 'admin', 'content_manager', 'marketing_manager');

router.get('/', listPortfolio);
router.get('/:slug', getPortfolioBySlug);

router.post('/', verifyJWT, contentRoles, validate(createPortfolioSchema), createPortfolio);
router.patch('/:id', verifyJWT, contentRoles, validate(updatePortfolioSchema), updatePortfolio);
router.delete('/:id', verifyJWT, authorizeRoles('super_admin', 'admin'), deletePortfolio);

module.exports = router;
