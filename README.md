# Drafted 🍺

> **What's on tap, right now.**

A production-quality, full-stack taproom management and discovery platform for craft breweries. Built with modern technologies and best practices to demonstrate clean architecture, type safety, and real-world application design.

## 🎯 Project Overview

**Drafted** is a comprehensive brewery management platform that enables breweries to:
- **Display current tap lists** in real-time with detailed beer information
- **Manage beer catalog** with styles, ABV, IBU, ingredients, and tasting notes
- **Promote events** including trivia nights, live music, and special releases
- **Track analytics** on beer popularity and customer engagement
- **Provide beautiful public interface** for customers to explore offerings

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript for type-safe component development
- **React Router** for client-side navigation
- **Vite** for fast development and optimized production builds
- **Tailwind CSS** for modern, responsive styling
- **Axios** for API communication with interceptors

### Backend
- **Node.js** with Express for RESTful API
- **TypeScript** for end-to-end type safety
- **MongoDB** with Mongoose ODM for flexible document storage
- **JWT** for secure authentication
- **bcryptjs** for password hashing

### Architecture Highlights
- **Centralized error handling** on both client and server
- **Consistent API response patterns** with typed interfaces
- **Reusable UI components** following atomic design principles
- **Custom hooks** for common data-fetching patterns
- **Environment-based configuration** for dev/prod environments

## 📁 Project Structure

```
tapped/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── api/           # API client with axios interceptors
│   │   ├── components/    # Reusable React components
│   │   │   └── ui/        # Atomic UI components (Button, Card, etc.)
│   │   ├── hooks/         # Custom React hooks
│   │   ├── pages/         # Page components (routes)
│   │   ├── types/         # TypeScript type definitions
│   │   ├── utils/         # Utility functions (error handling)
│   │   └── main.tsx       # Application entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
│
├── server/                # Backend Express API
│   ├── src/
│   │   ├── config/        # Database configuration
│   │   ├── controllers/   # Request handlers (business logic)
│   │   ├── middleware/    # Express middleware (auth, etc.)
│   │   ├── models/        # MongoDB/Mongoose models
│   │   ├── routes/        # API route definitions
│   │   ├── types/         # Shared TypeScript types
│   │   ├── utils/         # Utility functions (errors, seed)
│   │   └── index.ts       # Server entry point
│   ├── .env               # Environment variables (not in git)
│   ├── .env.example       # Environment template
│   ├── package.json
│   └── tsconfig.json
│
└── package.json           # Root package for npm workspaces
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **MongoDB** (local installation or MongoDB Atlas account)
- **npm** or **yarn**

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/DClu24/Tapped.git
   cd tapped
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   This installs dependencies for both client and server using npm workspaces.

3. **Configure environment variables**
   
   Create a `.env` file in the `server/` directory:
   ```bash
   cd server
   cp .env.example .env
   ```
   
   Edit `server/.env` with your configuration:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/tapped
   JWT_SECRET=your_secure_random_string_here
   ADMIN_USERNAME=admin
   ADMIN_PASSWORD=your_secure_password_here
   ```

4. **Seed the database** (optional but recommended)
   ```bash
   cd server
   npm run seed
   ```
   This creates sample beers, taps, events, and an admin user.

5. **Start development servers**
   
   **Terminal 1** - Start the backend:
   ```bash
   cd server
   npm run dev
   ```
   Server runs on `http://localhost:5000`

   **Terminal 2** - Start the frontend:
   ```bash
   cd client
   npm run dev
   ```
   Client runs on `http://localhost:5173`

6. **Access the application**
   - **Public site**: `http://localhost:5173`
   - **Admin login**: `http://localhost:5173/admin/login`
   - **API health check**: `http://localhost:5000/api/health`

### Default Admin Credentials

After seeding the database:
- **Username**: `admin` (or value from `.env`)
- **Password**: `admin123` (or value from `.env`)

## 📚 API Documentation

### Public Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/beers` | Get all beers |
| GET | `/api/beers/:id` | Get beer details (increments view count) |
| GET | `/api/taps` | Get all taps with beer info |
| GET | `/api/events` | Get all events |
| GET | `/api/events?upcoming=true` | Get only upcoming events |

