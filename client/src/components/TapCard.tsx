import { Link } from 'react-router-dom';
import { Card } from './ui/Card';
import { Chip, ChipDot } from './ui/Chip';
import type { Tap, TapStatus } from '../types';

interface TapCardProps {
  tap: Tap;
}

export default function TapCard({ tap }: TapCardProps) {
  const getStatusVariant = (status: TapStatus): 'on' | 'kicked' | 'coming' => {
    switch (status) {
      case 'ON':
        return 'on';
      case 'KICKED':
        return 'kicked';
      case 'COMING_SOON':
        return 'coming';
      default:
        return 'on';
    }
  };

  const getStatusText = (status: TapStatus) => {
    switch (status) {
      case 'ON':
        return 'On Tap';
      case 'KICKED':
        return 'Kicked';
      case 'COMING_SOON':
        return 'Coming Soon';
      default:
        return status;
    }
  };

  return (
    <Card hover={tap.beer !== undefined} padding="none" className="overflow-hidden">
      {/* Tap Number Badge - Absolute top-left */}
      <div className="absolute top-3 left-3 z-10">
        <div className="w-10 h-10 rounded-lg bg-accent text-black font-bold text-lg flex items-center justify-center shadow-lg">
          {tap.tapNumber}
        </div>
      </div>

      {/* Status Badge - Absolute top-right */}
      <div className="absolute top-3 right-3 z-10">
        <Chip variant={getStatusVariant(tap.status)} size="sm">
          <ChipDot variant={getStatusVariant(tap.status)} />
          {getStatusText(tap.status)}
        </Chip>
      </div>

      {/* Card Content */}
      <div className="p-5 pt-14">
        {tap.beer ? (
          <Link to={`/beer/${tap.beer._id}`} className="block group">
            <h3 className="font-bold text-lg text-text-primary mb-1.5 group-hover:text-accent transition-colors line-clamp-2">
              {tap.beer.name}
            </h3>
            <p className="text-sm text-text-secondary mb-3 line-clamp-1">
              {tap.beer.brewery}
            </p>

            {/* Beer details grid */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <div className="text-xs text-text-muted uppercase tracking-wide mb-1">Style</div>
                <div className="text-sm font-medium text-text-primary line-clamp-1">
                  {tap.beer.style}
                </div>
              </div>
              <div>
                <div className="text-xs text-text-muted uppercase tracking-wide mb-1">ABV</div>
                <div className="text-sm font-medium text-text-primary">
                  {tap.beer.abv}%
                </div>
              </div>
              {tap.beer.ibu !== undefined && (
                <>
                  <div>
                    <div className="text-xs text-text-muted uppercase tracking-wide mb-1">IBU</div>
                    <div className="text-sm font-medium text-text-primary">
                      {tap.beer.ibu}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Description */}
            {tap.beer.description && (
              <p className="text-sm text-text-secondary line-clamp-2 leading-relaxed">
                {tap.beer.description}
              </p>
            )}
          </Link>
        ) : (
          <div className="min-h-[120px] flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-2 opacity-20">
                {tap.status === 'COMING_SOON' ? '🔜' : '🍺'}
              </div>
              <p className="text-sm text-text-muted">
                {tap.status === 'COMING_SOON' ? 'New beer coming soon!' : 'Empty tap'}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Installed date footer for ON taps */}
      {tap.beer && tap.status === 'ON' && tap.installedAt && (
        <div className="px-5 pb-4 pt-2 border-t border-border">
          <div className="flex items-center gap-2 text-xs text-text-muted">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>
              Drafted {new Date(tap.installedAt).toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric' 
              })}
            </span>
          </div>
        </div>
      )}
    </Card>
  );
}
