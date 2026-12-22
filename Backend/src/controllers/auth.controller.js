const jwt = require('jsonwebtoken');
const { User } = require('../models/User');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const MAX_FAILED_LOGIN_ATTEMPTS = 5;
const LOCK_DURATION_MS = 15 * 60 * 1000;

const isHttpsDeployment = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);

const getCookieOptions = () => ({
  httpOnly: true,
  secure: isHttpsDeployment,
  sameSite: 'lax',
  path: '/',
});

const setNoStoreHeaders = (res) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.setHeader('Pragma', 'no-cache');
};

const issueTokens = async (user) => {
  const accessToken = user.generateAccessToken();
  const refreshToken = user.generateRefreshToken();
  user.refreshToken = refreshToken;
  user.failedLoginAttempts = 0;
  user.lockUntil = null;
  await user.save({ validateBeforeSave: false });
  return { accessToken, refreshToken };
};

const login = asyncHandler(async (req, res) => {
  setNoStoreHeaders(res);
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password +refreshToken +failedLoginAttempts +lockUntil');
  if (!user) {
    throw new ApiError(401, 'Invalid email or password');
  }

  if (user.lockUntil && user.lockUntil > new Date()) {
    const waitMinutes = Math.ceil((user.lockUntil.getTime() - Date.now()) / 60000);
    throw new ApiError(429, `Account temporarily locked due to failed attempts. Try again in ${waitMinutes} minute(s).`);
  }

  const passwordValid = await user.comparePassword(password);
  if (!passwordValid) {
    const attempts = (user.failedLoginAttempts || 0) + 1;
    const update = { failedLoginAttempts: attempts };
    if (attempts >= MAX_FAILED_LOGIN_ATTEMPTS) {
      update.lockUntil = new Date(Date.now() + LOCK_DURATION_MS);
      update.failedLoginAttempts = 0;
    }
    await User.updateOne({ _id: user._id }, { $set: update });
    throw new ApiError(401, 'Invalid email or password');
  }

  if (!user.isActive) {
    throw new ApiError(403, 'Account is deactivated. Contact administrator.');
  }

  const { accessToken, refreshToken } = await issueTokens(user);
  const cookieOptions = getCookieOptions();

  res
    .status(200)
    .cookie('accessToken', accessToken, cookieOptions)
    .cookie('refreshToken', refreshToken, cookieOptions)
    .json(new ApiResponse(200, { user: user.toJSON() }, 'Login successful'));
});

const logout = asyncHandler(async (req, res) => {
  setNoStoreHeaders(res);
  await User.findByIdAndUpdate(req.user._id, { $set: { refreshToken: null } });
  const cookieOptions = getCookieOptions();

  res
    .status(200)
    .clearCookie('accessToken', cookieOptions)
    .clearCookie('refreshToken', cookieOptions)
    .json(new ApiResponse(200, null, 'Logged out successfully'));
});

const refreshAccessToken = asyncHandler(async (req, res) => {
  setNoStoreHeaders(res);
  const incomingToken = req.cookies?.refreshToken || req.body?.refreshToken;
  if (!incomingToken) {
    throw new ApiError(401, 'Refresh token is required');
  }

  const secret = process.env.JWT_REFRESH_SECRET;
  if (!secret) {
    throw new ApiError(500, 'JWT_REFRESH_SECRET is not configured');
  }

  let decoded;
  try {
    decoded = jwt.verify(incomingToken, secret);
  } catch (err) {
    const message = err.name === 'TokenExpiredError' ? 'Refresh token expired' : 'Invalid refresh token';
    throw new ApiError(401, message);
  }

  const user = await User.findById(decoded._id).select('+refreshToken');
  if (!user || !user.isActive || user.refreshToken !== incomingToken) {
    throw new ApiError(401, 'Invalid or revoked refresh token');
  }

  const { accessToken, refreshToken } = await issueTokens(user);
  const cookieOptions = getCookieOptions();

  res
    .status(200)
    .cookie('accessToken', accessToken, cookieOptions)
    .cookie('refreshToken', refreshToken, cookieOptions)
    .json(new ApiResponse(200, { user: user.toJSON() }, 'Access token refreshed'));
});

const getCurrentUser = asyncHandler(async (req, res) => {
  setNoStoreHeaders(res);
  res.status(200).json(new ApiResponse(200, { user: req.user }, 'Current user fetched'));
});

const updateCredentials = asyncHandler(async (req, res) => {
  setNoStoreHeaders(res);
  const { currentPassword, newEmail, newPassword } = req.body;

  const user = await User.findById(req.user._id).select('+password +refreshToken');
  if (!user || !(await user.comparePassword(currentPassword))) {
    throw new ApiError(401, 'Current password is incorrect');
  }

  if (newEmail && newEmail !== user.email) {
    const duplicate = await User.findOne({ email: newEmail, _id: { $ne: user._id } });
    if (duplicate) {
      throw new ApiError(409, 'Email is already in use');
    }
    user.email = newEmail;
  }

  if (newPassword) {
    user.password = newPassword;
  }

  await user.save();
  const { accessToken, refreshToken } = await issueTokens(user);
  const cookieOptions = getCookieOptions();

  res
    .status(200)
    .cookie('accessToken', accessToken, cookieOptions)
    .cookie('refreshToken', refreshToken, cookieOptions)
    .json(new ApiResponse(200, { user: user.toJSON() }, 'Credentials updated successfully'));
});

module.exports = { login, logout, refreshAccessToken, getCurrentUser, updateCredentials };
