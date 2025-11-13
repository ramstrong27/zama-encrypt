# 📦 Install Dependencies - Step by Step

## ⚠️ Note
npm is not available in this environment. Please run these commands in your local terminal.

---

## Quick Install (Copy & Paste)

### For Windows (PowerShell or CMD)

```powershell
# Navigate to project root
cd d:\projects\zamaprojects

# Install contract dependencies
cd contracts
npm install
cd ..

# Install frontend dependencies
cd frontend
npm install
cd ..

# Verify installation
Write-Host "✅ Dependencies installed!"
```

### For Linux/Mac (Bash)

```bash
# Navigate to project root
cd /path/to/zamaprojects

# Install contract dependencies
cd contracts
npm install
cd ..

# Install frontend dependencies
cd frontend
npm install
cd ..

# Verify installation
echo "✅ Dependencies installed!"
```

---

## Detailed Steps

### Step 1: Install Contract Dependencies

```bash
cd contracts
npm install
```

**Expected Output:**
```
added 245 packages, and audited 246 packages in 30s
```

**What gets installed:**
- Hardhat and plugins
- FHEVM packages (`@fhevm/solidity`, `@fhevm/hardhat-plugin`)
- Testing libraries
- TypeScript types

**Time:** 2-5 minutes

---

### Step 2: Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

**Expected Output:**
```
added 342 packages, and audited 343 packages in 45s
```

**What gets installed:**
- Next.js 14
- React 18
- Wagmi v2
- RainbowKit
- Zama Relayer SDK
- Tailwind CSS
- TypeScript

**Time:** 3-7 minutes

---

## Verify Installation

### Check Contract Dependencies

```bash
cd contracts
npm list --depth=0
```

**Should see:**
- `hardhat`
- `@fhevm/solidity`
- `@fhevm/hardhat-plugin`
- `@nomicfoundation/hardhat-toolbox`

### Check Frontend Dependencies

```bash
cd ../frontend
npm list --depth=0
```

**Should see:**
- `next`
- `react`
- `wagmi`
- `@rainbow-me/rainbowkit`
- `@zama-fhe/relayer-sdk`

---

## Troubleshooting

### Error: "npm is not recognized"
**Solution:** 
1. Install Node.js from https://nodejs.org/
2. Restart terminal
3. Verify: `node --version` and `npm --version`

### Error: "EACCES: permission denied"
**Solution:**
- Use `sudo npm install` (Linux/Mac)
- Or run as Administrator (Windows)

### Error: "Package not found"
**Solution:**
- Check internet connection
- Try: `npm cache clean --force`
- Then: `npm install` again

### Error: "Peer dependency warnings"
**Solution:**
- Usually safe to ignore
- If issues occur, try: `npm install --legacy-peer-deps`

---

## After Installation

Once dependencies are installed, you can:

1. **Compile contract:**
   ```bash
   cd contracts
   npm run compile
   ```

2. **Generate ABI:**
   ```bash
   npm run generate-abi
   ```

3. **Run tests:**
   ```bash
   npm run test
   ```

4. **Start frontend:**
   ```bash
   cd ../frontend
   npm run dev
   ```

---

## Expected File Structure After Install

```
zamaprojects/
├── contracts/
│   ├── node_modules/        ← Should appear
│   ├── package-lock.json   ← Should appear
│   └── ...
├── frontend/
│   ├── node_modules/       ← Should appear
│   ├── package-lock.json   ← Should appear
│   └── ...
```

---

## Next Steps

After installing dependencies:

1. ✅ Create `.env` files (see SETUP.md)
2. ✅ Compile contract (`npm run compile`)
3. ✅ Generate ABI (`npm run generate-abi`)
4. ✅ Deploy contract (`npm run deploy:sepolia`)
5. ✅ Test the application

---

**Run these commands in your terminal to install dependencies!** 🚀

