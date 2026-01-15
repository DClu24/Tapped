#!/bin/bash

# Tapped - Quick Setup Script
# This script helps you get started with the Tapped brewery app

echo "🍺 Welcome to Tapped Setup!"
echo "================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    echo "   Visit: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js detected: $(node --version)"
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Please run this script from the tapped project root directory"
    exit 1
fi

echo "📦 Current directory looks good!"
echo ""

# Check if MongoDB URI is configured
if [ -f "server/.env" ]; then
    if grep -q "your_mongodb" server/.env; then
        echo "⚠️  MongoDB URI not configured yet!"
        echo ""
        echo "Please edit server/.env and update MONGODB_URI with your connection string."
        echo ""
        echo "Options:"
        echo "  1. Local MongoDB: mongodb://localhost:27017/tapped"
        echo "  2. MongoDB Atlas: Get from https://mongodb.com/atlas"
        echo ""
        read -p "Have you configured MongoDB? (y/n): " -n 1 -r
        echo ""
        if [[ ! $REPLY =~ ^[Yy]$ ]]; then
            echo ""
            echo "Please configure MongoDB first, then run this script again."
            exit 1
        fi
    fi
fi

echo ""
echo "🌱 Ready to seed the database?"
echo "This will create:"
echo "  - 10 sample beers"
echo "  - 20 taps"
echo "  - 5 events"
echo "  - 1 admin user"
echo ""
read -p "Seed database now? (y/n): " -n 1 -r
echo ""

if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo ""
    echo "🌱 Seeding database..."
    npm run seed
    
    if [ $? -eq 0 ]; then
        echo ""
        echo "✅ Database seeded successfully!"
    else
        echo ""
        echo "❌ Seeding failed. Please check your MongoDB connection."
        exit 1
    fi
fi

echo ""
echo "🚀 Ready to start the development servers?"
echo ""
echo "This will start:"
echo "  - Frontend: http://localhost:3000"
echo "  - Backend:  http://localhost:5000"
echo ""
read -p "Start servers? (y/n): " -n 1 -r
echo ""

if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo ""
    echo "🚀 Starting development servers..."
    echo ""
    echo "Press Ctrl+C to stop the servers"
    echo ""
    npm run dev
else
    echo ""
    echo "✅ Setup complete!"
    echo ""
    echo "To start the servers manually, run:"
    echo "  npm run dev"
    echo ""
    echo "Then visit:"
    echo "  Frontend: http://localhost:3000"
    echo "  Backend:  http://localhost:5000"
    echo ""
    echo "Admin login:"
    echo "  Username: admin"
    echo "  Password: admin123"
fi

echo ""
echo "🍺 Happy brewing!"
