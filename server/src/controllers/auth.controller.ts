import { Response } from 'express';
import jwt from 'jsonwebtoken';
import { Admin } from '../models/Admin.js';
import { AuthRequest } from '../middleware/auth.middleware.js';
import { sendError, AppError } from '../utils/errors.js';
import { JwtPayload } from '../types/index.js';

/**
 * Admin login endpoint
 * Validates credentials and returns JWT token
 */
export const login = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      throw new AppError('Username and password are required', 400);
    }

    // Find admin user
    const admin = await Admin.findOne({ username: username.toLowerCase() });
    if (!admin) {
      throw new AppError('Invalid credentials', 401);
    }

    // Verify password
    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      throw new AppError('Invalid credentials', 401);
    }

    // Generate JWT token
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error('JWT_SECRET not defined in environment');
    }

    const payload: JwtPayload = {
      id: admin._id.toString(),
      username: admin.username,
      role: admin.role,
    };

    const token = jwt.sign(payload, secret, { expiresIn: '7d' });

    res.json({
      token,
      admin: {
        id: admin._id,
        username: admin.username,
        role: admin.role,
      },
    });
  } catch (error) {
    sendError(res, error, 'Login failed', error instanceof AppError ? error.statusCode : 500);
  }
};

/**
 * Verify JWT token validity
 * Returns current admin user info if token is valid
 */
export const verifyToken = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.admin) {
      throw new AppError('Not authenticated', 401);
    }

    res.json({
      admin: req.admin,
    });
  } catch (error) {
    sendError(res, error, 'Token verification failed', error instanceof AppError ? error.statusCode : 500);
  }
};
