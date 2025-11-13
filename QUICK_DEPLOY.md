# ⚡ Quick Deployment Commands

## For Windows (PowerShell)

```powershell
# 1. Install dependencies
cd contracts
npm install

# 2. Compile
npm run compile

# 3. Generate ABI
npm run generate-abi

# 4. Deploy (make sure .env is configured)
npm run deploy:sepolia
```

Or use the automated script:
```powershell
.\deploy.ps1
```

## For Linux/Mac (Bash)

```bash
# 1. Install dependencies
cd contracts
npm install

# 2. Compile
npm run compile

# 3. Generate ABI
npm run generate-abi

# 4. Deploy (make sure .env is configured)
npm run deploy:sepolia
```

Or use the automated script:
```bash
chmod +x deploy.sh
./deploy.sh
```

---

## Before Deploying

1. **Create `contracts/.env`:**
   ```env
   RPC_URL=https://eth-sepolia.public.blastapi.io
   PRIVATE_KEY=your_private_key_here
   CHAIN_ID=11155111
   ```

2. **Get Sepolia ETH:**
   - Visit: https://sepoliafaucet.com/
   - Request test ETH for your address

3. **After deployment:**
   - Copy contract address from output
   - Add to `frontend/.env.local`:
     ```env
     NEXT_PUBLIC_CONTRACT_ADDRESS=0x...
     ```

---

## Quick Test

```bash
# Start frontend
cd frontend
npm install
npm run dev
```

Open http://localhost:3000 and test!

