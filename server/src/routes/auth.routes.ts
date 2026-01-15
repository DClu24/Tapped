import { Router } from 'express';
import { login, verifyToken } from '../controllers/auth.controller.js';
import { authenticateToken } from '../middleware/auth.middleware.js';

const router = Router();

// Public routes
router.post('/login', login);

// Protected routes
router.get('/verify', authenticateToken, verifyToken);

export default router;
