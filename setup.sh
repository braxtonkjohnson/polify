#!/bin/bash

# Polify Setup Script
# This script installs all dependencies and sets up the development environment

set -e  # Exit on any error

echo "🚀 Setting up Polify development environment..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed. Please install Node.js 18 or higher."
    print_status "Visit: https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2)
REQUIRED_VERSION="18.0.0"

if ! node -e "process.exit(require('semver').gte('$NODE_VERSION', '$REQUIRED_VERSION') ? 0 : 1)" 2>/dev/null; then
    print_error "Node.js version $NODE_VERSION is not supported. Please install Node.js 18 or higher."
    exit 1
fi

print_success "Node.js version $NODE_VERSION detected"

# Check if pnpm is installed
if ! command -v pnpm &> /dev/null; then
    print_warning "pnpm is not installed. Installing pnpm..."
    npm install -g pnpm@9.0.0
    print_success "pnpm installed successfully"
else
    PNPM_VERSION=$(pnpm -v)
    print_success "pnpm version $PNPM_VERSION detected"
fi

# Install dependencies
print_status "Installing dependencies..."
pnpm install

if [ $? -eq 0 ]; then
    print_success "All dependencies installed successfully!"
else
    print_error "Failed to install dependencies"
    exit 1
fi

# Check if there are any linting issues
print_status "Running lint check..."
pnpm lint

if [ $? -eq 0 ]; then
    print_success "No linting issues found"
else
    print_warning "Some linting issues were found. You may want to fix them."
fi

# Display available commands
echo ""
echo "🎉 Setup complete! Here are the available commands:"
echo ""
echo -e "${BLUE}Development commands:${NC}"
echo "  pnpm dev              # Run all apps in development mode"
echo "  pnpm dev:web          # Run web app only"
echo "  pnpm dev:api          # Run API server only"
echo "  pnpm dev:mobile       # Run mobile app only"
echo "  pnpm dev:desktop      # Run desktop app only"
echo "  pnpm dev:docs         # Run docs app only"
echo ""
echo -e "${BLUE}Build commands:${NC}"
echo "  pnpm build            # Build all apps"
echo "  pnpm build:web        # Build web app only"
echo "  pnpm build:api        # Build API server only"
echo "  pnpm build:mobile     # Build mobile app only"
echo "  pnpm build:desktop    # Build desktop app only"
echo "  pnpm build:docs       # Build docs app only"
echo ""
echo -e "${BLUE}Utility commands:${NC}"
echo "  pnpm lint             # Run linting"
echo "  pnpm format           # Format code"
echo "  pnpm check-types      # Check TypeScript types"
echo ""
echo -e "${GREEN}To start developing, run:${NC}"
echo "  pnpm dev"
echo ""
echo -e "${YELLOW}Note: Make sure to set up your environment variables in .env files if needed.${NC}"
