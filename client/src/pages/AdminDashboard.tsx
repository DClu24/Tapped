import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link
          to="/admin/beers"
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
        >
          <div className="text-4xl mb-3">🍺</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Manage Beers</h2>
          <p className="text-gray-600">
            Add, edit, or remove beers from your catalog.
          </p>
        </Link>

        <Link
          to="/admin/taps"
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
        >
          <div className="text-4xl mb-3">🚰</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Manage Taps</h2>
          <p className="text-gray-600">
            Assign beers to taps and update tap statuses.
          </p>
        </Link>

        <Link
          to="/admin/events"
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
        >
          <div className="text-4xl mb-3">📅</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Manage Events</h2>
          <p className="text-gray-600">
            Create and manage upcoming brewery events.
          </p>
        </Link>

        <Link
          to="/admin/analytics"
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
        >
          <div className="text-4xl mb-3">📊</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Analytics</h2>
          <p className="text-gray-600">
            View statistics and popular beer styles.
          </p>
        </Link>

        <Link
          to="/taps"
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
        >
          <div className="text-4xl mb-3">👁️</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">View Public Site</h2>
          <p className="text-gray-600">
            See what customers see on the public site.
          </p>
        </Link>
      </div>
    </div>
  );
}
