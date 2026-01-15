import { Response } from 'express';
import { Beer } from '../models/Beer.js';
import { AuthRequest } from '../middleware/auth.middleware.js';

// Get most viewed beers
export const getMostViewedBeers = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const limit = parseInt(req.query.limit as string) || 10;
    
    const beers = await Beer.find()
      .sort({ viewCount: -1 })
      .limit(limit)
      .select('name brewery style viewCount');

    res.json(beers);
  } catch (error) {
    console.error('Error fetching most viewed beers:', error);
    res.status(500).json({ message: 'Failed to fetch analytics' });
  }
};

// Get style popularity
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
    console.error('Error fetching style popularity:', error);
    res.status(500).json({ message: 'Failed to fetch analytics' });
  }
};

// Get overall statistics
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
    console.error('Error fetching overall stats:', error);
    res.status(500).json({ message: 'Failed to fetch analytics' });
  }
};
