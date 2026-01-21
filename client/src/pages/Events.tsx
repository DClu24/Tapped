import { useEffect, useState } from 'react';
import { eventAPI } from '../api';
import EventCard from '../components/EventCard';
import { logError, getErrorMessage } from '../utils/errorHandling';
import type { Event } from '../types';

export default function Events() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showUpcoming, setShowUpcoming] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await eventAPI.getAll(showUpcoming);
        setEvents(response.data);
      } catch (err) {
        const errorMessage = getErrorMessage(err);
        setError(errorMessage);
        logError('Events.fetchEvents', err);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [showUpcoming]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center text-xl">Loading events...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center text-red-600">{error}</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Events</h1>
        <button
          onClick={() => setShowUpcoming(!showUpcoming)}
          className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
        >
          {showUpcoming ? 'Show All Events' : 'Show Upcoming Only'}
        </button>
      </div>

      {events.length === 0 ? (
        <div className="text-center text-gray-600 py-12">
          <p className="text-xl">No events scheduled at the moment.</p>
          <p className="mt-2">Check back soon for upcoming events!</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}
