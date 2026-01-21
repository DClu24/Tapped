import { Response } from 'express';
import { Beer } from '../models/Beer.js';
import { AuthRequest } from '../middleware/auth.middleware.js';
import { sendError, AppError } from '../utils/errors.js';

/**
 * Get all beers sorted by name
 */
export const getAllBeers = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const beers = await Beer.find().sort({ name: 1 });
    res.json(beers);
  } catch (error) {
    sendError(res, error, 'Failed to fetch beers');
  }
};

/**
 * Get single beer by ID and increment view count
 */
export const getBeerById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const beer = await Beer.findById(id);

    if (!beer) {
      throw new AppError('Beer not found', 404);
    }

    // Increment view count for analytics
    beer.viewCount += 1;
    await beer.save();

    res.json(beer);
  } catch (error) {
    sendError(res, error, 'Failed to fetch beer', error instanceof AppError ? error.statusCode : 500);
  }
};

/**
 * Create new beer (admin only)
 */
export const createBeer = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const beerData = req.body;
    const beer = new Beer(beerData);
    await beer.save();

    res.status(201).json(beer);
  } catch (error) {
    sendError(res, error, 'Failed to create beer');
  }
};

/**
 * Update beer (admin only)
 */
export const updateBeer = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const beer = await Beer.findByIdAndUpdate(id, updates, { 
      new: true, 
      runValidators: true 
    });

    if (!beer) {
      throw new AppError('Beer not found', 404);
    }

    res.json(beer);
  } catch (error) {
    sendError(res, error, 'Failed to update beer', error instanceof AppError ? error.statusCode : 500);
  }
};

/**
 * Delete beer (admin only)
 */
export const deleteBeer = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const beer = await Beer.findByIdAndDelete(id);

    if (!beer) {
      throw new AppError('Beer not found', 404);
    }

    res.json({ message: 'Beer deleted successfully' });
  } catch (error) {
    sendError(res, error, 'Failed to delete beer', error instanceof AppError ? error.statusCode : 500);
  }
};
