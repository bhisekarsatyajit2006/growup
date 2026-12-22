const express = require('express');
const { listActivityLogs } = require('../controllers/activityLog.controller');
const { verifyJWT, authorizeRoles } = require('../middlewares/auth.middleware');

const router = express.Router();

router.get('/', verifyJWT, authorizeRoles('super_admin', 'admin'), listActivityLogs);

module.exports = router;
