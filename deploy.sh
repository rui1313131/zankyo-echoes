#!/bin/bash
# Zankyō - One-command deployment script
# Usage: bash deploy.sh

set -e

GH="/c/Program Files/GitHub CLI/gh.exe"
REPO_NAME="zankyo-echoes"

echo "=== 残響 ZANKYŌ — Deployment ==="
echo ""

# Check auth
if ! "$GH" auth status &>/dev/null; then
  echo "Authenticating with GitHub..."
  "$GH" auth login --web --git-protocol https
fi

# Get username
USERNAME=$("$GH" api user --jq .login 2>/dev/null)
echo "Deploying as: $USERNAME"

# Create repo if it doesn't exist
if ! "$GH" repo view "$USERNAME/$REPO_NAME" &>/dev/null; then
  echo "Creating repository: $REPO_NAME"
  "$GH" repo create "$REPO_NAME" --public --description "残響 (Zankyō) - Echoes: A 3D echolocation horror game" --source=. --push
else
  echo "Repository exists. Pushing..."
  git remote set-url origin "https://github.com/$USERNAME/$REPO_NAME.git" 2>/dev/null || \
    git remote add origin "https://github.com/$USERNAME/$REPO_NAME.git"
  git push -u origin master
fi

# Build production
echo "Building production bundle..."
npm run build

# Deploy to gh-pages
echo "Deploying to GitHub Pages..."
npx gh-pages -d dist

# Enable Pages
echo "Enabling GitHub Pages..."
"$GH" api "repos/$USERNAME/$REPO_NAME/pages" \
  --method POST \
  --field "source[branch]=gh-pages" \
  --field "source[path]=/" 2>/dev/null || true

echo ""
echo "=== DEPLOYMENT COMPLETE ==="
echo ""
echo "Your game is live at:"
echo "  https://$USERNAME.github.io/$REPO_NAME/"
echo ""
echo "Note: It may take 1-2 minutes for the page to become available."