### Protected Endpoints (require JWT token)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Admin login |
| GET | `/api/auth/verify` | Verify JWT token |
| POST | `/api/beers` | Create new beer |
| PUT | `/api/beers/:id` | Update beer |
| DELETE | `/api/beers/:id` | Delete beer |
| PUT | `/api/taps/:number` | Update tap |
| POST | `/api/taps/:number/assign` | Assign beer to tap |
| POST | `/api/taps/:number/clear` | Clear tap |
| POST | `/api/events` | Create event |
| PUT | `/api/events/:id` | Update event |
| DELETE | `/api/events/:id` | Delete event |
| GET | `/api/analytics/most-viewed` | Get most viewed beers |
| GET | `/api/analytics/style-popularity` | Get style statistics |
| GET | `/api/analytics/overall` | Get overall stats |

## 🏗️ Key Features

### Public Features
- **Responsive tap list** with real-time status (On Tap, Kicked, Coming Soon)
- **Detailed beer pages** with ABV, IBU, ingredients, and tasting notes
- **Event calendar** with featured events and registration info
- **Search and filter** by beer style, name, or status
- **Mobile-friendly design** optimized for brewery patrons

### Admin Features
- **Secure authentication** with JWT tokens
- **Beer management** CRUD operations with full details
- **Tap management** assign beers, update status, track install dates
- **Event management** create and promote brewery events
- **Analytics dashboard** view counts, style popularity, seasonal trends

## 🛡️ Security Features

- **Password hashing** with bcryptjs (10 salt rounds)
- **JWT authentication** with 7-day expiration
- **Protected routes** middleware-based authorization
- **Environment variables** for sensitive configuration
- **Input validation** on MongoDB schema level
- **Error handling** sanitizes error messages in production

## 🧪 Development

### Available Scripts

**Root**
```bash
npm install          # Install all dependencies
```

**Server** (`server/`)
```bash
npm run dev          # Start dev server with hot reload
npm run build        # Compile TypeScript to JavaScript
npm start            # Run compiled production server
npm run seed         # Seed database with sample data
```

**Client** (`client/`)
```bash
npm run dev          # Start Vite dev server
npm run build        # Build for production
npm run preview      # Preview production build
```

### Code Organization Principles

- **Controllers**: Keep thin, delegate to services/models
- **Error handling**: Centralized utilities, consistent patterns
- **Types**: Defined once, used everywhere (DRY)
- **Components**: Small, reusable, single responsibility
- **Hooks**: Extract common patterns, testable logic

## 🚀 Production Deployment

### Environment Setup

1. Set `NODE_ENV=production` in server `.env`
2. Use strong `JWT_SECRET` (generate with crypto)
3. Configure production MongoDB URI (MongoDB Atlas recommended)
4. Build client: `cd client && npm run build`
5. Build server: `cd server && npm run build`
6. Serve client build with static server or CDN
7. Run server: `cd server && npm start`

### Recommended Hosting

- **Frontend**: Vercel, Netlify, or AWS S3 + CloudFront
- **Backend**: Heroku, Railway, AWS EC2, or DigitalOcean
- **Database**: MongoDB Atlas (free tier available)

## 📝 License

This project is open source and available for educational purposes.

## 🤝 Contributing

This is a portfolio project, but feedback and suggestions are welcome!

## 📧 Contact

