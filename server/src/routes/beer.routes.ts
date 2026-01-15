import { Router } from 'express';
import {
  getAllBeers,
  getBeerById,
  createBeer,
  updateBeer,
  deleteBeer,
} from '../controllers/beer.controller.js';
import { authenticateToken } from '../middleware/auth.middleware.js';

const router = Router();

// Public routes
router.get('/', getAllBeers);
router.get('/:id', getBeerById);

// Protected routes (admin only)
router.post('/', authenticateToken, createBeer);
router.put('/:id', authenticateToken, updateBeer);
router.delete('/:id', authenticateToken, deleteBeer);

export default router;
