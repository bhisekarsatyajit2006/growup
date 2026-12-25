const express = require('express');
const { z } = require('zod');
const { getSettings, updateSettings } = require('../controllers/settings.controller');
const { verifyJWT, authorizeRoles } = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');

const updateSettingsSchema = z.object({
  agencyName: z.string().trim().min(2).optional(),
  domain: z.string().trim().min(3).optional(),
  whatsappNumber: z.string().trim().min(8).optional(),
  whatsappMessageTemplate: z.string().trim().min(3).max(500).optional(),
  email: z.string().trim().email().optional(),
  address: z.string().trim().optional(),
  instagramUrl: z.string().trim().optional(),
  heroHeadline: z.string().trim().min(5).optional(),
  heroSubheadline: z.string().trim().optional(),
  seoDefaults: z
    .object({
      metaTitle: z.string().trim().optional(),
      metaDescription: z.string().trim().optional(),
      keywords: z.array(z.string().trim()).optional(),
    })
    .optional(),
});

const router = express.Router();

router.get('/', getSettings);
router.put('/', verifyJWT, authorizeRoles('super_admin', 'admin'), validate(updateSettingsSchema), updateSettings);

module.exports = router;
