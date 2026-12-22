const Service = require('../models/Service');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const listServices = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.active !== 'all') {
    filter.isActive = req.query.active === 'false' ? false : true;
  }
  if (req.query.featured === 'true') filter.isFeatured = true;

  const services = await Service.find(filter).sort({ order: 1, createdAt: 1 });
  res.status(200).json(new ApiResponse(200, { services }, 'Services fetched'));
});

const getServiceBySlug = asyncHandler(async (req, res) => {
  const service = await Service.findOne({ slug: req.params.slug.toLowerCase() });
  if (!service) throw new ApiError(404, 'Service not found');
  res.status(200).json(new ApiResponse(200, { service }, 'Service fetched'));
});

const createService = asyncHandler(async (req, res) => {
  const service = await Service.create(req.body);
  res.status(201).json(new ApiResponse(201, { service }, 'Service created'));
});

const updateService = asyncHandler(async (req, res) => {
  const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!service) throw new ApiError(404, 'Service not found');
  res.status(200).json(new ApiResponse(200, { service }, 'Service updated'));
});

const deleteService = asyncHandler(async (req, res) => {
  const service = await Service.findByIdAndDelete(req.params.id);
  if (!service) throw new ApiError(404, 'Service not found');
  res.status(200).json(new ApiResponse(200, null, 'Service deleted'));
});

module.exports = {
  listServices,
  getServiceBySlug,
  createService,
  updateService,
  deleteService,
};
