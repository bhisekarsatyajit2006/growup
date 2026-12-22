const mongoose = require('mongoose');

const LEAD_STATUSES = ['new', 'contacted', 'qualified', 'converted', 'closed'];
const INQUIRY_TYPES = ['business_audit', 'contact'];

const leadSchema = new mongoose.Schema(
  {
    inquiryType: {
      type: String,
      enum: INQUIRY_TYPES,
      required: true,
    },
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      maxlength: 120,
    },
    businessName: {
      type: String,
      trim: true,
      default: '',
      maxlength: 160,
    },
    mobileNumber: {
      type: String,
      required: [true, 'Mobile number is required'],
      trim: true,
      maxlength: 25,
    },
    email: {
      type: String,
      lowercase: true,
      trim: true,
      default: '',
    },
    businessCategory: {
      type: String,
      trim: true,
      default: '',
    },
    requiredService: {
      type: String,
      trim: true,
      default: '',
    },
    instagramLink: {
      type: String,
      trim: true,
      default: '',
    },
    websiteLink: {
      type: String,
      trim: true,
      default: '',
    },
    message: {
      type: String,
      trim: true,
      default: '',
    },
    status: {
      type: String,
      enum: LEAD_STATUSES,
      default: 'new',
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    adminNotes: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { timestamps: true }
);

leadSchema.index({ status: 1, inquiryType: 1, createdAt: -1 });

const Lead = mongoose.model('Lead', leadSchema);

module.exports = { Lead, LEAD_STATUSES, INQUIRY_TYPES };