Brandon DeCloux - [GitHub](https://github.com/DClu24)

---

**Built with ❤️ and ☕ by Brandon DeCloux**
   ADMIN_PASSWORD=admin123
   ```

4. **Seed the database**
   ```bash
   npm run seed
   ```
   This creates:
   - 10 sample beers
   - 20 taps (8 active)
   - 5 events
   - 1 admin user

5. **Start the development servers**
   ```bash
   # From the root directory
   npm run dev
   ```
   
   This runs both client and server concurrently:
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000

## 📋 Features

### Public Features
- **Live Tap List**: View all 20 taps with current beers, ABV, style, and status
- **Beer Details**: Click any beer to see full description, ingredients, and characteristics
- **Events Calendar**: Browse upcoming brewery events with filtering
- **Responsive Design**: Mobile-first, works beautifully on all devices

### Admin Features
- **Secure Login**: JWT-based authentication
- **Beer Management**: Full CRUD operations for beer catalog
- **Tap Management**: Assign beers to taps, update statuses (ON/KICKED/COMING_SOON)
- **Event Management**: Create and manage brewery events
- **Analytics Dashboard**: 
  - Most viewed beers
  - Style popularity statistics
  - Overall brewery metrics

## 🔐 Admin Access

Default credentials (change these in production!):
- **Username**: `admin`
- **Password**: `admin123`

Access the admin panel at: http://localhost:3000/admin/login

## 🗄️ Data Models

### Beer
- Name, brewery, style, ABV, IBU
- Description and tags
- Ingredients list
- Seasonal flag
- View count tracking

### Tap
- Tap number (1-20)
- Beer reference
- Status (ON/KICKED/COMING_SOON)
- Installation date and notes

### Event
- Title, type, description
- Date and time
- Featured flag
- Flexible details object for event-specific data

### Admin
- Username and hashed password
- Role-based access

## 🌐 API Endpoints

### Public Endpoints
```
GET    /api/beers          - Get all beers
GET    /api/beers/:id      - Get beer by ID
GET    /api/taps           - Get all taps
GET    /api/events         - Get all events
```

### Protected Endpoints (require JWT)
```
POST   /api/auth/login     - Admin login
GET    /api/auth/verify    - Verify token

POST   /api/beers          - Create beer
PUT    /api/beers/:id      - Update beer
DELETE /api/beers/:id      - Delete beer

PUT    /api/taps/:number   - Update tap
POST   /api/taps/:number/assign  - Assign beer to tap
POST   /api/taps/:number/clear   - Clear tap

POST   /api/events         - Create event
PUT    /api/events/:id     - Update event
DELETE /api/events/:id     - Delete event

GET    /api/analytics/most-viewed      - Most viewed beers
GET    /api/analytics/style-popularity - Style statistics
GET    /api/analytics/overall          - Overall stats
```

## 🧪 Development Scripts

```bash
# Root directory
npm run dev          # Run both client and server
npm run dev:client   # Run only frontend
npm run dev:server   # Run only backend
npm run build        # Build both applications
npm run seed         # Seed database

# Client directory
npm run dev          # Start Vite dev server
npm run build        # Build for production
npm run preview      # Preview production build

# Server directory
npm run dev          # Start with auto-reload
npm run build        # Compile TypeScript
npm run start        # Run compiled code
npm run seed         # Seed database
```

## 🎨 Design Decisions

### Architecture
- **Monorepo**: Client and server in one repo with npm workspaces
- **Clean separation**: Models, controllers, and routes clearly separated
- **Type safety**: Full TypeScript coverage on both frontend and backend
- **RESTful API**: Standard HTTP methods and status codes

### UI/UX
- **Mobile-first**: Designed for small screens, scales up beautifully
- **Fast scanning**: Tap list optimized for quick viewing
- **Clear hierarchy**: Important information stands out
- **Accessible**: Semantic HTML and proper ARIA labels

### Database
- **MongoDB**: Flexible schema perfect for varied event types
- **Indexed fields**: Fast queries on common operations
- **Populated references**: Tap list includes full beer details

## 🚢 Deployment

### Frontend (Vercel/Netlify)
1. Build the client: `npm run build --workspace=client`
2. Deploy the `client/dist` directory
3. Set environment variable: `VITE_API_URL` to your backend URL

### Backend (Railway/Render/Heroku)
1. Set environment variables (MONGODB_URI, JWT_SECRET, etc.)
2. The platform will detect and build the Node.js app
3. Ensure PORT is set from environment

### Database (MongoDB Atlas)
1. Create a free cluster at mongodb.com/atlas
2. Add your connection string to `.env`
3. Whitelist your deployment IP addresses

## 📝 Future Enhancements

- [ ] Image uploads for beers and events
- [ ] Customer reviews and ratings
- [ ] Email notifications for events
- [ ] QR code tap list for in-person viewing
- [ ] Inventory management and keg tracking
- [ ] Multi-brewery support
- [ ] Social media integration
- [ ] Mobile app (React Native)

## 📄 License

MIT License - feel free to use this project for learning or as a base for your own brewery app!

---

**Drafted** - Showcasing modern full-stack development practices with React, Node.js, TypeScript, and MongoDB.
