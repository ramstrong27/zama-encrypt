# Install Dependencies Script for Windows
# Run this script: .\install.ps1

Write-Host "📦 Installing dependencies..." -ForegroundColor Cyan
Write-Host ""

# Check if npm is available
try {
    $npmVersion = npm --version
    Write-Host "✅ npm found: v$npmVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ npm not found. Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Install contract dependencies
Write-Host ""
Write-Host "📦 Installing contract dependencies..." -ForegroundColor Yellow
Set-Location contracts
if (Test-Path package.json) {
    npm install
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Contract dependencies installed!" -ForegroundColor Green
    } else {
        Write-Host "❌ Failed to install contract dependencies" -ForegroundColor Red
        Set-Location ..
        exit 1
    }
} else {
    Write-Host "❌ package.json not found in contracts directory" -ForegroundColor Red
    Set-Location ..
    exit 1
}
Set-Location ..

# Install frontend dependencies
Write-Host ""
Write-Host "📦 Installing frontend dependencies..." -ForegroundColor Yellow
Set-Location frontend
if (Test-Path package.json) {
    npm install
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Frontend dependencies installed!" -ForegroundColor Green
    } else {
        Write-Host "❌ Failed to install frontend dependencies" -ForegroundColor Red
        Set-Location ..
        exit 1
    }
} else {
    Write-Host "❌ package.json not found in frontend directory" -ForegroundColor Red
    Set-Location ..
    exit 1
}
Set-Location ..

Write-Host ""
Write-Host "🎉 All dependencies installed successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Create .env files (see SETUP.md)"
Write-Host "2. Compile contract: cd contracts && npm run compile"
Write-Host "3. Generate ABI: npm run generate-abi"
Write-Host "4. Deploy: npm run deploy:sepolia"

