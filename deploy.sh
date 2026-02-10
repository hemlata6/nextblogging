#!/bin/bash

# Aurous Blog - Deploy Script

echo "🚀 Starting Aurous Blog Deployment..."

# Step 1: Install dependencies
echo "📦 Installing dependencies..."
npm install

# Step 2: Build the app
echo "🔨 Building Next.js app..."
npm run build

# Step 3: Stop existing process (if any)
echo "🛑 Stopping existing blog server..."
pm2 stop aurous-blog 2>/dev/null || true
pm2 delete aurous-blog 2>/dev/null || true

# Step 4: Start the app
echo "✅ Starting blog server..."
pm2 start npm --name "aurous-blog" -- start

# Step 5: Save PM2 config
echo "💾 Saving PM2 configuration..."
pm2 save

echo ""
echo "✅ Deployment complete!"
echo ""
echo "📊 App Status:"
pm2 status

echo ""
echo "📝 View logs:"
echo "  pm2 logs aurous-blog"
echo ""
echo "🔄 Restart app:"
echo "  pm2 restart aurous-blog"
echo ""
echo "🛑 Stop app:"
echo "  pm2 stop aurous-blog"
