const mongoose = require('mongoose');
const slugify = require('../utils/slugify');

const blogSectionSchema = new mongoose.Schema(
  {
    id: { type: String, trim: true, default: '' },
    type: {
      type: String,
      enum: ['heading_text', 'text', 'bullets', 'callout', 'quote', 'image'],
      default: 'heading_text',
    },
    heading: { type: String, trim: true, default: '' },
    body: { type: String, trim: true, default: '' },
    items: { type: [String], default: [] },
    image: { type: String, trim: true, default: '' },
    caption: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const blogCustomFieldSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true, maxlength: 80 },
    value: { type: String, required: true, trim: true, maxlength: 300 },
  },
  { _id: false }
);

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 180 },
    slug: { type: String, unique: true, lowercase: true, trim: true, index: true },
    excerpt: { type: String, required: true, trim: true, maxlength: 400 },
    content: { type: String, required: true },
    coverImage: { type: String, trim: true, default: '' },
    category: { type: String, trim: true, default: 'Digital Marketing', index: true },
    tags: { type: [String], default: [] },
    authorName: { type: String, trim: true, default: '' },
    readingTime: { type: String, trim: true, default: '' },
    sections: { type: [blogSectionSchema], default: [] },
    customFields: { type: [blogCustomFieldSchema], default: [] },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    isPublished: { type: Boolean, default: false, index: true },
    publishedAt: { type: Date, default: null },
    seoTitle: { type: String, trim: true, default: '' },
    seoDescription: { type: String, trim: true, default: '' },
  },
  { timestamps: true }
);

blogSchema.pre('validate', function setSlug(next) {
  if (!this.slug && this.title) {
    this.slug = slugify(this.title);
  }
  if (this.isPublished && !this.publishedAt) {
    this.publishedAt = new Date();
  }
  next();
});

module.exports = mongoose.model('Blog', blogSchema);
