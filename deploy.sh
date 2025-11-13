#!/bin/bash

# Deployment Script for Encrypted Secret Messages
# This script automates the compilation and deployment process

set -e  # Exit on error

echo "🚀 Starting deployment process..."

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Step 1: Install dependencies
echo -e "${YELLOW}Step 1: Installing contract dependencies...${NC}"
cd contracts
if [ ! -d "node_modules" ]; then
    npm install
    echo -e "${GREEN}✅ Dependencies installed${NC}"
else
    echo -e "${GREEN}✅ Dependencies already installed${NC}"
fi

# Step 2: Compile contract
echo -e "${YELLOW}Step 2: Compiling smart contract...${NC}"
npm run compile
echo -e "${GREEN}✅ Contract compiled${NC}"

# Step 3: Generate ABI
echo -e "${YELLOW}Step 3: Generating ABI...${NC}"
npm run generate-abi
echo -e "${GREEN}✅ ABI generated${NC}"

# Step 4: Run tests (optional)
read -p "Run tests? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo -e "${YELLOW}Step 4: Running tests...${NC}"
    npm run test
    echo -e "${GREEN}✅ Tests passed${NC}"
fi

# Step 5: Deploy
echo -e "${YELLOW}Step 5: Deploying to Sepolia...${NC}"
echo -e "${RED}⚠️  Make sure you have:${NC}"
echo "   - .env file with RPC_URL and PRIVATE_KEY"
echo "   - Sepolia ETH in your account"
echo ""
read -p "Ready to deploy? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    npm run deploy:sepolia
    echo -e "${GREEN}✅ Contract deployed!${NC}"
    echo -e "${YELLOW}⚠️  Don't forget to update frontend/.env.local with the contract address!${NC}"
else
    echo -e "${YELLOW}Deployment skipped${NC}"
fi

echo -e "${GREEN}🎉 Deployment process complete!${NC}"

