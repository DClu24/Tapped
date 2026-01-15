import { Router } from 'express';
import {
  getMostViewedBeers,
  getStylePopularity,
  getOverallStats,
} from '../controllers/analytics.controller.js';
import { authenticateToken } from '../middleware/auth.middleware.js';

const router = Router();

// All analytics routes require authentication
router.get('/most-viewed', authenticateToken, getMostViewedBeers);
router.get('/style-popularity', authenticateToken, getStylePopularity);
router.get('/overall', authenticateToken, getOverallStats);

export default router;
