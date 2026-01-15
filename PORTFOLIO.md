# 🍺 Tapped - Full-Stack Brewery Management System

## Project Overview

**Tapped** is a production-ready, full-stack web application designed for craft brewery taproom management. Built with modern technologies and a premium dark UI, it provides real-time tap list management, beer catalog, event scheduling, and comprehensive admin tools.

---

## 🎯 Key Features

### Public-Facing
- **Real-time Tap List**: Live view of all 20 taps with status (On Tap, Kicked, Coming Soon)
- **Search & Filters**: Instant search by beer name, brewery, or style
- **Beer Details**: Comprehensive beer information with ABV, IBU, ingredients, and descriptions
- **Events Calendar**: Upcoming brewery events with detailed information
- **Responsive Design**: Optimized for mobile, tablet, and desktop

### Admin Dashboard
- **Beer Management**: Full CRUD operations for beer catalog
- **Tap Management**: Assign beers to taps, update status, track install dates
- **Event Management**: Create and manage brewery events
- **Analytics**: View count tracking and engagement metrics
- **Secure Authentication**: JWT-based admin login

---

## 🛠️ Tech Stack

### Frontend
- **React 18.2** with TypeScript 5.3
- **Vite 5.0** - Lightning-fast build tool
- **Tailwind CSS 3.4** - Custom dark theme design system
- **React Router 6.21** - Client-side routing
- **Axios 1.6** - HTTP client

### Backend
- **Node.js** with Express 4.18
- **TypeScript 5.3** - Type-safe server code
- **MongoDB** with Mongoose 8.0
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Development
- **ESLint** - Code quality
- **npm Workspaces** - Monorepo management
- **Git** - Version control

---

## 🎨 Design System

