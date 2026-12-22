const { User } = require('../models/User');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const assertCanManageTarget = (actor, targetRole) => {
  if (targetRole === 'super_admin' && actor.role !== 'super_admin') {
    throw new ApiError(403, 'Only super_admin can manage super_admin accounts');
  }
};

const findTargetOrThrow = async (id) => {
  const user = await User.findById(id);
  if (!user) {
    throw new ApiError(404, 'User not found');
  }
  return user;
};

const createUser = asyncHandler(async (req, res) => {
  const { name, email, password, role, isActive } = req.body;
  assertCanManageTarget(req.user, role);

  const existing = await User.findOne({ email });
  if (existing) {
    throw new ApiError(409, 'A user with this email already exists');
  }

  const user = await User.create({ name, email, password, role, isActive });
  res.status(201).json(new ApiResponse(201, { user }, 'Team account created'));
});

const listUsers = asyncHandler(async (req, res) => {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100);
  const filter = {};

  if (req.query.role) filter.role = req.query.role;
  if (req.query.isActive !== undefined) filter.isActive = req.query.isActive === 'true';
  if (req.query.search) {
    const regex = new RegExp(req.query.search.trim(), 'i');
    filter.$or = [{ name: regex }, { email: regex }];
  }

  const [users, total] = await Promise.all([
    User.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    User.countDocuments(filter),
  ]);

  res.status(200).json(
    new ApiResponse(200, { users }, 'Users fetched', {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    })
  );
});

const getUserById = asyncHandler(async (req, res) => {
  const user = await findTargetOrThrow(req.params.id);
  res.status(200).json(new ApiResponse(200, { user }, 'User fetched'));
});

const applyUserUpdate = async (req, res) => {
  const user = await findTargetOrThrow(req.params.id);
  assertCanManageTarget(req.user, user.role);

  if (req.body.role) {
    assertCanManageTarget(req.user, req.body.role);
  }

  if (user._id.equals(req.user._id) && (req.body.role || req.body.isActive === false)) {
    throw new ApiError(400, 'Cannot change your own role or deactivate your own account');
  }

  Object.assign(user, req.body);
  await user.save();

  res.status(200).json(new ApiResponse(200, { user }, 'User updated'));
};

const updateUser = asyncHandler(applyUserUpdate);
const updateUserRole = asyncHandler(applyUserUpdate);

const deleteUser = asyncHandler(async (req, res) => {
  const user = await findTargetOrThrow(req.params.id);
  assertCanManageTarget(req.user, user.role);

  if (user._id.equals(req.user._id)) {
    throw new ApiError(400, 'Cannot delete your own account');
  }

  await user.deleteOne();
  res.status(200).json(new ApiResponse(200, null, 'User deleted'));
});

module.exports = {
  createUser,
  listUsers,
  getUserById,
  updateUser,
  updateUserRole,
  deleteUser,
};
