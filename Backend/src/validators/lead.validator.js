const { z } = require('zod');
const { LEAD_STATUSES } = require('../models/Lead');

const auditLeadSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  businessName: z.string().trim().min(2).max(160),
  mobileNumber: z.string().trim().min(8).max(25),
  email: z.string().trim().email().toLowerCase().optional().or(z.literal('')),
  businessCategory: z.string().trim().min(2).max(120),
  requiredService: z.string().trim().min(2).max(120),
  instagramLink: z.string().trim().max(300).optional().default(''),
  websiteLink: z.string().trim().max(300).optional().default(''),
  message: z.string().trim().max(2000).optional().default(''),
});

const contactLeadSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  mobileNumber: z.string().trim().min(8).max(25),
  email: z.string().trim().email().toLowerCase().optional().or(z.literal('')),
  businessName: z.string().trim().max(160).optional().default(''),
  requiredService: z.string().trim().max(120).optional().default(''),
  message: z.string().trim().min(2).max(2000),
});

const updateLeadSchema = z
  .object({
    status: z.enum(LEAD_STATUSES).optional(),
    adminNotes: z.string().trim().max(2000).optional(),
    requiredService: z.string().trim().max(120).optional(),
    businessCategory: z.string().trim().max(120).optional(),
    businessName: z.string().trim().max(160).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field is required',
  });

const assignLeadSchema = z.object({
  assignedTo: z.string().trim().min(1).nullable(),
});

module.exports = {
  auditLeadSchema,
  contactLeadSchema,
  updateLeadSchema,
  assignLeadSchema,
};
