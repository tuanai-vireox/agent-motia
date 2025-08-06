import express from 'express';
import {
  register,
  login,
  getMe,
  refreshToken,
  logout,
} from '@/controllers/authController';
import { protect } from '@/middleware/auth';

const router = express.Router();

// Public routes
router.post('/register', register);
router.post('/login', login);
router.post('/refresh', refreshToken);

// Protected routes
router.get('/me', protect, getMe);
router.post('/logout', protect, logout);

export default router; 