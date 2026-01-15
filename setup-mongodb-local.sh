#!/bin/bash

# MongoDB Local Setup Script for macOS
echo "🗄️  MongoDB Local Setup for Tapped"
echo "===================================="
echo ""

# Check if Homebrew is installed
if ! command -v brew &> /dev/null; then
    echo "📦 Homebrew is not installed."
    echo ""
    echo "Please run this command first (will ask for your Mac password):"
    echo ""
    echo '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"'
    echo ""
    echo "After Homebrew is installed, run this script again."
    exit 1
fi

echo "✅ Homebrew is installed"
echo ""

# Check if MongoDB is already installed
if brew list mongodb-community@7.0 &> /dev/null; then
    echo "✅ MongoDB is already installed"
else
    echo "📥 Installing MongoDB..."
    echo ""
    
    # Add MongoDB tap
    brew tap mongodb/brew
    
    # Install MongoDB
    brew install mongodb-community@7.0
    
    if [ $? -eq 0 ]; then
        echo ""
        echo "✅ MongoDB installed successfully!"
    else
        echo ""
        echo "❌ MongoDB installation failed"
        exit 1
    fi
fi

echo ""

# Check if MongoDB is running
if brew services list | grep mongodb-community | grep started &> /dev/null; then
    echo "✅ MongoDB is already running"
else
    echo "🚀 Starting MongoDB..."
    brew services start mongodb-community@7.0
    
    # Wait a moment for it to start
    sleep 3
    
    if brew services list | grep mongodb-community | grep started &> /dev/null; then
        echo "✅ MongoDB started successfully!"
    else
        echo "⚠️  MongoDB may not have started properly"
        echo "   Check with: brew services list"
    fi
fi

echo ""
echo "🧪 Testing MongoDB connection..."
echo ""

# Test connection with mongosh
if command -v mongosh &> /dev/null; then
    mongosh --eval "db.version()" --quiet 2>/dev/null
    if [ $? -eq 0 ]; then
        echo ""
        echo "✅ MongoDB connection successful!"
    fi
else
    echo "Note: mongosh (MongoDB shell) not installed, but MongoDB service is running"
fi

echo ""
echo "✅ MongoDB Setup Complete!"
echo ""
echo "Your connection string for .env:"
echo "  MONGODB_URI=mongodb://localhost:27017/tapped"
echo ""
echo "Next steps:"
echo "  1. The .env file is already configured for local MongoDB"
echo "  2. Run: npm run seed"
echo "  3. Run: npm run dev"
echo ""
echo "To stop MongoDB: brew services stop mongodb-community@7.0"
echo "To restart MongoDB: brew services restart mongodb-community@7.0"