### Color Palette
- **Background**: Deep black (#0a0a0a) with elevated surfaces
- **Accent**: Amber (#f59e0b) - represents beer color
- **Text**: Three-level hierarchy (primary, secondary, muted)
- **Status**: Green (on tap), Red (kicked), Blue (coming soon)

### Typography
- **Font**: Inter (Google Fonts)
- **Scale**: 8 sizes from xs (12px) to 4xl (36px)
- **Line Height**: Optimized for readability

### Components
- Card, Chip, Button, Input, PageHeader, EmptyState, Skeleton loaders
- All components follow consistent design tokens
- Hover states and transitions throughout

---

## 📁 Project Structure

```
tapped/
├── client/                    # React frontend
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   │   ├── ui/           # Design system components
│   │   │   ├── Layout.tsx
│   │   │   ├── TapCard.tsx
│   │   │   └── ...
│   │   ├── pages/            # Route pages
│   │   │   ├── Home.tsx
│   │   │   ├── TapList.tsx   # Hero page
│   │   │   ├── AdminLogin.tsx
│   │   │   └── ...
│   │   ├── api/              # API client
│   │   ├── types/            # TypeScript types
│   │   └── main.tsx
│   ├── tailwind.config.js    # Dark theme config
│   └── package.json
│
├── server/                    # Express backend
│   ├── src/
│   │   ├── config/           # Database config
│   │   ├── models/           # Mongoose schemas
│   │   │   ├── Beer.ts
│   │   │   ├── Tap.ts
│   │   │   ├── Event.ts
│   │   │   └── Admin.ts
│   │   ├── controllers/      # Business logic
│   │   ├── routes/           # API endpoints
│   │   ├── middleware/       # Auth middleware
│   │   └── index.ts
│   ├── scripts/
│   │   └── seed.ts           # Sample data generator
│   └── package.json
│
├── docs/                      # Documentation
├── DESIGN_SYSTEM.md          # UI guidelines
├── UI_REFACTOR_SUMMARY.md    # Recent updates
├── color-reference.html       # Visual color guide
└── README.md                 # Setup instructions
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd tapped
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup MongoDB**
```bash
# Start MongoDB locally
brew services start mongodb-community

# Or update server/.env with MongoDB Atlas URI
```

4. **Seed the database**
```bash
cd server
npm run seed
```

5. **Start development servers**
```bash
# From root directory
npm run dev
```

6. **Access the app**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5001
- Admin login: username `admin`, password `admin123`

---

## 🎓 Development Highlights

### Architecture Decisions
- **Monorepo**: Client and server in one repository with npm workspaces
- **TypeScript**: Full type safety across frontend and backend
- **Component Library**: Reusable UI components for consistency
- **API Design**: RESTful endpoints with proper error handling
- **Authentication**: JWT tokens with protected routes

### Performance Optimizations
- Skeleton loaders prevent layout shift
- Lazy loading for images
- Optimized re-renders with proper React patterns
- MongoDB indexes for fast queries

### Code Quality
- Consistent naming conventions
- Single responsibility principle
- Clean separation of concerns
- Comprehensive error handling
- TypeScript strict mode

---

## 📊 API Endpoints

### Public
- `GET /api/beers` - All beers
- `GET /api/beers/:id` - Single beer (increments view count)
- `GET /api/taps` - All taps with beer info
- `GET /api/events` - Upcoming events

### Admin (Protected)
- `POST /api/auth/login` - Admin login
- `POST /api/beers` - Create beer
- `PUT /api/beers/:id` - Update beer
- `DELETE /api/beers/:id` - Delete beer
- `PUT /api/taps/:tapNumber` - Update tap
- `POST /api/events` - Create event
- `GET /api/analytics/overview` - Dashboard stats

---

## 🎨 Design Showcase

### TapList Page (Hero)
- Search with icon
- 4 filter buttons (All, On Tap, Kicked, Coming)
- Stats cards showing tap counts
- Grid of premium tap cards
- Skeleton loading states
- Empty state handling

### TapCard Component
- Absolute positioned tap number badge
- Status chip with colored dot
- Beer name (clickable to detail page)
- Brewery name
- Grid layout: Style, ABV, IBU
- Description preview (2 lines)
- Optional installed date footer

### Admin Pages
- Consistent layout with left navigation
- Form inputs with validation
- Loading states on actions
- Success/error notifications
- Data tables with actions

---

## 📱 Responsive Breakpoints

- **Mobile**: 1 column tap grid
- **Tablet**: 2-3 column tap grid
- **Desktop**: 4 column tap grid
- **Large Desktop**: 4+ columns

---

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Protected admin routes
- HTTP-only cookies (if needed)
- Input validation and sanitization
- CORS configured for production

---

## 🧪 Testing Recommendations

### Frontend
- Unit tests with Vitest
- Component tests with React Testing Library
- E2E tests with Playwright

### Backend
- API tests with Supertest
- Integration tests with MongoDB Memory Server
- Unit tests for controllers

---

## 🚢 Deployment

### Frontend (Vercel/Netlify)
```bash
cd client
npm run build
# Deploy dist/ folder
```

### Backend (Railway/Heroku/DigitalOcean)
```bash
cd server
npm run build
# Deploy with Node.js runtime
# Set environment variables
```

### Database (MongoDB Atlas)
- Create cluster
- Whitelist IP addresses
- Update connection string in `.env`

---

## 📈 Future Enhancements

### High Priority
- [ ] Refactor remaining pages (BeerDetail, Events)
- [ ] Add Toast notifications
- [ ] Create Modal/Dialog component
- [ ] Improve admin table layouts
- [ ] Add image upload for beers

### Medium Priority
- [ ] Analytics charts (Chart.js or Recharts)
- [ ] Advanced filters (ABV/IBU ranges)
- [ ] Pagination or infinite scroll
- [ ] Export data to CSV
- [ ] Email notifications for events

### Nice to Have
- [ ] PWA support (offline mode)
- [ ] Dark/light mode toggle
- [ ] Multi-brewery support
- [ ] Customer reviews
- [ ] QR code tap labels
- [ ] Inventory tracking

---

## 📝 License

This is a portfolio project - feel free to use as reference.

---

## 👤 Author

**Brandon DeCloux**
- Portfolio: [your-portfolio.com]
- GitHub: [@yourusername]
- LinkedIn: [your-linkedin]

---

## 🙏 Acknowledgments

- Design inspiration: Modern SaaS dashboards, Untappd, BeerMenus
- Color palette: Dark theme best practices, craft beer aesthetics
- Component patterns: Shadcn/ui, Material-UI, Radix UI
- Icons: Heroicons (via inline SVG)

---

## 📸 Screenshots

**Recommended for Portfolio:**
1. TapList page - Full view with search and filters
2. TapCard - Close-up showing design details
3. Home page - Hero section
4. AdminLogin - Modern auth UI
5. Mobile view - Responsive layout

---

## 💡 What I Learned

### Technical Skills
- Full-stack TypeScript development
- MongoDB schema design and indexing
- JWT authentication patterns
- Tailwind CSS custom theme creation
- React component architecture
- RESTful API design

### Design Skills
- Dark theme color theory
- Component library design
- Responsive layouts
- Loading state patterns
- Empty state design
- Accessibility considerations

### Project Management
- Monorepo structure
- Documentation practices
- Git workflow
- Feature prioritization
- Code organization

---

🍺 **Cheers to clean code and great beer!**
