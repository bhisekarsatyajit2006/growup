const Blog = require('../models/Blog');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const { getPagination, buildPaginationMeta } = require('../utils/pagination');

const listBlogs = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const filter = {};
  if (req.query.published !== 'all') {
    filter.isPublished = req.query.published === 'false' ? false : true;
  }
  if (req.query.category) filter.category = new RegExp(`^${req.query.category.trim()}$`, 'i');
  if (req.query.tag) filter.tags = req.query.tag.trim();

  const [blogs, total] = await Promise.all([
    Blog.find(filter).populate('author', 'name email').sort({ createdAt: -1 }).skip(skip).limit(limit),
    Blog.countDocuments(filter),
  ]);

  res.status(200).json(new ApiResponse(200, { blogs }, 'Blogs fetched', buildPaginationMeta(page, limit, total)));
});

const getBlogBySlug = asyncHandler(async (req, res) => {
  const blog = await Blog.findOne({ slug: req.params.slug.toLowerCase() }).populate('author', 'name email');
  if (!blog) throw new ApiError(404, 'Blog post not found');
  res.status(200).json(new ApiResponse(200, { blog }, 'Blog fetched'));
});

const createBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.create({ ...req.body, author: req.user._id });
  res.status(201).json(new ApiResponse(201, { blog }, 'Blog created'));
});

const updateBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!blog) throw new ApiError(404, 'Blog post not found');
  res.status(200).json(new ApiResponse(200, { blog }, 'Blog updated'));
});

const toggleBlogPublish = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) throw new ApiError(404, 'Blog post not found');

  blog.isPublished = !blog.isPublished;
  blog.publishedAt = blog.isPublished ? new Date() : null;
  await blog.save();

  res.status(200).json(new ApiResponse(200, { blog }, `Blog ${blog.isPublished ? 'published' : 'unpublished'}`));
});

const deleteBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findByIdAndDelete(req.params.id);
  if (!blog) throw new ApiError(404, 'Blog post not found');
  res.status(200).json(new ApiResponse(200, null, 'Blog deleted'));
});

module.exports = {
  listBlogs,
  getBlogBySlug,
  createBlog,
  updateBlog,
  toggleBlogPublish,
  deleteBlog,
};
