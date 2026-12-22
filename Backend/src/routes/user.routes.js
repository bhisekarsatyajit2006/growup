const express = require('express');
const {
  createUser,
  listUsers,
  getUserById,
  updateUser,
  updateUserRole,
  deleteUser,
} = require('../controllers/user.controller');
const { verifyJWT, authorizeRoles } = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const {
  createUserSchema,
  updateUserSchema,
  updateRoleSchema,
} = require('../validators/user.validator');

const router = express.Router();

router.use(verifyJWT, authorizeRoles('super_admin', 'admin'));

router.route('/').get(listUsers).post(validate(createUserSchema), createUser);
router.route('/:id').get(getUserById).patch(validate(updateUserSchema), updateUser).delete(deleteUser);
router.patch('/:id/role', validate(updateRoleSchema), updateUserRole);

module.exports = router;
