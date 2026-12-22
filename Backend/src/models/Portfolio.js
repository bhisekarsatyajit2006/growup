const mongoose = require('mongoose');
const slugify = require('../utils/slugify');

const roiMetricSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    value: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const portfolioSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    slug: { type: String, unique: true, lowercase: true, trim: true, index: true },
    clientName: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true, index: true },
    service: { type: String, required: true, trim: true, index: true },
    summary: { type: String, required: true, trim: true },
    clientLogo: { type: String, trim: true, default: '' },
    images: { type: [String], default: [] },
    videoUrl: { type: String, trim: true, default: '' },
    roiResults: { type: [roiMetricSchema], default: [] },
    isFeatured: { type: Boolean, default: false },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

portfolioSchema.pre('validate', function setSlug(next) {
  if (!this.slug && this.title) {
    this.slug = slugify(this.title);
  }
  next();
});

module.exports = mongoose.model('Portfolio', portfolioSchema);
