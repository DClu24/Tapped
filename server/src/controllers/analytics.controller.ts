import { Response } from 'express';
import { Beer } from '../models/Beer.js';
import { AuthRequest } from '../middleware/auth.middleware.js';
import { sendError } from '../utils/errors.js';

/**
 * Get most viewed beers for analytics dashboard
 */
export const getMostViewedBeers = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const limit = parseInt(req.query.limit as string) || 10;
    
    const beers = await Beer.find()
      .sort({ viewCount: -1 })
      .limit(limit)
      .select('name brewery style viewCount');

    res.json(beers);
  } catch (error) {
    sendError(res, error, 'Failed to fetch most viewed beers');
  }
};

/**
 * Get beer style popularity statistics
 */
export const getStylePopularity = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const styleStats = await Beer.aggregate([
      {
        $group: {
          _id: '$style',
          count: { $sum: 1 },
          totalViews: { $sum: '$viewCount' },
          avgAbv: { $avg: '$abv' },
        },
      },
      {
        $sort: { count: -1 },
      },
    ]);

    res.json(styleStats);
  } catch (error) {
    sendError(res, error, 'Failed to fetch style popularity');
  }
};

/**
 * Get overall brewery statistics
 */
export const getOverallStats = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const totalBeers = await Beer.countDocuments();
    const totalViews = await Beer.aggregate([
      { $group: { _id: null, total: { $sum: '$viewCount' } } },
    ]);

    const avgAbv = await Beer.aggregate([
      { $group: { _id: null, avg: { $avg: '$abv' } } },
    ]);

    const seasonalCount = await Beer.countDocuments({ seasonal: true });

    res.json({
      totalBeers,
      totalViews: totalViews[0]?.total || 0,
      averageAbv: avgAbv[0]?.avg || 0,
      seasonalBeers: seasonalCount,
    });
  } catch (error) {
    sendError(res, error, 'Failed to fetch overall statistics');
  }
};
