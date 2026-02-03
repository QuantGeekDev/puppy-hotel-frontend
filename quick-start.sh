#!/bin/bash

echo "🐾 Puppy Hotel Quick Start"
echo "========================="

# Navigate to project directory
cd "$(dirname "$0")"

# Initialize git
echo "📂 Initializing git repository..."
git init
git add .
git commit -m "Initial commit: Puppy Hotel landing page"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Check if ngrok is installed
if ! command -v ngrok &> /dev/null; then
    echo "🌐 Installing ngrok..."
    npm install -g ngrok
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "🚀 To start:"
echo "   1. npm run dev"
echo "   2. In another terminal: ngrok http 3000"
echo ""
echo "Your puppy hotel will be running locally and accessible via ngrok tunnel!"