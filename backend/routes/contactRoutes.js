import express from 'express';
import {
  getContacts,
  getContactById,
  createContact,
  updateContact,
  deleteContact,
} from '../controllers/contactController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

/**
 * Contact Routes
 * 
 * GET    /api/contacts     - Get all contacts (admin)
 * GET    /api/contacts/:id - Get single contact (admin)
 * POST   /api/contacts     - Submit contact form (public)
 * PUT    /api/contacts/:id - Update contact (admin)
 * DELETE /api/contacts/:id - Delete contact (admin)
 */

// Public route
router.post('/', createContact);

// Protected routes (admin only)
router.get('/', protect, admin, getContacts);
router.get('/:id', protect, admin, getContactById);
router.put('/:id', protect, admin, updateContact);
router.delete('/:id', protect, admin, deleteContact);

export default router;