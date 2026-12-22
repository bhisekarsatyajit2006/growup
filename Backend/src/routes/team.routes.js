const express = require('express');
const { z } = require('zod');
const {
  listTeam,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
} = require('../controllers/team.controller');
const { verifyJWT, authorizeRoles } = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');

const teamSchema = z.object({
  name: z.string().trim().min(2).max(120),
  designation: z.string().trim().min(2).max(120),
  department: z.string().trim().optional().default(''),
  bio: z.string().trim().max(600).optional().default(''),
  avatar: z.string().trim().optional().default(''),
  email: z.string().trim().email().toLowerCase().optional().or(z.literal('')),
  phone: z.string().trim().optional().default(''),
  socialLinks: z.object({ linkedin: z.string().optional(), instagram: z.string().optional() }).optional(),
  userAccount: z.string().trim().nullable().optional(),
  isActive: z.boolean().optional().default(true),
  order: z.number().int().optional().default(0),
});

const router = express.Router();

router.get('/', listTeam);
router.post('/', verifyJWT, authorizeRoles('super_admin', 'admin'), validate(teamSchema), createTeamMember);
router.patch('/:id', verifyJWT, authorizeRoles('super_admin', 'admin'), validate(teamSchema.partial()), updateTeamMember);
router.delete('/:id', verifyJWT, authorizeRoles('super_admin', 'admin'), deleteTeamMember);

module.exports = router;
