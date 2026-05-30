import express from 'express';
import { protect, admin } from '../middleware/authMiddleware.js';
import {
  getAllInquiries,
  getInquiry,
  createInquiry,
  updateInquiryStatus,
  deleteInquiry,
} from '../controllers/inquiryController.js';

const router = express.Router();

// Public route for contact form submissions
router.post('/', createInquiry);

// Admin protected routes
router.get('/', protect, admin, getAllInquiries);
router.get('/:id', protect, admin, getInquiry);
router.put('/:id', protect, admin, updateInquiryStatus);
router.delete('/:id', protect, admin, deleteInquiry);

export default router;