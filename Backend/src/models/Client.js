const mongoose = require('mongoose');

const CLIENT_STATUSES = ['active', 'paused', 'completed', 'churned'];

const clientSchema = new mongoose.Schema(
  {
    businessName: {
      type: String,
      required: [true, 'Business name is required'],
      trim: true,
      maxlength: 160,
    },
    contactPerson: {
      type: String,
      required: [true, 'Contact person is required'],
      trim: true,
      maxlength: 120,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      maxlength: 25,
    },
    email: {
      type: String,
      lowercase: true,
      trim: true,
      default: '',
    },
    activeServices: {
      type: [String],
      default: [],
    },
    contractValue: {
      type: Number,
      min: 0,
      default: 0,
    },
    status: {
      type: String,
      enum: CLIENT_STATUSES,
      default: 'active',
    },
    convertedFromLead: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Lead',
      unique: true,
      sparse: true,
    },
    notes: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { timestamps: true }
);

clientSchema.index({ status: 1, createdAt: -1 });

const Client = mongoose.model('Client', clientSchema);

module.exports = { Client, CLIENT_STATUSES };
