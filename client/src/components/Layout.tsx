import { Link, Outlet, useLocation } from 'react-router-dom';

export default function Layout() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-surface-elevated border-b border-border sticky top-0 z-50 backdrop-blur-lg bg-surface-elevated/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-3 group">
              <span className="text-2xl">🍺</span>
              <span className="text-xl font-bold bg-gradient-to-r from-accent to-amber-600 bg-clip-text text-transparent">
                Drafted
              </span>
            </Link>
            
            {!isAdminRoute && (
              <div className="flex space-x-1">
                <Link
                  to="/taps"
                  className={`px-4 py-2 rounded-lg transition-all duration-200 font-medium ${
                    isActive('/taps')
                      ? 'bg-accent/10 text-accent'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                  }`}
                >
                  Tap List
                </Link>
                <Link
                  to="/events"
                  className={`px-4 py-2 rounded-lg transition-all duration-200 font-medium ${
                    isActive('/events')
                      ? 'bg-accent/10 text-accent'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                  }`}
                >
                  Events
                </Link>
                <Link
                  to="/admin/login"
                  className="px-4 py-2 rounded-lg text-text-muted hover:text-text-secondary transition-all duration-200 text-sm"
                >
                  Admin
                </Link>
              </div>
            )}
            
            {isAdminRoute && location.pathname !== '/admin/login' && (
              <div className="flex items-center space-x-1">
                <Link
                  to="/admin/dashboard"
                  className={`px-3 py-2 rounded-lg transition-all duration-200 text-sm font-medium ${
                    isActive('/admin/dashboard')
                      ? 'bg-accent/10 text-accent'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                  }`}
                >
                  Dashboard
                </Link>
                <Link
                  to="/admin/beers"
                  className={`px-3 py-2 rounded-lg transition-all duration-200 text-sm font-medium ${
                    isActive('/admin/beers')
                      ? 'bg-accent/10 text-accent'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                  }`}
                >
                  Beers
                </Link>
                <Link
                  to="/admin/taps"
                  className={`px-3 py-2 rounded-lg transition-all duration-200 text-sm font-medium ${
                    isActive('/admin/taps')
                      ? 'bg-accent/10 text-accent'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                  }`}
                >
                  Taps
                </Link>
                <Link
                  to="/admin/events"
                  className={`px-3 py-2 rounded-lg transition-all duration-200 text-sm font-medium ${
                    isActive('/admin/events')
                      ? 'bg-accent/10 text-accent'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                  }`}
                >
                  Events
                </Link>
                <Link
                  to="/admin/analytics"
                  className={`px-3 py-2 rounded-lg transition-all duration-200 text-sm font-medium ${
                    isActive('/admin/analytics')
                      ? 'bg-accent/10 text-accent'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                  }`}
                >
                  Analytics
                </Link>
                <div className="w-px h-6 bg-border mx-2" />
                <button
                  onClick={() => {
                    localStorage.removeItem('token');
                    window.location.href = '/admin/login';
                  }}
                  className="px-3 py-2 rounded-lg text-status-kicked hover:bg-status-kicked/10 transition-all duration-200 text-sm font-medium"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>
      
      <main className="min-h-[calc(100vh-4rem)]">
        <Outlet />
      </main>
      
      {!isAdminRoute && (
        <footer className="bg-surface-elevated border-t border-border mt-16">
          <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="flex items-center justify-center gap-3 mb-3">
                <span className="text-3xl">🍺</span>
                <p className="text-xl font-bold bg-gradient-to-r from-accent to-amber-600 bg-clip-text text-transparent">
                  Drafted
                </p>
              </div>
              <p className="text-text-secondary text-sm mb-1">What's on tap, right now.</p>
              <p className="text-text-muted text-xs mt-6">© 2026 Local Brew Co. All rights reserved.</p>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
