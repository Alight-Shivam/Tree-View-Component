#!/bin/bash

# Tree View App - Quick Setup Script
# This script sets up the entire project automatically

echo "🌳 Tree View Component - Quick Setup"
echo "===================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 20+ first."
    echo "   Visit: https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 20 ]; then
    echo "⚠️  Node.js version $NODE_VERSION detected. Version 20+ is recommended."
fi

echo "✅ Node.js $(node -v) detected"
echo ""

# Check if we're in the project directory
if [ ! -f "package.json" ]; then
    echo "❌ package.json not found. Please run this script from the project root."
    exit 1
fi

echo "📦 Installing dependencies..."
echo ""

# Install dependencies
npm install

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Dependencies installed successfully!"
else
    echo ""
    echo "❌ Failed to install dependencies."
    exit 1
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "  1. Start development server:  npm run dev"
echo "  2. Build for production:      npm run build"
echo "  3. Preview production build:  npm run preview"
echo ""
echo "📚 Documentation:"
echo "  - README.md         - Main documentation"
echo "  - ADVANCED_USAGE.md - Advanced usage examples"
echo "  - SETUP.md          - Detailed setup guide"
echo ""
echo "Happy coding! 🚀"
