const mongoose = require('mongoose');
const ApiError = require('../utils/ApiError');

const notFoundHandler = (req, _res, next) => {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
};

const normalizeError = (err) => {
  if (err instanceof ApiError) {
    return err;
  }

  if (err instanceof mongoose.Error.CastError) {
    return new ApiError(400, `Invalid ${err.path}: ${err.value}`);
  }

  if (err instanceof mongoose.Error.ValidationError) {
    const errors = Object.values(err.errors).map((item) => ({
      field: item.path,
      message: item.message,
    }));
    return new ApiError(400, 'Validation failed', errors);
  }

  if (err && err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    return new ApiError(409, `Duplicate value for ${field}`);
  }

  if (err && err.name === 'MulterError') {
    return new ApiError(400, err.message);
  }

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal server error';
  return new ApiError(statusCode, message, err.errors || [], err.stack);
};

const errorHandler = (err, _req, res, _next) => {
  const error = normalizeError(err);

  const response = {
    statusCode: error.statusCode,
    success: false,
    message: error.message,
    errors: error.errors,
    ...(process.env.NODE_ENV === 'development' && { stack: error.stack }),
  };

  res.status(error.statusCode).json(response);
};

module.exports = { notFoundHandler, errorHandler };
