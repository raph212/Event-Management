import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Check if Cloudinary is properly configured
 */
const isCloudinaryConfigured = () => {
  const name = process.env.CLOUDINARY_CLOUD_NAME;
  const key = process.env.CLOUDINARY_API_KEY;
  const secret = process.env.CLOUDINARY_API_SECRET;
  return name && key && secret &&
    !name.includes('xxx') && !key.includes('123456') && !secret.includes('xyz') &&
    name !== 'dhjsh123' && key !== '123456789';
};

/**
 * Local storage fallback for development
 */
const uploadsDir = path.join(__dirname, '..', 'uploads', 'gallery');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const localStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);
  },
});

/**
 * Multer file filter to allow only images and videos
 */
const fileFilter = (req, file, cb) => {
  const allowedImageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'];
  const allowedVideoTypes = ['video/mp4', 'video/mpeg', 'video/quicktime', 'video/webm', 'video/x-msvideo'];

  if (allowedImageTypes.includes(file.mimetype) || allowedVideoTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only images (JPEG, PNG, GIF, WebP, SVG) and videos (MP4, MPEG, MOV, WebM) are allowed.'), false);
  }
};

/**
 * Multer upload instance - uses disk storage for local, memory for Cloudinary
 */
const useMemory = isCloudinaryConfigured();

export const upload = multer({
  storage: useMemory ? multer.memoryStorage() : localStorage,
  fileFilter,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB max
  },
}).single('media');

export const cloudinaryEnabled = useMemory;

/**
 * Upload file to Cloudinary (only when configured)
 * @param {Buffer} fileBuffer - The file buffer
 * @param {string} mimetype - The file MIME type
 * @param {string} folder - Cloudinary folder name
 * @returns {Promise<object>} Cloudinary upload result
 */
export const uploadToCloudinary = async (fileBuffer, mimetype, folder = 'royal-carnival/gallery') => {
  // Dynamic import to avoid errors when Cloudinary is not configured
  const { v2: cloudinary } = await import('cloudinary');

  return new Promise((resolve, reject) => {
    const isVideo = mimetype.startsWith('video/');
    const resourceType = isVideo ? 'video' : 'image';

    const uploadOptions = {
      folder,
      resource_type: resourceType,
      transformation: isVideo
        ? [{ quality: 'auto', fetch_format: 'auto' }]
        : [{ quality: 'auto', fetch_format: 'auto' }, { width: 1920, height: 1080, crop: 'limit' }],
    };

    if (isVideo) {
      uploadOptions.eager = [
        {
          resource_type: 'video',
          format: 'jpg',
          transformations: [{ width: 640, height: 360, crop: 'limit', start_offset: '1' }],
        },
      ];
    }

    const uploadStream = cloudinary.uploader.upload_stream(
      uploadOptions,
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      }
    );

    uploadStream.end(fileBuffer);
  });
};

/**
 * Delete file from Cloudinary
 * @param {string} publicId - The Cloudinary public ID
 * @param {string} resourceType - 'image' or 'video'
 * @returns {Promise<object>} Cloudinary delete result
 */
export const deleteFromCloudinary = async (publicId, resourceType = 'image') => {
  const { v2: cloudinary } = await import('cloudinary');
  try {
    const result = await cloudinary.uploader.destroy(publicId, {
      resource_type: resourceType,
    });
    return result;
  } catch (error) {
    console.error('Error deleting from Cloudinary:', error.message);
    throw error;
  }
};

/**
 * Delete a local file
 * @param {string} filePath - Path to the local file
 */
export const deleteLocalFile = (filePath) => {
  try {
    if (filePath && fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  } catch (error) {
    console.error('Error deleting local file:', error.message);
  }
};

/**
 * Multer error handler middleware
 */
export const handleUploadError = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        message: 'File size too large. Maximum size is 50MB.',
      });
    }
    return res.status(400).json({
      success: false,
      message: `Upload error: ${err.message}`,
    });
  }
  if (err) {
    return res.status(400).json({
      success: false,
      message: err.message || 'Upload failed',
    });
  }
  next();
};

export default { upload, uploadToCloudinary, deleteFromCloudinary, deleteLocalFile, handleUploadError, cloudinaryEnabled };