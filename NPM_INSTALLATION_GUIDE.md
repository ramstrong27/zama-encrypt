# 📦 Node.js & npm Installation Guide

## ⚠️ Current Status

**npm and Node.js are NOT installed on this system.**

I cannot install dependencies without Node.js/npm. Here's how to install them:

---

## 🚀 Quick Installation Options

### Option 1: Official Installer (Recommended)

1. **Download Node.js:**
   - Visit: https://nodejs.org/
   - Download LTS version (recommended)
   - File: `node-vXX.X.X-x64.msi` (Windows)

2. **Install:**
   - Run the installer
   - Accept defaults
   - ✅ Check "Add to PATH" option
   - Complete installation

3. **Verify:**
   ```powershell
   node --version
   npm --version
   ```

4. **Install Dependencies:**
   ```powershell
   cd d:\projects\zamaprojects
   .\install.ps1
   ```

---

### Option 2: Using Winget (Windows Package Manager)

If you have Windows 11 or Windows 10 with winget:

```powershell
winget install OpenJS.NodeJS.LTS
```

Then restart terminal and run:
```powershell
cd d:\projects\zamaprojects
.\install.ps1
```

---

### Option 3: Using Chocolatey

If you have Chocolatey installed:

```powershell
choco install nodejs-lts
```

Then restart terminal and run:
```powershell
cd d:\projects\zamaprojects
.\install.ps1
```

---

## ✅ After Installing Node.js

Once Node.js is installed, run:

```powershell
# Navigate to project
cd d:\projects\zamaprojects

# Run installation script
.\install.ps1
```

Or manually:
```powershell
cd contracts
npm install
cd ..\frontend
npm install
```

---

## 🔍 Verify Installation

After installing Node.js, verify with:

```powershell
node --version    # Should show v20.x.x or similar
npm --version    # Should show 10.x.x or similar
```

---

## ⏱️ Time Required

- **Node.js installation:** 5-10 minutes
- **Dependencies installation:** 5-10 minutes
- **Total:** ~15-20 minutes

---

## 📋 What Happens After Installation

Once dependencies are installed, you'll have:
- ✅ `contracts/node_modules/` - Contract dependencies
- ✅ `frontend/node_modules/` - Frontend dependencies
- ✅ Ready to compile and test!

---

## 🆘 Troubleshooting

### "npm is not recognized"
- Restart terminal after installing Node.js
- Verify Node.js is in PATH: `$env:PATH -split ';' | Select-String node`

### "Permission denied"
- Run terminal as Administrator
- Or use: `npm install --legacy-peer-deps`

### "Network errors"
- Check internet connection
- Try: `npm cache clean --force`
- Then retry installation

---

**Install Node.js first, then I can help with the rest!** 🚀
