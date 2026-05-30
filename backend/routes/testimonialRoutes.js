import express from 'express';
import {
  getTestimonials,
  getTestimonialById,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} from '../controllers/testimonialController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

/**
 * Testimonial Routes
 * 
 * GET    /api/testimonials     - Get all testimonials (public)
 * GET    /api/testimonials/:id - Get single testimonial (public)
 * POST   /api/testimonials     - Create testimonial (admin)
 * PUT    /api/testimonials/:id - Update testimonial (admin)
 * DELETE /api/testimonials/:id - Delete testimonial (admin)
 */

// Public routes
router.get('/', getTestimonials);
router.get('/:id', getTestimonialById);

// Protected routes (admin only)
router.post('/', protect, admin, createTestimonial);
router.put('/:id', protect, admin, updateTestimonial);
router.delete('/:id', protect, admin, deleteTestimonial);

export default router;