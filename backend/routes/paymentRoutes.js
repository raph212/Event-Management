import express from 'express';
import { protect, admin } from '../middleware/authMiddleware.js';
import {
  getAllPayments,
  getPayment,
  createPayment,
  updatePaymentStatus,
  deletePayment,
  getRevenueStats,
} from '../controllers/paymentController.js';

const router = express.Router();

router.use(protect);
router.use(admin);

router.get('/', getAllPayments);
router.get('/stats', getRevenueStats);
router.get('/:id', getPayment);
router.post('/', createPayment);
router.put('/:id', updatePaymentStatus);
router.delete('/:id', deletePayment);

export default router;