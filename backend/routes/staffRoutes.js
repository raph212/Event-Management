import express from 'express';
import { protect, admin } from '../middleware/authMiddleware.js';
import {
  getAllStaff,
  getStaff,
  createStaff,
  updateStaff,
  deleteStaff,
} from '../controllers/staffController.js';

const router = express.Router();

router.use(protect);
router.use(admin);

router.get('/', getAllStaff);
router.get('/:id', getStaff);
router.post('/', createStaff);
router.put('/:id', updateStaff);
router.delete('/:id', deleteStaff);

export default router;