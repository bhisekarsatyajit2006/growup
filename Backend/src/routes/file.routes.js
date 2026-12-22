const express = require('express');
const { uploadFile, listFiles, deleteFile } = require('../controllers/file.controller');
const { verifyJWT, authorizeRoles } = require('../middlewares/auth.middleware');
const upload = require('../middlewares/upload');

const router = express.Router();

router.use(verifyJWT);

router.get('/', authorizeRoles('super_admin', 'admin', 'content_manager', 'marketing_manager'), listFiles);
router.post('/upload', authorizeRoles('super_admin', 'admin', 'content_manager', 'marketing_manager'), upload.single('file'), uploadFile);
router.delete('/:id', authorizeRoles('super_admin', 'admin'), deleteFile);

module.exports = router;
