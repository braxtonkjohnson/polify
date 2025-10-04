#!/bin/bash

# Polify Run Script
# Quick script to run the development environment

set -e

echo "🚀 Starting Polify development environment..."

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "❌ Dependencies not installed. Please run ./setup.sh first."
    exit 1
fi

# Start all apps in development mode
echo "Starting all applications..."
pnpm dev
