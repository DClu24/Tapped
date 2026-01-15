import type { Event, EventType as EventTypeEnum } from '../types';

interface EventCardProps {
  event: Event;
}

export default function EventCard({ event }: EventCardProps) {
  const getEventIcon = (type: EventTypeEnum) => {
    switch (type) {
      case 'TRIVIA':
        return '🧠';
      case 'LIVE_MUSIC':
        return '🎵';
      case 'FOOD_TRUCK':
        return '🌮';
      case 'SPECIAL_RELEASE':
        return '🍺';
      case 'COMMUNITY':
        return '🤝';
      default:
        return '📅';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className={`bg-white rounded-lg shadow-md p-6 ${event.featured ? 'ring-2 ring-primary-500' : ''}`}>
      {event.featured && (
        <span className="inline-block bg-primary-600 text-white text-xs px-3 py-1 rounded-full font-semibold mb-3">
          Featured Event
        </span>
      )}
      
      <div className="flex items-start gap-3 mb-3">
        <span className="text-3xl">{getEventIcon(event.type)}</span>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 mb-1">{event.title}</h3>
          <p className="text-gray-600 text-sm">{event.type.replace('_', ' ')}</p>
        </div>
      </div>

      <div className="mb-3">
        <p className="text-gray-700 font-medium">{formatDate(event.date)}</p>
        <p className="text-gray-600 text-sm">
          {event.startTime} {event.endTime && `- ${event.endTime}`}
        </p>
      </div>

      <p className="text-gray-700 mb-4">{event.description}</p>

      {event.details && (
        <div className="space-y-1 text-sm text-gray-600">
          {event.details.artist && (
            <p>
              <span className="font-semibold">Artist:</span> {event.details.artist}
            </p>
          )}
          {event.details.foodTruck && (
            <p>
              <span className="font-semibold">Food:</span> {event.details.foodTruck}
            </p>
          )}
          {event.details.prizeInfo && (
            <p>
              <span className="font-semibold">Prizes:</span> {event.details.prizeInfo}
            </p>
          )}
          {event.details.requiresRegistration && (
            <p className="text-primary-600 font-semibold">Registration required</p>
          )}
        </div>
      )}
    </div>
  );
}
