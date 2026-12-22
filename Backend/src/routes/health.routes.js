const express = require('express');
const mongoose = require('mongoose');
const ApiResponse = require('../utils/ApiResponse');

const router = express.Router();

const DB_STATES = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};

router.get('/', (_req, res) => {
  const dbStateCode = mongoose.connection.readyState;
  const payload = {
    service: 'growup-digital-backend',
    status: 'ok',
    environment: process.env.NODE_ENV || 'development',
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
    database: DB_STATES[dbStateCode] || 'unknown',
  };

  res.status(200).json(new ApiResponse(200, payload, 'API is healthy'));
});

module.exports = router;
