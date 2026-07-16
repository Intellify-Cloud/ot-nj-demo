#!/usr/bin/env bash
# Build and deploy the Neha Jivan OT demo site.
# Repo:   https://github.com/Intellify-Cloud/ot-nj-demo
# Deploy: Vercel (production)
set -euo pipefail

echo "Installing dependencies..."
npm install

echo "Type-checking and building..."
npm run build

echo "Pushing to GitHub (Intellify-Cloud/ot-nj-demo, main)..."
git push origin main

echo "Deploying to Vercel (production)..."
npx vercel --prod --yes
