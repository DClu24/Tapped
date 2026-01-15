import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export default function Home() {
  return (
    <div className="bg-gradient-to-b from-background via-surface/20 to-background">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="mb-6">
          <span className="text-7xl inline-block animate-bounce">🍺</span>
        </div>
        <h1 className="text-6xl md:text-7xl font-bold mb-6">
          <span className="bg-gradient-to-r from-accent via-amber-500 to-accent bg-clip-text text-transparent">
            What's on tap,
          </span>
          <br />
          <span className="text-text-primary">right now.</span>
        </h1>
        <p className="text-xl text-text-secondary mb-10 max-w-2xl mx-auto leading-relaxed">
          Discover our rotating selection of craft beers, upcoming events, and brewery happenings. 
          Real-time updates on what's fresh, what's kicked, and what's coming soon.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/taps">
            <Button variant="primary" size="lg">
              View Tap List →
            </Button>
          </Link>
          <Link to="/events">
            <Button variant="secondary" size="lg">
              See Events
            </Button>
          </Link>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-surface border border-border rounded-xl p-8 text-center hover:border-accent transition-all duration-200">
            <div className="text-5xl mb-4">🍺</div>
            <h3 className="text-xl font-bold text-text-primary mb-3">20 Rotating Taps</h3>
            <p className="text-text-secondary leading-relaxed">
              Always something new to try. From hoppy IPAs to smooth stouts, crisp lagers to funky sours.
            </p>
          </div>
          <div className="bg-surface border border-border rounded-xl p-8 text-center hover:border-accent transition-all duration-200">
            <div className="text-5xl mb-4">📅</div>
            <h3 className="text-xl font-bold text-text-primary mb-3">Weekly Events</h3>
            <p className="text-text-secondary leading-relaxed">
              Trivia nights, live music, food trucks, and special releases. Something happening every week.
            </p>
          </div>
          <div className="bg-surface border border-border rounded-xl p-8 text-center hover:border-accent transition-all duration-200">
            <div className="text-5xl mb-4">🏆</div>
            <h3 className="text-xl font-bold text-text-primary mb-3">Local & Fresh</h3>
            <p className="text-text-secondary leading-relaxed">
              Brewed right here with passion, quality ingredients, and attention to craft.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-br from-accent/10 via-surface to-surface border border-accent/20 rounded-2xl p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-accent mb-2">20+</div>
              <div className="text-text-secondary text-sm uppercase tracking-wide">Taps</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">100+</div>
              <div className="text-text-secondary text-sm uppercase tracking-wide">Beers Brewed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">52+</div>
              <div className="text-text-secondary text-sm uppercase tracking-wide">Events/Year</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">5★</div>
              <div className="text-text-secondary text-sm uppercase tracking-wide">Rated</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-surface-elevated border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h2 className="text-4xl font-bold text-text-primary mb-4">Visit Us Today</h2>
          <div className="space-y-3 text-text-secondary mb-8">
            <p className="text-lg flex items-center justify-center gap-2">
              <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              123 Brewery Lane, Craftville, USA 12345
            </p>
            <p className="text-lg flex items-center justify-center gap-2">
              <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Mon-Thu 3pm-10pm • Fri-Sat 12pm-12am • Sun 12pm-9pm
            </p>
          </div>
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-surface border border-border rounded-lg">
            <span className="text-text-muted text-sm">Follow us:</span>
            <div className="flex gap-3">
              <a href="#" className="text-text-secondary hover:text-accent transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="text-text-secondary hover:text-accent transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
                </svg>
              </a>
              <a href="#" className="text-text-secondary hover:text-accent transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
