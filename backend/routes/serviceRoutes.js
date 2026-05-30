import express from 'express';
import {
  getServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
} from '../controllers/serviceController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

/**
 * Service Routes
 * 
 * GET    /api/services     - Get all services (public)
 * GET    /api/services/:id - Get single service (public)
 * POST   /api/services     - Create service (admin)
 * PUT    /api/services/:id - Update service (admin)
 * DELETE /api/services/:id - Delete service (admin)
 */

// Public routes
router.get('/', getServices);
router.get('/:id', getServiceById);

// Protected routes (admin only)
router.post('/', protect, admin, createService);
router.put('/:id', protect, admin, updateService);
router.delete('/:id', protect, admin, deleteService);

export default router;