import { Response } from 'express';
import { Beer } from '../models/Beer.js';
import { AuthRequest } from '../middleware/auth.middleware.js';

// Get all beers
export const getAllBeers = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const beers = await Beer.find().sort({ name: 1 });
    res.json(beers);
  } catch (error) {
    console.error('Error fetching beers:', error);
    res.status(500).json({ message: 'Failed to fetch beers' });
  }
};

// Get single beer by ID
export const getBeerById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const beer = await Beer.findById(id);

    if (!beer) {
      res.status(404).json({ message: 'Beer not found' });
      return;
    }

    // Increment view count
    beer.viewCount += 1;
    await beer.save();

    res.json(beer);
  } catch (error) {
    console.error('Error fetching beer:', error);
    res.status(500).json({ message: 'Failed to fetch beer' });
  }
};

// Create new beer (admin only)
export const createBeer = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const beerData = req.body;
    const beer = new Beer(beerData);
    await beer.save();

    res.status(201).json(beer);
  } catch (error) {
    console.error('Error creating beer:', error);
    res.status(500).json({ message: 'Failed to create beer' });
  }
};

// Update beer (admin only)
export const updateBeer = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const beer = await Beer.findByIdAndUpdate(id, updates, { new: true, runValidators: true });

    if (!beer) {
      res.status(404).json({ message: 'Beer not found' });
      return;
    }

    res.json(beer);
  } catch (error) {
    console.error('Error updating beer:', error);
    res.status(500).json({ message: 'Failed to update beer' });
  }
};

// Delete beer (admin only)
export const deleteBeer = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const beer = await Beer.findByIdAndDelete(id);

    if (!beer) {
      res.status(404).json({ message: 'Beer not found' });
      return;
    }

    res.json({ message: 'Beer deleted successfully' });
  } catch (error) {
    console.error('Error deleting beer:', error);
    res.status(500).json({ message: 'Failed to delete beer' });
  }
};
