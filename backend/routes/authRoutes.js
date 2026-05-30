import express from 'express';
import { adminLogin, login, logout, me, register } from '../controllers/authController.js';
import { getAllUsers } from '../controllers/userController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/admin/login', adminLogin);
router.get('/me', protect, me);
router.post('/logout', protect, logout);
router.get('/logout', protect, logout);
router.get('/users', protect, admin, getAllUsers);

export default router;
