# Quick Start Guide

Get the Encrypted Secret Messages dApp running in 5 minutes!

## Prerequisites

- Node.js 18+
- A crypto wallet (MetaMask)

## Quick Setup

### 1. Install Everything

```bash
npm install
cd contracts && npm install && cd ..
cd frontend && npm install && cd ..
```

### 2. Deploy Contract

```bash
cd contracts

# Create .env file
echo "RPC_URL=https://devnet.zama.ai
PRIVATE_KEY=your_private_key_here
CHAIN_ID=8009" > .env

# Deploy (replace with your private key)
npm run deploy:devnet
```

**Copy the deployed contract address!**

### 3. Configure Frontend

```bash
cd ../frontend

# Create .env.local file
echo "NEXT_PUBLIC_RPC_URL=https://devnet.zama.ai
NEXT_PUBLIC_CHAIN_ID=8009
NEXT_PUBLIC_CONTRACT_ADDRESS=PASTE_CONTRACT_ADDRESS_HERE
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=demo" > .env.local
```

Replace `PASTE_CONTRACT_ADDRESS_HERE` with the address from step 2.

### 4. Run

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) and connect your wallet!

## What's Next?

- Send your first encrypted message
- Check out the [full setup guide](./SETUP.md)
- Read the [documentation](./README.md)

## Need Help?

See [SETUP.md](./SETUP.md) for detailed instructions and troubleshooting.

