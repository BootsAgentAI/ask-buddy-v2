#!/bin/bash

# Ask Buddy AI - Local Testing Helper
# This script helps you test the app locally

echo "🐕 Ask Buddy AI - Local Testing Helper"
echo "======================================"
echo ""

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Check if .env exists
if [ ! -f ".env" ]; then
    echo -e "${RED}✗ .env file not found!${NC}"
    echo ""
    echo "Please run setup first:"
    echo "  ./setup-safe.sh"
    echo ""
    exit 1
fi

echo -e "${GREEN}✓ .env file found${NC}"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}✗ Node.js not found!${NC}"
    echo "Please install Node.js 18+ first"
    exit 1
fi

echo -e "${GREEN}✓ Node.js found: $(node --version)${NC}"
echo ""

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}⚠️  Dependencies not installed${NC}"
    echo "Installing dependencies..."
    npm install
    echo ""
fi

echo -e "${GREEN}✓ Dependencies installed${NC}"
echo ""

# Security check
echo "Running security check..."
if git status --short | grep -q "\.env"; then
    echo -e "${RED}✗ WARNING: .env appears in git status!${NC}"
    echo "   DO NOT COMMIT!"
    echo ""
else
    echo -e "${GREEN}✓ .env is safe${NC}"
fi
echo ""

# Check API keys in .env
echo "Checking API keys..."

claude_key=$(grep "^CLAUDE_API_KEY=" .env | cut -d '=' -f 2)
google_key=$(grep "^GOOGLE_PLACES_API_KEY=" .env | cut -d '=' -f 2)

if [ -z "$claude_key" ] || [ "$claude_key" = "your_claude_key_here" ]; then
    echo -e "${RED}✗ Claude API key not configured${NC}"
    echo "   Edit .env and add your Claude API key"
    echo ""
else
    echo -e "${GREEN}✓ Claude API key configured${NC}"
fi

if [ -z "$google_key" ] || [ "$google_key" = "your_google_api_key_here" ]; then
    echo -e "${RED}✗ Google Places API key not configured${NC}"
    echo "   Edit .env and add your Google API key"
    echo ""
else
    echo -e "${GREEN}✓ Google Places API key configured${NC}"
fi

echo ""
echo "======================================"
echo "Starting Server"
echo "======================================"
echo ""
echo -e "${BLUE}Server will start on: http://localhost:3000${NC}"
echo ""
echo "To test:"
echo "1. Open browser to http://localhost:3000"
echo "2. Complete onboarding"
echo "3. Try searching: 'Find pizza'"
echo "4. Check that place cards appear"
echo ""
echo "To stop server: Press Ctrl+C"
echo ""
echo "======================================"
echo ""

# Check if port 3000 is already in use
if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
    echo -e "${YELLOW}⚠️  Port 3000 is already in use${NC}"
    echo ""
    read -p "Kill existing process? (y/n): " kill_process
    if [ "$kill_process" = "y" ]; then
        kill $(lsof -t -i:3000)
        echo "Process killed"
        sleep 2
    else
        echo "Please stop the existing server first"
        exit 1
    fi
fi

echo "Starting server in 3 seconds..."
sleep 3

# Start the server
npm start
