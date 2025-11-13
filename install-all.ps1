# Complete Installation Script
# Run this AFTER Node.js is installed

Write-Host "🚀 Starting complete installation..." -ForegroundColor Cyan
Write-Host ""

# Check Node.js
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Node.js not found!" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Yellow
    Write-Host "Then restart this terminal and run this script again." -ForegroundColor Yellow
    exit 1
}

$nodeVersion = node --version
$npmVersion = npm --version
Write-Host "✅ Node.js: $nodeVersion" -ForegroundColor Green
Write-Host "✅ npm: $npmVersion" -ForegroundColor Green
Write-Host ""

# Navigate to project root
$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $projectRoot

# Install contract dependencies
Write-Host "📦 Installing contract dependencies..." -ForegroundColor Yellow
if (Test-Path "contracts\package.json") {
    Set-Location contracts
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Failed to install contract dependencies" -ForegroundColor Red
        Set-Location ..
        exit 1
    }
    Write-Host "✅ Contract dependencies installed!" -ForegroundColor Green
    Set-Location ..
} else {
    Write-Host "❌ contracts/package.json not found" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Install frontend dependencies
Write-Host "📦 Installing frontend dependencies..." -ForegroundColor Yellow
if (Test-Path "frontend\package.json") {
    Set-Location frontend
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Failed to install frontend dependencies" -ForegroundColor Red
        Set-Location ..
        exit 1
    }
    Write-Host "✅ Frontend dependencies installed!" -ForegroundColor Green
    Set-Location ..
} else {
    Write-Host "❌ frontend/package.json not found" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "🎉 All dependencies installed successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Create .env files (see SETUP.md)"
Write-Host "2. Compile: cd contracts && npm run compile"
Write-Host "3. Generate ABI: npm run generate-abi"
Write-Host "4. Deploy: npm run deploy:sepolia"

