const multer = require('multer');
const ApiError = require('../utils/ApiError');

const ALLOWED_PREFIXES = ['image/', 'video/', 'application/pdf'];

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 25 * 1024 * 1024,
  },
  fileFilter: (_req, file, cb) => {
    const allowed = ALLOWED_PREFIXES.some((prefix) => file.mimetype.startsWith(prefix));
    if (!allowed) {
      return cb(new ApiError(400, `Unsupported file type: ${file.mimetype}`));
    }
    cb(null, true);
  },
});

module.exports = upload;
