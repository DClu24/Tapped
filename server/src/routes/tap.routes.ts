import { Router } from 'express';
import {
  getAllTaps,
  getTapByNumber,
  updateTap,
  assignBeerToTap,
  clearTap,
} from '../controllers/tap.controller.js';
import { authenticateToken } from '../middleware/auth.middleware.js';

const router = Router();

// Public routes
router.get('/', getAllTaps);
router.get('/:number', getTapByNumber);

// Protected routes (admin only)
router.put('/:number', authenticateToken, updateTap);
router.post('/:number/assign', authenticateToken, assignBeerToTap);
router.post('/:number/clear', authenticateToken, clearTap);

export default router;
