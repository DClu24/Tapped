import { Response } from 'express';
import { Tap } from '../models/Tap.js';
import { AuthRequest } from '../middleware/auth.middleware.js';

// Get all taps with populated beer data
export const getAllTaps = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const taps = await Tap.find()
      .populate('beer')
      .sort({ tapNumber: 1 });

    res.json(taps);
  } catch (error) {
    console.error('Error fetching taps:', error);
    res.status(500).json({ message: 'Failed to fetch taps' });
  }
};

// Get single tap by number
export const getTapByNumber = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { number } = req.params;
    const tap = await Tap.findOne({ tapNumber: parseInt(number) }).populate('beer');

    if (!tap) {
      res.status(404).json({ message: 'Tap not found' });
      return;
    }

    res.json(tap);
  } catch (error) {
    console.error('Error fetching tap:', error);
    res.status(500).json({ message: 'Failed to fetch tap' });
  }
};

// Update tap (admin only)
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
      res.status(404).json({ message: 'Tap not found' });
      return;
    }

    res.json(tap);
  } catch (error) {
    console.error('Error updating tap:', error);
    res.status(500).json({ message: 'Failed to update tap' });
  }
};

// Assign beer to tap (admin only)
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
      res.status(404).json({ message: 'Tap not found' });
      return;
    }

    res.json(tap);
  } catch (error) {
    console.error('Error assigning beer to tap:', error);
    res.status(500).json({ message: 'Failed to assign beer to tap' });
  }
};

// Clear tap (admin only)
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
      res.status(404).json({ message: 'Tap not found' });
      return;
    }

    res.json(tap);
  } catch (error) {
    console.error('Error clearing tap:', error);
    res.status(500).json({ message: 'Failed to clear tap' });
  }
};
