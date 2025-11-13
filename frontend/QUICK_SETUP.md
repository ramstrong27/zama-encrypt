# Quick Frontend Setup

## Step 1: Create Environment File

```bash
cd frontend
cp env.template .env.local
```

## Step 2: Configure Required Values

Edit `.env.local` and set these **required** values:

### Minimum Required Configuration

```env
# Network (choose one)
NEXT_PUBLIC_RPC_URL=https://eth-sepolia.public.blastapi.io
NEXT_PUBLIC_CHAIN_ID=11155111

# Contract (get after deployment)
NEXT_PUBLIC_CONTRACT_ADDRESS=0x...

# WalletConnect (get from https://cloud.walletconnect.com)
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id
```

## Step 3: Get WalletConnect Project ID

1. Go to https://cloud.walletconnect.com
2. Sign up or log in
3. Create a new project
4. Copy the Project ID
5. Paste into `.env.local`

**Note:** You can use `demo` for testing, but get your own ID for production.

## Step 4: Deploy Contract & Update Address

1. Deploy your contract (see `../contracts/README.md`)
2. Copy the deployed contract address
3. Update `NEXT_PUBLIC_CONTRACT_ADDRESS` in `.env.local`

## Step 5: Run Frontend

```bash
npm install  # If not already done
npm run dev
```

Open http://localhost:3000

## Configuration Checklist

- [ ] Created `.env.local` from `env.template`
- [ ] Set `NEXT_PUBLIC_RPC_URL` (Sepolia or Zama Devnet)
- [ ] Set `NEXT_PUBLIC_CHAIN_ID` (11155111 or 8009)
- [ ] Set `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`
- [ ] Set `NEXT_PUBLIC_CONTRACT_ADDRESS` (after deployment)
- [ ] Installed dependencies (`npm install`)
- [ ] Started dev server (`npm run dev`)

## Troubleshooting

**"Contract address not configured"**
- Make sure `NEXT_PUBLIC_CONTRACT_ADDRESS` is set
- Restart dev server after changing `.env.local`

**Wallet connection fails**
- Check `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` is set
- Try using `demo` as a temporary value

**Network errors**
- Verify RPC URL is correct
- Check chain ID matches your network

For detailed configuration, see [FRONTEND_CONFIGURATION.md](./FRONTEND_CONFIGURATION.md)

