# ⚡ Quick Install Guide

## Prerequisites Check

First, check if you have Node.js installed:

```powershell
node --version
npm --version
```

If you see version numbers, you're good! If not, install Node.js from https://nodejs.org/

---

## One-Command Install

### Windows:
```powershell
.\install.ps1
```

### Linux/Mac:
```bash
chmod +x install.sh && ./install.sh
```

---

## Manual Install (If Scripts Don't Work)

```powershell
# Contracts
cd contracts
npm install
cd ..

# Frontend
cd frontend
npm install
cd ..
```

---

## Done! ✅

After installation completes, you'll see:
- `contracts/node_modules/` folder
- `frontend/node_modules/` folder

Then proceed to compilation and deployment!



