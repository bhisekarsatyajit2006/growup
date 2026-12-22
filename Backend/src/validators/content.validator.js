const { z } = require('zod');

const serviceSchema = z.object({
  title: z.string().trim().min(2).max(140),
  slug: z.string().trim().optional(),
  shortDescription: z.string().trim().min(5).max(300),
  description: z.string().trim().min(10),
  icon: z.string().trim().optional().default(''),
  features: z.array(z.string().trim()).optional().default([]),
  deliverables: z.array(z.string().trim()).optional().default([]),
  startingPrice: z.string().trim().optional().default(''),
  isFeatured: z.boolean().optional().default(false),
  isActive: z.boolean().optional().default(true),
  order: z.number().int().optional().default(0),
});

const portfolioSchema = z.object({
  title: z.string().trim().min(2).max(160),
  slug: z.string().trim().optional(),
  clientName: z.string().trim().min(2),
  category: z.string().trim().min(2),
  service: z.string().trim().min(2),
  summary: z.string().trim().min(5),
  clientLogo: z.string().trim().optional().default(''),
  images: z.array(z.string().trim()).optional().default([]),
  videoUrl: z.string().trim().optional().default(''),
  roiResults: z.array(z.object({ label: z.string().trim(), value: z.string().trim() })).optional().default([]),
  isFeatured: z.boolean().optional().default(false),
  isPublished: z.boolean().optional().default(true),
});

const MAX_IMAGE_BYTES = 10 * 1024;

const isValidImageOrUnder10Kb = (val) => {
  if (!val) return true;
  if (!val.startsWith('data:')) return true;
  // Restrict data-URI uploads to safe raster image types (block SVG script XSS)
  const match = val.match(/^data:image\/(png|jpeg|jpg|webp|gif);base64,([A-Za-z0-9+/=]+)$/i);
  if (!match) return false;
  const decodedBytes = Buffer.from(match[2], 'base64').length;
  return decodedBytes < MAX_IMAGE_BYTES;
};

const imageFieldSchema = z
  .string()
  .trim()
  .optional()
  .default('')
  .refine(isValidImageOrUnder10Kb, {
    message: 'Uploaded image must be strictly less than 10 KB',
  });

const blogSectionSchema = z.object({
  id: z.string().trim().optional().default(''),
  type: z
    .enum(['heading_text', 'text', 'bullets', 'callout', 'quote', 'image'])
    .optional()
    .default('heading_text'),
  heading: z.string().trim().max(180).optional().default(''),
  body: z.string().trim().max(15000).optional().default(''),
  items: z.array(z.string().trim().max(500)).optional().default([]),
  image: imageFieldSchema,
  caption: z.string().trim().max(240).optional().default(''),
});

const blogCustomFieldSchema = z.object({
  label: z.string().trim().min(1).max(80),
  value: z.string().trim().min(1).max(300),
});

const blogSchema = z.object({
  title: z.string().trim().min(2).max(180),
  slug: z.string().trim().optional(),
  excerpt: z.string().trim().min(5).max(400),
  content: z.string().trim().min(10),
  coverImage: imageFieldSchema,
  category: z.string().trim().optional().default('Digital Marketing'),
  tags: z.array(z.string().trim()).optional().default([]),
  authorName: z.string().trim().max(120).optional().default(''),
  readingTime: z.string().trim().max(60).optional().default(''),
  sections: z.array(blogSectionSchema).optional().default([]),
  customFields: z.array(blogCustomFieldSchema).optional().default([]),
  isPublished: z.boolean().optional().default(false),
  seoTitle: z.string().trim().optional().default(''),
  seoDescription: z.string().trim().optional().default(''),
});

const testimonialSchema = z.object({
  clientName: z.string().trim().min(2).max(120),
  businessName: z.string().trim().min(2).max(160),
  designation: z.string().trim().optional().default(''),
  avatar: z.string().trim().optional().default(''),
  rating: z.number().min(1).max(5).optional().default(5),
  quote: z.string().trim().min(5).max(1000),
  service: z.string().trim().optional().default(''),
  isFeatured: z.boolean().optional().default(false),
  isPublished: z.boolean().optional().default(true),
});

module.exports = {
  createServiceSchema: serviceSchema,
  updateServiceSchema: serviceSchema.partial(),
  createPortfolioSchema: portfolioSchema,
  updatePortfolioSchema: portfolioSchema.partial(),
  createBlogSchema: blogSchema,
  updateBlogSchema: blogSchema.partial(),
  createTestimonialSchema: testimonialSchema,
  updateTestimonialSchema: testimonialSchema.partial(),
};
