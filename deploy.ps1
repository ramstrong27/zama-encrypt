# Deployment Script for Encrypted Secret Messages (PowerShell)
# This script automates the compilation and deployment process

$ErrorActionPreference = "Stop"

Write-Host "🚀 Starting deployment process..." -ForegroundColor Cyan

# Step 1: Install dependencies
Write-Host "`nStep 1: Installing contract dependencies..." -ForegroundColor Yellow
Set-Location contracts

if (-not (Test-Path "node_modules")) {
    npm install
    Write-Host "✅ Dependencies installed" -ForegroundColor Green
} else {
    Write-Host "✅ Dependencies already installed" -ForegroundColor Green
}

# Step 2: Compile contract
Write-Host "`nStep 2: Compiling smart contract..." -ForegroundColor Yellow
npm run compile
Write-Host "✅ Contract compiled" -ForegroundColor Green

# Step 3: Generate ABI
Write-Host "`nStep 3: Generating ABI..." -ForegroundColor Yellow
npm run generate-abi
Write-Host "✅ ABI generated" -ForegroundColor Green

# Step 4: Run tests (optional)
$runTests = Read-Host "Run tests? (y/n)"
if ($runTests -eq "y" -or $runTests -eq "Y") {
    Write-Host "`nStep 4: Running tests..." -ForegroundColor Yellow
    npm run test
    Write-Host "✅ Tests passed" -ForegroundColor Green
}

# Step 5: Deploy
Write-Host "`nStep 5: Deploying to Sepolia..." -ForegroundColor Yellow
Write-Host "⚠️  Make sure you have:" -ForegroundColor Red
Write-Host "   - .env file with RPC_URL and PRIVATE_KEY"
Write-Host "   - Sepolia ETH in your account"
Write-Host ""

$deploy = Read-Host "Ready to deploy? (y/n)"
if ($deploy -eq "y" -or $deploy -eq "Y") {
    npm run deploy:sepolia
    Write-Host "✅ Contract deployed!" -ForegroundColor Green
    Write-Host "⚠️  Don't forget to update frontend/.env.local with the contract address!" -ForegroundColor Yellow
} else {
    Write-Host "Deployment skipped" -ForegroundColor Yellow
}

Write-Host "`n🎉 Deployment process complete!" -ForegroundColor Green

