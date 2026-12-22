const File = require('../models/File');
const { cloudinary, configureCloudinary } = require('../config/cloudinary');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const { getPagination, buildPaginationMeta } = require('../utils/pagination');

const uploadToCloudinary = (buffer, folder) =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: 'auto' },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    stream.end(buffer);
  });

const uploadFile = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, 'File is required');
  }
  if (!configureCloudinary()) {
    throw new ApiError(500, 'Cloudinary credentials are not configured');
  }

  const folder = req.body.folder || 'growup-digital';
  const result = await uploadToCloudinary(req.file.buffer, folder);

  const file = await File.create({
    originalName: req.file.originalname,
    url: result.secure_url,
    publicId: result.public_id,
    resourceType: result.resource_type,
    format: result.format || '',
    bytes: result.bytes || req.file.size,
    folder,
    uploadedBy: req.user._id,
  });

  res.status(201).json(new ApiResponse(201, { file }, 'File uploaded successfully'));
});

const listFiles = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const filter = {};
  if (req.query.resourceType) filter.resourceType = req.query.resourceType;

  const [files, total] = await Promise.all([
    File.find(filter).populate('uploadedBy', 'name email').sort({ createdAt: -1 }).skip(skip).limit(limit),
    File.countDocuments(filter),
  ]);

  res.status(200).json(new ApiResponse(200, { files }, 'Files fetched', buildPaginationMeta(page, limit, total)));
});

const deleteFile = asyncHandler(async (req, res) => {
  const file = await File.findById(req.params.id);
  if (!file) throw new ApiError(404, 'File not found');

  if (configureCloudinary()) {
    await cloudinary.uploader.destroy(file.publicId, { resource_type: file.resourceType });
  }
  await file.deleteOne();

  res.status(200).json(new ApiResponse(200, null, 'File deleted'));
});

module.exports = { uploadFile, listFiles, deleteFile };
