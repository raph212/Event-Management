import express from 'express';
import {
  getGalleryItems,
  getGalleryItemById,
  getGalleryByCategory,
  getFeaturedGallery,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
} from '../controllers/galleryController.js';
import { protect, admin } from '../middleware/authMiddleware.js';
import { upload, handleUploadError } from '../middleware/uploadMiddleware.js';

const router = express.Router();

/**
 * Gallery Routes
 *
 * GET    /api/gallery                  - Get all gallery items (public)
 * GET    /api/gallery/featured         - Get featured gallery items (public)
 * GET    /api/gallery/category/:cat    - Get gallery by category (public)
 * GET    /api/gallery/:id              - Get single gallery item (public)
 * POST   /api/gallery                  - Create gallery item with upload (admin)
 * PUT    /api/gallery/:id              - Update gallery item (admin)
 * DELETE /api/gallery/:id              - Delete gallery item (admin)
 */

// Public routes
router.get('/featured', getFeaturedGallery);
router.get('/category/:category', getGalleryByCategory);
router.get('/', getGalleryItems);
router.get('/:id', getGalleryItemById);

// Protected routes (admin only) - with file upload middleware
router.post('/', protect, admin, (req, res, next) => {
  upload(req, res, (err) => {
    if (err) {
      return handleUploadError(err, req, res, next);
    }
    next();
  });
}, createGalleryItem);

router.put('/:id', protect, admin, (req, res, next) => {
  upload(req, res, (err) => {
    if (err) {
      return handleUploadError(err, req, res, next);
    }
    next();
  });
}, updateGalleryItem);

router.delete('/:id', protect, admin, deleteGalleryItem);

export default router;