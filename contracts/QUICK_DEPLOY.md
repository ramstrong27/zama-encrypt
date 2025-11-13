# ⚡ Quick Deployment Guide

## Prerequisites

1. **Test Account with ETH**
   - Get Sepolia ETH from: https://sepoliafaucet.com/
   - Or use Zama Devnet (free)

2. **Environment Setup**
   ```bash
   cd contracts
   cp .env.template .env
   # Edit .env and add your PRIVATE_KEY and RPC_URL
   ```

## Deploy to Sepolia (Recommended)

### 1. Configure Environment
```bash
cd contracts
# Create .env file
cp .env.template .env
```

Edit `.env`:
```env
RPC_URL=https://eth-sepolia.public.blastapi.io
PRIVATE_KEY=your_private_key_here
```

### 2. Verify Setup
```bash
# Compile
npm run compile

# Run tests
npm run test

# Generate ABI
npm run generate-abi
```

### 3. Deploy
```bash
npx hardhat run scripts/deploy.ts --network sepolia
```

**Copy the contract address from the output!**

### 4. Update Frontend
```bash
cd ../frontend
# Edit .env.local
NEXT_PUBLIC_CONTRACT_ADDRESS=0x... # Paste address here
```

### 5. Start Frontend
```bash
npm run dev
```

## Deploy to Zama Devnet

### 1. Configure Environment
```bash
cd contracts
cp .env.template .env
```

Edit `.env`:
```env
RPC_URL=https://devnet.zama.ai
PRIVATE_KEY=your_private_key_here
```

### 2. Deploy
```bash
npx hardhat run scripts/deploy.ts --network zama-devnet
```

### 3. Update Frontend
Set in `frontend/.env.local`:
```env
NEXT_PUBLIC_RPC_URL=https://devnet.zama.ai
NEXT_PUBLIC_CHAIN_ID=8009
NEXT_PUBLIC_CONTRACT_ADDRESS=0x... # Your deployed address
```

## Quick Test

1. Open http://localhost:3000
2. Connect wallet
3. Send a test message
4. Switch to recipient account
5. Decrypt the message

**Done! 🎉**

## Troubleshooting

**"insufficient funds"**
- Get testnet ETH from faucet

**"nonce too low"**
- Wait a few seconds and retry

**"Contract not initialized"**
- Check contract address in frontend .env.local
- Restart frontend dev server

For detailed guide, see [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

