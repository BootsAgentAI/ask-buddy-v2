#!/bin/bash

# Ask Buddy AI - Safe Setup Script
# This script helps you set up API keys safely

echo "🐕 Ask Buddy AI - Safe Setup Helper"
echo "===================================="
echo ""

# Color codes for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if .env exists
if [ -f ".env" ]; then
    echo -e "${YELLOW}⚠️  .env file already exists!${NC}"
    echo ""
    read -p "Do you want to edit it? (y/n): " edit_existing
    if [ "$edit_existing" != "y" ]; then
        echo "Setup cancelled. Your existing .env is unchanged."
        exit 0
    fi
else
    echo "Creating .env file from template..."
    cp .env.example .env
    echo -e "${GREEN}✓ Created .env file${NC}"
    echo ""
fi

# Verify .gitignore protection
echo "Checking security..."
if grep -q "^\.env$" .gitignore; then
    echo -e "${GREEN}✓ .env is protected by .gitignore${NC}"
else
    echo -e "${RED}✗ WARNING: .env not in .gitignore!${NC}"
    echo "Adding .env to .gitignore..."
    echo ".env" >> .gitignore
fi

# Verify .env is not tracked by git
if git ls-files --error-unmatch .env > /dev/null 2>&1; then
    echo -e "${RED}✗ DANGER: .env is tracked by git!${NC}"
    echo "Removing from git tracking..."
    git rm --cached .env
    echo -e "${GREEN}✓ Removed .env from git tracking${NC}"
else
    echo -e "${GREEN}✓ .env is not tracked by git${NC}"
fi

echo ""
echo "===================================="
echo "Now let's add your API keys"
echo "===================================="
echo ""

# Get Claude API Key
echo "📝 Claude AI API Key"
echo "   Get it from: https://console.anthropic.com/settings/keys"
echo ""
read -p "Enter your Claude API key (or press Enter to skip): " claude_key
echo ""

# Get Google Places API Key
echo "📝 Google Places API Key"
echo "   Get it from: https://console.cloud.google.com/apis/credentials"
echo ""
read -p "Enter your Google Places API key (or press Enter to skip): " google_key
echo ""

# Get City Configuration
echo "📍 City Configuration"
echo ""
read -p "City name (default: Valparaiso): " city_name
city_name=${city_name:-Valparaiso}

read -p "Latitude (default: 41.4839): " latitude
latitude=${latitude:-41.4839}

read -p "Longitude (default: -87.0611): " longitude
longitude=${longitude:-87.0611}

read -p "Search radius in meters (default: 5000): " radius
radius=${radius:-5000}

# Update .env file
echo ""
echo "Writing configuration to .env..."

cat > .env << EOF
# Ask Buddy Environment Variables
# NEVER commit this file to git!

# Claude AI API Key (from https://console.anthropic.com/settings/keys)
CLAUDE_API_KEY=${claude_key}

# Google Places API Key (from https://console.cloud.google.com/apis/credentials)
GOOGLE_PLACES_API_KEY=${google_key}

# City Configuration
CITY_NAME=${city_name}
CITY_LATITUDE=${latitude}
CITY_LONGITUDE=${longitude}
SEARCH_RADIUS=${radius}

# Server Configuration
PORT=3000
BASE_URL=http://localhost:3000

# Optional: Deployment type
DEPLOYMENT_TYPE=city
EOF

echo -e "${GREEN}✓ Configuration saved to .env${NC}"
echo ""

# Verify configuration
echo "===================================="
echo "Verifying your setup..."
echo "===================================="
echo ""

if [ -z "$claude_key" ]; then
    echo -e "${YELLOW}⚠️  Claude API key not set${NC}"
    echo "   You'll need to add it to .env manually"
else
    echo -e "${GREEN}✓ Claude API key configured${NC}"
fi

if [ -z "$google_key" ]; then
    echo -e "${YELLOW}⚠️  Google Places API key not set${NC}"
    echo "   You'll need to add it to .env manually"
else
    echo -e "${GREEN}✓ Google Places API key configured${NC}"
fi

echo -e "${GREEN}✓ City: ${city_name}${NC}"
echo -e "${GREEN}✓ Location: ${latitude}, ${longitude}${NC}"
echo ""

# Final security check
echo "===================================="
echo "Final Security Check"
echo "===================================="
echo ""

# Check git status
if git status --short | grep -q "\.env"; then
    echo -e "${RED}✗ DANGER: .env appears in git status!${NC}"
    echo "   DO NOT COMMIT THIS FILE!"
else
    echo -e "${GREEN}✓ .env is safe - not tracked by git${NC}"
fi

# Check if keys are in any tracked files
echo "Checking for API keys in tracked files..."
if git grep -i "sk-ant-api03" > /dev/null 2>&1 || git grep -i "AIzaSy" > /dev/null 2>&1; then
    echo -e "${RED}✗ WARNING: API keys found in tracked files!${NC}"
    echo "   Please remove them immediately!"
else
    echo -e "${GREEN}✓ No API keys found in tracked files${NC}"
fi

echo ""
echo "===================================="
echo "🎉 Setup Complete!"
echo "===================================="
echo ""
echo "Next steps:"
echo "1. Review your .env file: nano .env"
echo "2. Start the server: npm start"
echo "3. Open browser: http://localhost:3000"
echo ""
echo "For detailed instructions, see: SAFE-DEVELOPMENT-GUIDE.md"
echo ""
echo "Remember: NEVER commit the .env file!"
echo ""
