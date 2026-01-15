# Quick Start Guide - Tapped

## ✨ NEW: Premium Dark UI/UX Refactor Complete!

The app now features a **production-quality dark theme** with:
- 🎨 Modern dark theme with amber accent
- 🧩 Complete component library (7 new UI components)
- 🚀 Premium TapList page with search & filters
- 💎 Polished cards, chips, buttons, and inputs
- ⚡ Skeleton loaders and smooth animations
- 📱 Fully responsive design

👉 **Check out `/components` route to see all UI components!**
👉 **See DESIGN_SYSTEM.md for the full design guide**
👉 **See UI_REFACTOR_SUMMARY.md for complete changelog**

---

## What You Just Built

You now have a complete, production-ready taproom management application with:

✅ **Frontend** (React + TypeScript + Vite + Tailwind)
- Public tap list page
- Beer detail pages
- Events calendar
- Admin dashboard with full CRUD operations

✅ **Backend** (Node.js + Express + TypeScript)
- RESTful API with JWT authentication
- MongoDB database with Mongoose
- Seed script with realistic data

✅ **Clean Architecture**
- Monorepo structure with npm workspaces
- Type-safe on both frontend and backend
- Separated concerns (models, controllers, routes)

## Next Steps to Run the App

### 1. Set Up MongoDB

**Option A: Local MongoDB**
```bash
# Install MongoDB locally (if not already installed)
brew install mongodb-community  # macOS
# OR follow instructions at: https://www.mongodb.com/docs/manual/installation/

# Start MongoDB
brew services start mongodb-community
```

**Option B: MongoDB Atlas (Recommended)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new cluster (free tier is fine)
4. Get your connection string
5. Update `server/.env` with your connection string

### 2. Configure Environment

```bash
cd server
# The .env file is already created, just update MONGODB_URI:
# MONGODB_URI=mongodb://localhost:27017/tapped  (for local)
# OR
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/tapped  (for Atlas)
```

### 3. Seed the Database

```bash
# From the root directory
npm run seed
```

This will create:
- ✅ 10 realistic beers (IPAs, stouts, pilsners, etc.)
- ✅ 20 taps (8 currently on tap)
- ✅ 5 events (trivia, live music, food trucks)
- ✅ 1 admin user (username: admin, password: admin123)

### 4. Start Development Servers

```bash
# From the root directory
npm run dev
```

This will start:
- 🌐 Frontend: http://localhost:3000
- 🔌 Backend: http://localhost:5000

### 5. Explore the App

**Public Pages:**
- Home: http://localhost:3000
- Tap List: http://localhost:3000/taps
- Events: http://localhost:3000/events
- Beer Detail: Click any beer to see details

**Admin Pages:**
1. Go to http://localhost:3000/admin/login
2. Login with:
   - Username: `admin`
   - Password: `admin123`
3. Access:
   - Dashboard
   - Manage Beers (CRUD)
   - Manage Taps (assign beers, change status)
   - Manage Events (create, edit, delete)
   - Analytics (view stats)

## Project Structure Overview

```
tapped/
├── client/               Frontend (what customers see)
│   ├── src/
│   │   ├── api/         API client functions
│   │   ├── components/  Reusable UI components
│   │   ├── pages/       Page components (Home, TapList, etc.)
│   │   └── types/       TypeScript interfaces
│   └── package.json
│
├── server/              Backend (API + Database)
│   ├── src/
│   │   ├── config/      Database connection
│   │   ├── controllers/ Business logic
│   │   ├── middleware/  Auth & error handling
│   │   ├── models/      MongoDB schemas
│   │   ├── routes/      API endpoints
│   │   └── utils/       Seed script
│   └── .env            Environment variables
│
└── package.json         Root workspace config
```

## Common Commands

```bash
# Development
npm run dev              # Start both frontend & backend
npm run dev:client       # Start only frontend
npm run dev:server       # Start only backend

# Database
npm run seed             # Populate database with sample data

# Build for production
npm run build            # Build both client and server

# Individual workspace commands
npm run <command> --workspace=client
npm run <command> --workspace=server
```

## API Testing

You can test the API using curl or Postman:

```bash
# Get all beers
curl http://localhost:5000/api/beers

# Get all taps
curl http://localhost:5000/api/taps

# Login (get JWT token)
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

## Making Changes

### Add a New Beer
1. Login to admin panel
2. Go to "Manage Beers"
3. Click "Add New Beer"
4. Fill in the form and save

### Assign Beer to Tap
1. Login to admin panel
2. Go to "Manage Taps"
3. Click "Assign Beer" on any tap
4. Select a beer from the dropdown

### Create an Event
1. Login to admin panel
2. Go to "Manage Events"
3. Click "Add New Event"
4. Fill in event details

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running (if local)
- Check your connection string in `server/.env`
- Ensure network access is allowed (if using Atlas)

### Port Already in Use
```bash
# Kill process on port 3000 or 5000
lsof -ti:3000 | xargs kill -9
lsof -ti:5000 | xargs kill -9
```

### TypeScript Errors
```bash
# Reinstall dependencies
rm -rf node_modules client/node_modules server/node_modules
npm install
```

## Customization Ideas

1. **Change the brewery name**: Update references to "Local Brew Co."
2. **Add more beers**: Use the seed script as a template
3. **Customize colors**: Edit `client/tailwind.config.js`
4. **Add images**: Extend Beer model with imageUrl field
5. **Email notifications**: Integrate SendGrid or similar

## Deployment Checklist

When ready to deploy:
- [ ] Change admin password in production
- [ ] Use strong JWT_SECRET
- [ ] Set NODE_ENV=production
- [ ] Use MongoDB Atlas for database
- [ ] Set up environment variables on hosting platform
- [ ] Build optimized production bundle
- [ ] Enable HTTPS
- [ ] Set up monitoring/logging

## Need Help?

Check the main README.md for:
- Complete API documentation
- Data model details
- Architecture decisions
- Deployment guides

## What Makes This Portfolio-Ready

✨ **Clean Code**: Organized, commented, type-safe
🏗️ **Real Architecture**: Not a toy app—production patterns
🎨 **Modern UI**: Tailwind, mobile-first, responsive
🔒 **Security**: JWT auth, password hashing
📊 **Analytics**: Real tracking and insights
🧪 **Realistic Data**: Seed script with believable content
📝 **Documentation**: Comprehensive README and guides

Enjoy building with Tapped! 🍺
