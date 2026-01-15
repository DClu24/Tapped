#!/bin/bash

# Quick MongoDB Test Script
echo "🧪 Testing MongoDB Connection..."
echo ""

cd "$(dirname "$0")/server"

if [ ! -f ".env" ]; then
    echo "❌ server/.env file not found!"
    exit 1
fi

# Check if MONGODB_URI is configured
if grep -q "localhost:27017\|your_mongodb" .env; then
    echo "⚠️  Warning: MONGODB_URI may not be configured yet"
    echo "   Current value in .env:"
    grep MONGODB_URI .env
    echo ""
    echo "Please update server/.env with your MongoDB connection string"
    exit 1
fi

echo "✅ MongoDB URI is configured"
echo ""
echo "Testing connection..."
echo ""

# Try to connect
npm run seed

if [ $? -eq 0 ]; then
    echo ""
    echo "🎉 SUCCESS! MongoDB is connected and database is seeded!"
    echo ""
    echo "You now have:"
    echo "  ✅ 10 sample beers"
    echo "  ✅ 20 taps"
    echo "  ✅ 5 events"
    echo "  ✅ 1 admin user (admin/admin123)"
    echo ""
    echo "Ready to start the app!"
    echo "Run: npm run dev"
else
    echo ""
    echo "❌ Connection failed. Please check:"
    echo "  1. MongoDB is running (if local)"
    echo "  2. Connection string is correct in server/.env"
    echo "  3. Network access is allowed (if Atlas)"
    echo "  4. Username and password are correct"
fi
