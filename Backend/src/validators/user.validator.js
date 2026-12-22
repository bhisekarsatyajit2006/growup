const { z } = require('zod');
const { USER_ROLES } = require('../models/User');

const roleEnum = z.enum(USER_ROLES);

const createUserSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().trim().email('Valid email is required').toLowerCase(),
  password: z.string().min(8, 'Password must be at least 8 characters').max(128),
  role: roleEnum.default('content_manager'),
  isActive: z.boolean().optional(),
});

const updateUserSchema = z
  .object({
    name: z.string().trim().min(2).max(100).optional(),
    role: roleEnum.optional(),
    isActive: z.boolean().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

const updateRoleSchema = z.object({
  role: roleEnum,
});

module.exports = { createUserSchema, updateUserSchema, updateRoleSchema };
