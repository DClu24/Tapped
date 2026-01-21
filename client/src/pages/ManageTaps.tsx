import { useEffect, useState } from 'react';
import { tapAPI, beerAPI } from '../api';
import { showError, logError } from '../utils/errorHandling';
import type { Tap, Beer } from '../types';
import { TapStatus } from '../types';

export default function ManageTaps() {
  const [taps, setTaps] = useState<Tap[]>([]);
  const [beers, setBeers] = useState<Beer[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingTap, setEditingTap] = useState<Tap | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [tapsRes, beersRes] = await Promise.all([
        tapAPI.getAll(),
        beerAPI.getAll(),
      ]);
      setTaps(tapsRes.data);
      setBeers(beersRes.data);
    } catch (error) {
      logError('ManageTaps.fetchData', error);
      showError(error, 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleAssignBeer = async (tapNumber: number, beerId: string, status: TapStatus) => {
    try {
      await tapAPI.assignBeer(tapNumber, {
        beerId,
        status,
        installedAt: new Date().toISOString(),
      });
      await fetchData();
      setEditingTap(null);
    } catch (error) {
      logError('ManageTaps.handleAssignBeer', error);
      showError(error, 'Failed to assign beer');
    }
  };

  const handleUpdateStatus = async (tapNumber: number, status: TapStatus) => {
    try {
      await tapAPI.update(tapNumber, { status });
      await fetchData();
    } catch (error) {
      logError('ManageTaps.handleUpdateStatus', error);
      showError(error, 'Failed to update status');
    }
  };

  const handleClearTap = async (tapNumber: number) => {
    if (!confirm('Are you sure you want to clear this tap?')) return;
    
    try {
      await tapAPI.clear(tapNumber);
      await fetchData();
    } catch (error) {
      logError('ManageTaps.handleClearTap', error);
      showError(error, 'Failed to clear tap');
    }
  };

  if (loading) return <div className="p-8 text-center text-text-primary">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-text-primary mb-8">Manage Taps</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {taps.map((tap) => (
          <div key={tap._id} className="bg-surface rounded-lg shadow-md p-4 border border-border">
            <div className="flex justify-between items-start mb-3">
              <span className="text-2xl font-bold text-text-primary">Tap #{tap.tapNumber}</span>
              <select
                value={tap.status}
                onChange={(e) => handleUpdateStatus(tap.tapNumber, e.target.value as TapStatus)}
                className="text-sm border border-border bg-background text-text-primary rounded px-2 py-1"
              >
                <option value="ON">On Tap</option>
                <option value="KICKED">Kicked</option>
                <option value="COMING_SOON">Coming Soon</option>
              </select>
            </div>

            {tap.beer ? (
              <div className="mb-4">
                <h3 className="font-bold text-lg mb-1 text-text-primary">{tap.beer.name}</h3>
                <p className="text-sm text-text-secondary">{tap.beer.style}</p>
                <p className="text-sm font-semibold text-accent">{tap.beer.abv}% ABV</p>
              </div>
            ) : (
              <div className="mb-4 text-text-muted">No beer assigned</div>
            )}

            {editingTap?.tapNumber === tap.tapNumber ? (
              <div className="space-y-2">
                <select
                  className="w-full border border-border bg-background text-text-primary rounded px-2 py-1 text-sm"
                  onChange={(e) => {
                    if (e.target.value) {
                      handleAssignBeer(tap.tapNumber, e.target.value, TapStatus.ON);
                    }
                  }}
                  defaultValue=""
                >
                  <option value="">Select a beer...</option>
                  {beers.map((beer) => (
                    <option key={beer._id} value={beer._id}>
                      {beer.name}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => setEditingTap(null)}
                  className="w-full text-sm text-text-secondary hover:text-text-primary"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <button
                  onClick={() => setEditingTap(tap)}
                  className="w-full bg-accent text-background text-sm px-3 py-1 rounded hover:bg-accent-hover"
                >
                  {tap.beer ? 'Change Beer' : 'Assign Beer'}
                </button>
                {tap.beer && (
                  <button
                    onClick={() => handleClearTap(tap.tapNumber)}
                    className="w-full bg-status-kicked text-text-primary text-sm px-3 py-1 rounded hover:bg-red-700"
                  >
                    Clear Tap
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
