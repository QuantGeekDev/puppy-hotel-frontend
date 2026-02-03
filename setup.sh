#!/bin/bash

echo "🐾 Setting up Puppy Hotel project..."

# Initialize git repository
git init
git add .
git commit -m "Initial commit: Puppy Hotel landing page"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Install ngrok globally if not installed
if ! command -v ngrok &> /dev/null; then
    echo "🌐 Installing ngrok..."
    npm install -g ngrok
fi

echo "✅ Setup complete!"
echo "🚀 Run 'npm run dev' to start the development server"
echo "🌍 Then run 'ngrok http 3000' to create a public tunnel"