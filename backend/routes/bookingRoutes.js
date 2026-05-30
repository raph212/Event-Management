import express from 'express';
import {
  getBookings,
  getBookingById,
  createBooking,
  updateBooking,
  deleteBooking,
} from '../controllers/bookingController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

/**
 * Booking Routes
 * 
 * GET    /api/bookings     - Get all bookings (admin)
 * GET    /api/bookings/:id - Get single booking (admin)
 * POST   /api/bookings     - Create booking (public)
 * PUT    /api/bookings/:id - Update booking (admin)
 * DELETE /api/bookings/:id - Delete booking (admin)
 */

// Public route
router.post('/', createBooking);

// Protected routes (admin only)
router.get('/', protect, admin, getBookings);
router.get('/:id', protect, admin, getBookingById);
router.put('/:id', protect, admin, updateBooking);
router.delete('/:id', protect, admin, deleteBooking);

export default router;