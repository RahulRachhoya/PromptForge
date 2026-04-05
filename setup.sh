#!/bin/bash

# PromptForge AI - Automated Setup Script
# This script sets up both backend and frontend for development

set -e  # Exit on error

echo "======================================="
echo "  PromptForge AI - Setup Script"
echo "======================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check prerequisites
echo "Checking prerequisites..."

# Check Node.js
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed${NC}"
    echo "Please install Node.js 18+ from https://nodejs.org/"
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo -e "${RED}❌ Node.js version must be 18 or higher${NC}"
    echo "Current version: $(node -v)"
    exit 1
fi

echo -e "${GREEN}✓ Node.js $(node -v)${NC}"

# Check PostgreSQL
if ! command -v psql &> /dev/null; then
    echo -e "${YELLOW}⚠ PostgreSQL is not found in PATH${NC}"
    echo "Please ensure PostgreSQL 14+ is installed"
    echo "Download from: https://www.postgresql.org/download/"
    read -p "Continue anyway? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
else
    echo -e "${GREEN}✓ PostgreSQL found${NC}"
fi

echo ""
echo "======================================="
echo "  Backend Setup"
echo "======================================="
echo ""

cd backend

# Install dependencies
echo "Installing backend dependencies..."
npm install

# Check for .env file
if [ ! -f .env ]; then
    echo ""
    echo -e "${YELLOW}Creating .env file from template...${NC}"
    cp .env.example .env
    echo -e "${GREEN}✓ .env file created${NC}"
    echo ""
    echo -e "${YELLOW}⚠ IMPORTANT: You need to configure your .env file!${NC}"
    echo ""
    echo "Please edit backend/.env and set:"
    echo "  1. ANTHROPIC_API_KEY=your_api_key"
    echo "  2. DATABASE_URL=your_database_connection_string"
    echo ""
    read -p "Press Enter after you've configured the .env file..."
else
    echo -e "${GREEN}✓ .env file exists${NC}"
fi

# Check if ANTHROPIC_API_KEY is set
if grep -q "ANTHROPIC_API_KEY=your_anthropic_api_key_here" .env; then
    echo -e "${RED}❌ ANTHROPIC_API_KEY is not configured in .env${NC}"
    echo "Please add your Claude API key to backend/.env"
    exit 1
fi

# Generate Prisma client
echo ""
echo "Generating Prisma client..."
npm run prisma:generate

echo -e "${GREEN}✓ Backend setup complete${NC}"

echo ""
echo "======================================="
echo "  Frontend Setup"
echo "======================================="
echo ""

cd ../frontend

# Install dependencies
echo "Installing frontend dependencies..."
npm install

# Check for .env file
if [ ! -f .env ]; then
    echo ""
    echo "Creating frontend .env file..."
    cp .env.example .env
    echo -e "${GREEN}✓ .env file created${NC}"
else
    echo -e "${GREEN}✓ .env file exists${NC}"
fi

echo -e "${GREEN}✓ Frontend setup complete${NC}"

cd ..

echo ""
echo "======================================="
echo "  Database Setup"
echo "======================================="
echo ""

echo "Would you like to run database migrations now?"
read -p "(Requires PostgreSQL database to be created) (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    cd backend
    echo "Running database migrations..."
    npm run prisma:migrate || {
        echo -e "${RED}❌ Migration failed${NC}"
        echo "Please ensure:"
        echo "  1. PostgreSQL is running"
        echo "  2. Database exists"
        echo "  3. DATABASE_URL in .env is correct"
        echo ""
        echo "You can run migrations later with: cd backend && npm run prisma:migrate"
    }
    cd ..
else
    echo ""
    echo "Skipping database migrations."
    echo "Run later with: cd backend && npm run prisma:migrate"
fi

echo ""
echo "======================================="
echo "  Setup Complete! 🎉"
echo "======================================="
echo ""
echo "To start the development servers:"
echo ""
echo "  Terminal 1 (Backend):"
echo "    cd backend"
echo "    npm run start:dev"
echo ""
echo "  Terminal 2 (Frontend):"
echo "    cd frontend"
echo "    npm run dev"
echo ""
echo "Then open: http://localhost:3000"
echo ""
echo "======================================="
echo ""
