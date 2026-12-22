const { z } = require('zod');
const { CLIENT_STATUSES } = require('../models/Client');

const createClientSchema = z.object({
  businessName: z.string().trim().min(2).max(160),
  contactPerson: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(8).max(25),
  email: z.string().trim().email().toLowerCase().optional().or(z.literal('')),
  activeServices: z.array(z.string().trim().min(1)).optional().default([]),
  contractValue: z.number().min(0).optional().default(0),
  status: z.enum(CLIENT_STATUSES).optional().default('active'),
  notes: z.string().trim().max(2000).optional().default(''),
});

const updateClientSchema = createClientSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field is required',
  });

const convertLeadSchema = z.object({
  businessName: z.string().trim().min(2).max(160).optional(),
  activeServices: z.array(z.string().trim().min(1)).optional(),
  contractValue: z.number().min(0).optional(),
  status: z.enum(CLIENT_STATUSES).optional(),
  notes: z.string().trim().max(2000).optional(),
});

module.exports = { createClientSchema, updateClientSchema, convertLeadSchema };
