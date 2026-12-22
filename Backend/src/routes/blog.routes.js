const express = require('express');
const {
  listBlogs,
  getBlogBySlug,
  createBlog,
  updateBlog,
  toggleBlogPublish,
  deleteBlog,
} = require('../controllers/blog.controller');
const { verifyJWT, authorizeRoles } = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const { createBlogSchema, updateBlogSchema } = require('../validators/content.validator');

const router = express.Router();
const contentRoles = authorizeRoles('super_admin', 'admin', 'content_manager', 'marketing_manager');

router.get('/', listBlogs);
router.get('/:slug', getBlogBySlug);

router.post('/', verifyJWT, contentRoles, validate(createBlogSchema), createBlog);
router.patch('/:id', verifyJWT, contentRoles, validate(updateBlogSchema), updateBlog);
router.patch('/:id/publish', verifyJWT, contentRoles, toggleBlogPublish);
router.delete('/:id', verifyJWT, authorizeRoles('super_admin', 'admin'), deleteBlog);

module.exports = router;
