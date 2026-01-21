import { useEffect, useState } from 'react';
import { tapAPI } from '../api';
import TapCard from '../components/TapCard';
import { PageHeader } from '../components/ui/PageHeader';
import { Input } from '../components/ui/Input';
import { Chip } from '../components/ui/Chip';
import { SkeletonTapCard } from '../components/ui/Skeleton';
import { EmptyState } from '../components/ui/EmptyState';
import { logError, getErrorMessage } from '../utils/errorHandling';
import type { Tap } from '../types';
import { TapStatus } from '../types';

export default function TapList() {
  const [taps, setTaps] = useState<Tap[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | TapStatus>('all');

  useEffect(() => {
    const fetchTaps = async () => {
      try {
        const response = await tapAPI.getAll();
        setTaps(response.data);
      } catch (err) {
        const errorMessage = getErrorMessage(err);
        setError(errorMessage);
        logError('TapList.fetchTaps', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTaps();
  }, []);

  // Filter and search logic
  const filteredTaps = taps.filter((tap) => {
    const matchesSearch = 
      tap.beer?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tap.beer?.brewery.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tap.beer?.style.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = 
      statusFilter === 'all' || 
      tap.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Stats
  const onTapCount = taps.filter(t => t.status === TapStatus.ON).length;
  const kickedCount = taps.filter(t => t.status === TapStatus.KICKED).length;
  const comingSoonCount = taps.filter(t => t.status === TapStatus.COMING_SOON).length;

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="h-10 w-64 bg-surface-elevated rounded-lg animate-pulse mb-4" />
          <div className="h-5 w-96 bg-surface-elevated rounded animate-pulse" />
        </div>
        
        <div className="mb-6 flex gap-3">
          <div className="h-12 flex-1 bg-surface-elevated rounded-lg animate-pulse" />
          <div className="h-12 w-32 bg-surface-elevated rounded-lg animate-pulse" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <SkeletonTapCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <EmptyState
          icon={
            <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          }
          title="Failed to load tap list"
          description={error}
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <PageHeader
        title="Current Tap List"
        description="Fresh pours, updated in real-time. Our rotating selection features house-brewed favorites and guest taps from local craft breweries."
        stats={[
          { label: 'On Tap', value: onTapCount },
          { label: 'Recently Kicked', value: kickedCount },
          { label: 'Coming Soon', value: comingSoonCount },
          { label: 'Total Taps', value: taps.length },
        ]}
      />

      {/* Search and Filter Bar */}
      <div className="mb-6 flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Search by name, brewery, or style..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            }
          />
        </div>
        
        <div className="flex gap-2 overflow-x-auto">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 whitespace-nowrap ${
              statusFilter === 'all'
                ? 'bg-accent text-black shadow-lg shadow-accent/20'
                : 'bg-surface border border-border text-text-secondary hover:text-text-primary'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setStatusFilter(TapStatus.ON)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 whitespace-nowrap ${
              statusFilter === TapStatus.ON
                ? 'bg-status-on text-white shadow-lg shadow-status-on/20'
                : 'bg-surface border border-border text-text-secondary hover:text-text-primary'
            }`}
          >
            On Tap
          </button>
          <button
            onClick={() => setStatusFilter(TapStatus.KICKED)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 whitespace-nowrap ${
              statusFilter === TapStatus.KICKED
                ? 'bg-status-kicked text-white shadow-lg shadow-status-kicked/20'
                : 'bg-surface border border-border text-text-secondary hover:text-text-primary'
            }`}
          >
            Kicked
          </button>
          <button
            onClick={() => setStatusFilter(TapStatus.COMING_SOON)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 whitespace-nowrap ${
              statusFilter === TapStatus.COMING_SOON
                ? 'bg-status-coming text-white shadow-lg shadow-status-coming/20'
                : 'bg-surface border border-border text-text-secondary hover:text-text-primary'
            }`}
          >
            Coming
          </button>
        </div>
      </div>

      {/* Results count */}
      {searchQuery && (
        <div className="mb-4 flex items-center gap-2">
          <span className="text-text-secondary text-sm">
            Found {filteredTaps.length} {filteredTaps.length === 1 ? 'tap' : 'taps'}
          </span>
          {searchQuery && (
            <Chip variant="accent" size="sm">
              "{searchQuery}"
            </Chip>
          )}
        </div>
      )}

      {/* Tap Grid */}
      {filteredTaps.length === 0 ? (
        <EmptyState
          icon={
            <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
          title="No taps found"
          description={searchQuery ? `No taps match "${searchQuery}"` : "No taps available with the selected filters"}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredTaps.map((tap) => (
            <TapCard key={tap._id} tap={tap} />
          ))}
        </div>
      )}

      {/* Info Footer */}
      <div className="mt-12 bg-surface border border-border rounded-xl p-6">
        <div className="flex items-start gap-4">
          <div className="text-accent text-3xl flex-shrink-0">
            🍺
          </div>
          <div>
            <h2 className="text-xl font-bold text-text-primary mb-2">About Our Tap System</h2>
            <p className="text-text-secondary leading-relaxed">
              Our 20-tap system features a rotating selection of house-brewed beers and guest taps from
              local craft breweries. Each tap is carefully curated to offer a diverse range of styles,
              from crisp lagers to bold IPAs and rich stouts. Check back often as our selection changes weekly!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
