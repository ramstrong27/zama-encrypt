# 🚀 Deploy Now - Quick Setup

## ⚠️ Before Deploying

You need to configure your `.env` file with:

1. **PRIVATE_KEY** - Your test account private key
2. **RPC_URL** - Network RPC endpoint (default: https://rpc.sepolia.org)

## Quick Setup

### Option 1: Deploy to Sepolia (Recommended)

1. **Edit `contracts/.env`:**
   ```env
   RPC_URL=https://rpc.sepolia.org
   PRIVATE_KEY=your_private_key_here
   ```

2. **Get Sepolia ETH:**
   - Visit: https://sepoliafaucet.com/
   - Request testnet ETH for your account

3. **Deploy:**
   ```bash
   cd contracts
   npm run deploy:sepolia
   ```

### Option 2: Deploy to Zama Devnet (Easier, no ETH needed)

1. **Edit `contracts/.env`:**
   ```env
   RPC_URL=https://devnet.zama.ai
   PRIVATE_KEY=your_private_key_here
   ```

2. **Deploy:**
   ```bash
   cd contracts
   npm run deploy:devnet
   ```

## After Deployment

1. **Copy the contract address** from the deployment output
2. **Update `frontend/.env.local`:**
   ```env
   NEXT_PUBLIC_CONTRACT_ADDRESS=0x... # Your deployed address
   ```
3. **Start frontend:**
   ```bash
   cd frontend
   npm run dev
   ```

## Alternative RPC URLs

If the default RPC doesn't work, try:

**Sepolia:**
- `https://rpc.sepolia.org` (Public, free)
- `https://sepolia.infura.io/v3/YOUR_INFURA_KEY` (Requires Infura account)
- `https://eth-sepolia.g.alchemy.com/v2/YOUR_ALCHEMY_KEY` (Requires Alchemy account)

**Zama Devnet:**
- `https://devnet.zama.ai` (Official Zama endpoint)

---

**Once you've added your PRIVATE_KEY to `.env`, run the deploy command!**

