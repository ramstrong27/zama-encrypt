#!/bin/bash

# Install Dependencies Script for Linux/Mac
# Run this script: chmod +x install.sh && ./install.sh

echo "📦 Installing dependencies..."
echo ""

# Check if npm is available
if ! command -v npm &> /dev/null; then
    echo "❌ npm not found. Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✅ npm found: $(npm --version)"
echo ""

# Install contract dependencies
echo "📦 Installing contract dependencies..."
cd contracts
if [ -f package.json ]; then
    npm install
    if [ $? -eq 0 ]; then
        echo "✅ Contract dependencies installed!"
    else
        echo "❌ Failed to install contract dependencies"
        cd ..
        exit 1
    fi
else
    echo "❌ package.json not found in contracts directory"
    cd ..
    exit 1
fi
cd ..

# Install frontend dependencies
echo ""
echo "📦 Installing frontend dependencies..."
cd frontend
if [ -f package.json ]; then
    npm install
    if [ $? -eq 0 ]; then
        echo "✅ Frontend dependencies installed!"
    else
        echo "❌ Failed to install frontend dependencies"
        cd ..
        exit 1
    fi
else
    echo "❌ package.json not found in frontend directory"
    cd ..
    exit 1
fi
cd ..

echo ""
echo "🎉 All dependencies installed successfully!"
echo ""
echo "Next steps:"
echo "1. Create .env files (see SETUP.md)"
echo "2. Compile contract: cd contracts && npm run compile"
echo "3. Generate ABI: npm run generate-abi"
echo "4. Deploy: npm run deploy:sepolia"

