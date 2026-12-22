const express = require('express');
const rateLimit = require('express-rate-limit');
const {
  login,
  logout,
  refreshAccessToken,
  getCurrentUser,
  updateCredentials,
} = require('../controllers/auth.controller');
const { verifyJWT } = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const {
  loginSchema,
  refreshTokenSchema,
  updateCredentialsSchema,
} = require('../validators/auth.validator');

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    statusCode: 429,
    success: false,
    message: 'Too many failed login attempts. Please try again in 15 minutes.',
  },
});

router.post('/login', loginLimiter, validate(loginSchema), login);
router.post('/refresh-token', validate(refreshTokenSchema), refreshAccessToken);
router.post('/logout', verifyJWT, logout);
router.get('/me', verifyJWT, getCurrentUser);
router.patch('/credentials', verifyJWT, validate(updateCredentialsSchema), updateCredentials);

module.exports = router;
