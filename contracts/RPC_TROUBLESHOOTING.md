# RPC Endpoint Troubleshooting

## Current Issue
The RPC endpoint in your `.env` file is timing out (error 522).

## Solution: Update RPC_URL in contracts/.env

Edit `contracts/.env` and change the `RPC_URL` to one of these reliable alternatives:

### Option 1: BlastAPI (Recommended - Free, No API Key)
```env
RPC_URL=https://eth-sepolia.public.blastapi.io
```

### Option 2: PublicNode (Free, No API Key)
```env
RPC_URL=https://ethereum-sepolia-rpc.publicnode.com
```

### Option 3: Alchemy (Free Tier Available)
1. Sign up at https://www.alchemy.com/
2. Create a Sepolia app
3. Copy your API key
4. Use:
```env
RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_ALCHEMY_API_KEY
```

### Option 4: Infura (Free Tier Available)
1. Sign up at https://www.infura.io/
2. Create a Sepolia project
3. Copy your API key
4. Use:
```env
RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_API_KEY
```

### Option 5: QuickNode (Free Tier Available)
1. Sign up at https://www.quicknode.com/
2. Create a Sepolia endpoint
3. Copy your endpoint URL
4. Use:
```env
RPC_URL=YOUR_QUICKNODE_ENDPOINT_URL
```

## After Updating

1. Save the `.env` file
2. Try deploying again:
```bash
cd contracts
npm run deploy:sepolia
```

## For Zama Devnet

If you want to deploy to Zama Devnet instead:
```env
RPC_URL=https://devnet.zama.ai
```

Then deploy with:
```bash
npm run deploy:devnet
```

