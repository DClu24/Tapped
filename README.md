# Tapped 🍺

> **What's on tap, right now.**

A production-quality, full-stack taproom management and discovery app for craft breweries. Built with modern technologies and best practices to showcase clean architecture and real-world application design.

## 🎯 Project Overview

**Tapped** is a comprehensive brewery management platform that allows breweries to:
- Display their current tap list in real-time
- Manage a catalog of beers with detailed information
- Promote events like trivia nights, live music, and special releases
- Track analytics on beer popularity and customer engagement
- Provide a beautiful public-facing interface for customers

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Axios** for API communication

### Backend
- **Node.js** with Express
- **TypeScript** for type safety
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing

## 📁 Project Structure

```
tapped/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── api/           # API client and endpoints
│   │   ├── components/    # Reusable React components
│   │   ├── pages/         # Page components
│   │   ├── types/         # TypeScript type definitions
│   │   └── main.tsx       # Application entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
│
├── server/                # Backend Express API
│   ├── src/
│   │   ├── config/        # Database configuration
│   │   ├── controllers/   # Request handlers
│   │   ├── middleware/    # Express middleware
│   │   ├── models/        # MongoDB/Mongoose models
│   │   ├── routes/        # API route definitions
│   │   ├── utils/         # Utility functions (seed script)
│   │   └── index.ts       # Server entry point
│   ├── .env               # Environment variables
│   ├── package.json
│   └── tsconfig.json
│
├── package.json           # Root package for workspaces
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **MongoDB** (local installation or MongoDB Atlas account)
- **npm** or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tapped
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   This will install dependencies for both client and server workspaces.

3. **Configure environment variables**
   
   Navigate to the server directory and copy the example env file:
   ```bash
   cd server
   cp .env.example .env
   ```
   
   Edit `.env` and add your MongoDB connection string:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string_here
   JWT_SECRET=your_secret_key_here
   ADMIN_USERNAME=admin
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

**Tapped** - Showcasing modern full-stack development practices with React, Node.js, TypeScript, and MongoDB.
