import { useEffect, useState } from 'react';
import { analyticsAPI } from '../api';
import { logError } from '../utils/errorHandling';
import type { Analytics, BeerViewStats, StyleStats } from '../types';

export default function AnalyticsPage() {
  const [stats, setStats] = useState<Analytics | null>(null);
  const [mostViewed, setMostViewed] = useState<BeerViewStats[]>([]);
  const [stylePopularity, setStylePopularity] = useState<StyleStats[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const [statsRes, viewedRes, styleRes] = await Promise.all([
          analyticsAPI.getOverallStats(),
          analyticsAPI.getMostViewed(10),
          analyticsAPI.getStylePopularity(),
        ]);
        
        setStats(statsRes.data);
        setMostViewed(viewedRes.data);
        setStylePopularity(styleRes.data);
      } catch (err) {
        setError('Failed to load analytics');
        logError('Analytics.fetchAnalytics', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) return <div className="p-8 text-center">Loading analytics...</div>;
  if (error) return <div className="p-8 text-center text-red-600">{error}</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Analytics</h1>

      {/* Overall Stats */}
      {stats && (
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl font-bold text-primary-600 mb-2">{stats.totalBeers}</div>
            <div className="text-gray-600">Total Beers</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl font-bold text-primary-600 mb-2">{stats.totalViews}</div>
            <div className="text-gray-600">Total Views</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl font-bold text-primary-600 mb-2">
              {stats.averageAbv.toFixed(1)}%
            </div>
            <div className="text-gray-600">Average ABV</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl font-bold text-primary-600 mb-2">{stats.seasonalBeers}</div>
            <div className="text-gray-600">Seasonal Beers</div>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-8">
        {/* Most Viewed Beers */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Most Viewed Beers</h2>
          <div className="space-y-3">
            {mostViewed.map((beer, index) => (
              <div key={beer._id} className="flex justify-between items-center border-b pb-2">
                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold text-gray-400">#{index + 1}</span>
                  <div>
                    <div className="font-semibold text-gray-900">{beer.name}</div>
                    <div className="text-sm text-gray-600">{beer.style}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-primary-600">{beer.viewCount}</div>
                  <div className="text-xs text-gray-500">views</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Style Popularity */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Beer Styles</h2>
          <div className="space-y-3">
            {stylePopularity.map((style) => (
              <div key={style._id} className="border-b pb-2">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-semibold text-gray-900">{style._id}</span>
                  <span className="text-sm text-gray-600">{style.count} beers</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>{style.totalViews} total views</span>
                  <span>Avg ABV: {style.avgAbv.toFixed(1)}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
