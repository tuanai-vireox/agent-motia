import express from 'express';
import {
  getUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
  updateProfile,
} from '@/controllers/userController';
import { protect, authorize } from '@/middleware/auth';

const router = express.Router();

// All routes are protected
router.use(protect);

// Admin only routes
router.route('/')
  .get(authorize('admin'), getUsers)
  .post(authorize('admin'), createUser);

router.route('/:id')
  .get(authorize('admin'), getUser)
  .put(authorize('admin'), updateUser)
  .delete(authorize('admin'), deleteUser);

// User profile route (accessible by all authenticated users)
router.put('/profile', updateProfile);

export default router; 