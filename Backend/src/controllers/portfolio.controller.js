const Portfolio = require('../models/Portfolio');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const { getPagination, buildPaginationMeta } = require('../utils/pagination');

const listPortfolio = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const filter = {};
  if (req.query.published !== 'all') {
    filter.isPublished = req.query.published === 'false' ? false : true;
  }
  if (req.query.category) filter.category = new RegExp(`^${req.query.category.trim()}$`, 'i');
  if (req.query.service) filter.service = new RegExp(req.query.service.trim(), 'i');
  if (req.query.featured === 'true') filter.isFeatured = true;

  const [items, total] = await Promise.all([
    Portfolio.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Portfolio.countDocuments(filter),
  ]);

  res.status(200).json(new ApiResponse(200, { portfolio: items }, 'Portfolio fetched', buildPaginationMeta(page, limit, total)));
});

const getPortfolioBySlug = asyncHandler(async (req, res) => {
  const item = await Portfolio.findOne({ slug: req.params.slug.toLowerCase() });
  if (!item) throw new ApiError(404, 'Portfolio item not found');
  res.status(200).json(new ApiResponse(200, { portfolio: item }, 'Portfolio item fetched'));
});

const createPortfolio = asyncHandler(async (req, res) => {
  const item = await Portfolio.create(req.body);
  res.status(201).json(new ApiResponse(201, { portfolio: item }, 'Portfolio item created'));
});

const updatePortfolio = asyncHandler(async (req, res) => {
  const item = await Portfolio.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!item) throw new ApiError(404, 'Portfolio item not found');
  res.status(200).json(new ApiResponse(200, { portfolio: item }, 'Portfolio item updated'));
});

const deletePortfolio = asyncHandler(async (req, res) => {
  const item = await Portfolio.findByIdAndDelete(req.params.id);
  if (!item) throw new ApiError(404, 'Portfolio item not found');
  res.status(200).json(new ApiResponse(200, null, 'Portfolio item deleted'));
});

module.exports = {
  listPortfolio,
  getPortfolioBySlug,
  createPortfolio,
  updatePortfolio,
  deletePortfolio,
};
