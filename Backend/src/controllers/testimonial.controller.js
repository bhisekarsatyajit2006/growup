const Testimonial = require('../models/Testimonial');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const listTestimonials = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.published !== 'all') {
    filter.isPublished = req.query.published === 'false' ? false : true;
  }
  if (req.query.featured === 'true') filter.isFeatured = true;

  const testimonials = await Testimonial.find(filter).sort({ createdAt: -1 });
  res.status(200).json(new ApiResponse(200, { testimonials }, 'Testimonials fetched'));
});

const createTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.create(req.body);
  res.status(201).json(new ApiResponse(201, { testimonial }, 'Testimonial created'));
});

const createPublicTestimonial = asyncHandler(async (req, res) => {
  const { clientName, businessName, rating, quote } = req.body;
  const testimonial = await Testimonial.create({
    clientName,
    businessName,
    rating,
    quote,
    isFeatured: false,
    isPublished: true,
  });
  res.status(201).json(new ApiResponse(201, { testimonial }, 'Review submitted'));
});

const updateTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!testimonial) throw new ApiError(404, 'Testimonial not found');
  res.status(200).json(new ApiResponse(200, { testimonial }, 'Testimonial updated'));
});

const deleteTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
  if (!testimonial) throw new ApiError(404, 'Testimonial not found');
  res.status(200).json(new ApiResponse(200, null, 'Testimonial deleted'));
});

module.exports = {
  listTestimonials,
  createTestimonial,
  createPublicTestimonial,
  updateTestimonial,
  deleteTestimonial,
};
