const { z } = require('zod');

const strongPasswordSchema = z
  .string()
  .min(10, 'Password must be at least 10 characters')
  .max(128, 'Password cannot exceed 128 characters')
  .regex(/[A-Z]/, 'Password must include an uppercase letter')
  .regex(/[a-z]/, 'Password must include a lowercase letter')
  .regex(/[0-9]/, 'Password must include a number')
  .regex(/[^A-Za-z0-9]/, 'Password must include a special character');

const loginSchema = z.object({
  email: z.string().trim().email('Valid email is required').toLowerCase(),
  password: z.string().min(1, 'Password is required'),
});

const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1).optional(),
});

const updateCredentialsSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newEmail: z.string().trim().email('Valid email is required').toLowerCase().optional(),
    newPassword: strongPasswordSchema.optional(),
  })
  .refine((data) => Boolean(data.newEmail || data.newPassword), {
    message: 'Provide a new email or a new password',
  });

module.exports = {
  loginSchema,
  refreshTokenSchema,
  updateCredentialsSchema,
  strongPasswordSchema,
};
