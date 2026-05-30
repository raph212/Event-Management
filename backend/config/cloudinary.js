import { v2 as cloudinary } from 'cloudinary';

/**
 * Cloudinary Configuration
 * Used for image and video uploads
 */
const configureCloudinary = () => {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
};

configureCloudinary();

export default cloudinary;