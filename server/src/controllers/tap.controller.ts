import { Response } from 'express';
import { Tap } from '../models/Tap.js';
import { AuthRequest } from '../middleware/auth.middleware.js';
import { sendError, AppError } from '../utils/errors.js';

/**
 * Get all taps with populated beer data, sorted by tap number
 */
export const getAllTaps = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const taps = await Tap.find()
      .populate('beer')
      .sort({ tapNumber: 1 });

    res.json(taps);
  } catch (error) {
    sendError(res, error, 'Failed to fetch taps');
  }
};

/**
 * Get single tap by tap number
 */
export const getTapByNumber = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { number } = req.params;
    const tap = await Tap.findOne({ tapNumber: parseInt(number) }).populate('beer');

    if (!tap) {
      throw new AppError('Tap not found', 404);
    }

    res.json(tap);
  } catch (error) {
    sendError(res, error, 'Failed to fetch tap', error instanceof AppError ? error.statusCode : 500);
  }
};

/**
 * Update tap configuration (admin only)
 */
export const updateTap = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { number } = req.params;
    const updates = req.body;

    const tap = await Tap.findOneAndUpdate(
      { tapNumber: parseInt(number) },
      updates,
      { new: true, runValidators: true }
    ).populate('beer');

    if (!tap) {
      throw new AppError('Tap not found', 404);
    }

    res.json(tap);
  } catch (error) {
    sendError(res, error, 'Failed to update tap', error instanceof AppError ? error.statusCode : 500);
  }
};

/**
 * Assign beer to tap (admin only)
 */
export const assignBeerToTap = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { number } = req.params;
    const { beerId, status, installedAt, estimatedKickDate, notes } = req.body;

    const tap = await Tap.findOneAndUpdate(
      { tapNumber: parseInt(number) },
      {
        beer: beerId,
        status: status || 'ON',
        installedAt: installedAt || new Date(),
        estimatedKickDate,
        notes,
      },
      { new: true, runValidators: true }
    ).populate('beer');

    if (!tap) {
      throw new AppError('Tap not found', 404);
    }

    res.json(tap);
  } catch (error) {
    sendError(res, error, 'Failed to assign beer to tap', error instanceof AppError ? error.statusCode : 500);
  }
};

/**
 * Clear tap and mark as kicked (admin only)
 */
export const clearTap = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { number } = req.params;

    const tap = await Tap.findOneAndUpdate(
      { tapNumber: parseInt(number) },
      {
        $unset: { beer: 1, installedAt: 1, estimatedKickDate: 1, notes: 1 },
        status: 'KICKED',
      },
      { new: true }
    );

    if (!tap) {
      throw new AppError('Tap not found', 404);
    }

    res.json(tap);
  } catch (error) {
    sendError(res, error, 'Failed to clear tap', error instanceof AppError ? error.statusCode : 500);
  }
};
