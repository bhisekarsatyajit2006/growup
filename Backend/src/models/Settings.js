const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'global', unique: true },
    agencyName: { type: String, trim: true, default: 'GROWUP DIGITAL' },
    domain: { type: String, trim: true, default: 'growupdigitalagency.com' },
    whatsappNumber: { type: String, trim: true, default: '+91 8698591447' },
    whatsappMessageTemplate: {
      type: String,
      trim: true,
      default: 'Hello Grow-Up Digital Marketing Agency! I would like to discuss growing my business.',
    },
    email: { type: String, trim: true, lowercase: true, default: 'growupdigital.mh27@gmail.com' },
    address: { type: String, trim: true, default: 'Amravati, Maharashtra, India' },
    instagramUrl: {
      type: String,
      trim: true,
      default: 'https://www.instagram.com/growupdigital_mh27?utm_source=ig_web_button_share_sheet&fqnt=ZDNlZDc0MzIxNw==',
    },
    heroHeadline: {
      type: String,
      trim: true,
      default: 'Scale Your Business With Performance-Driven Digital Growth',
    },
    heroSubheadline: {
      type: String,
      trim: true,
      default: 'Full-stack digital marketing, branding, web development & ROI campaigns from Amravati.',
    },
    seoDefaults: {
      metaTitle: { type: String, trim: true, default: 'GROWUP DIGITAL | Digital Marketing Agency' },
      metaDescription: {
        type: String,
        trim: true,
        default: 'GROWUP DIGITAL (growupdigitalagency.com) - Performance marketing, SEO, web & content growth agency in Amravati, MH.',
      },
      keywords: { type: [String], default: ['digital marketing', 'SEO', 'Amravati', 'GROWUP DIGITAL'] },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Settings', settingsSchema);
