# Frontend Configuration Guide

This guide will help you configure the frontend for the Encrypted Secret Messages dApp.

## Quick Setup

1. **Copy the example environment file:**
   ```bash
   cd frontend
   cp .env.example .env.local
   ```

2. **Fill in the required values in `.env.local`**

3. **Install dependencies (if not already done):**
   ```bash
   npm install
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

## Required Configuration

### 1. Contract Address

**Required:** `NEXT_PUBLIC_CONTRACT_ADDRESS`

This is the address of your deployed `EncryptedMessages` contract.

**How to get it:**
- After deploying your contract, you'll receive the contract address
- Copy the address and paste it into `.env.local`
- Example: `NEXT_PUBLIC_CONTRACT_ADDRESS=0x1234567890123456789012345678901234567890`

### 2. WalletConnect Project ID

**Required:** `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`

This is needed for wallet connections (MetaMask, WalletConnect, etc.).

**How to get it:**
1. Go to [WalletConnect Cloud](https://cloud.walletconnect.com)
2. Sign up or log in
3. Create a new project
4. Copy the Project ID
5. Paste it into `.env.local`
   - Example: `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=abc123def456...`

**Note:** You can use "demo" for testing, but it's recommended to get your own Project ID for production.

### 3. Network Configuration

**Required:** `NEXT_PUBLIC_RPC_URL` and `NEXT_PUBLIC_CHAIN_ID`

Choose your network:

#### Option A: Sepolia Testnet (Recommended)
```env
NEXT_PUBLIC_RPC_URL=https://eth-sepolia.public.blastapi.io
NEXT_PUBLIC_CHAIN_ID=11155111
```

#### Option B: Zama Devnet
```env
NEXT_PUBLIC_RPC_URL=https://devnet.zama.ai
NEXT_PUBLIC_CHAIN_ID=8009
```

**Alternative RPC URLs:**
- Sepolia: 
  - `https://eth-sepolia.public.blastapi.io` (Public, free)
  - `https://sepolia.infura.io/v3/YOUR_INFURA_KEY` (Requires Infura account)
  - `https://eth-sepolia.g.alchemy.com/v2/YOUR_ALCHEMY_KEY` (Requires Alchemy account)

## Optional Configuration

### FHE Relayer Contract Addresses

**Optional:** Only needed if `SepoliaConfig` from `@zama-fhe/relayer-sdk` doesn't work.

The frontend will automatically try to use `SepoliaConfig` first. If that fails, it will use these custom addresses:

```env
NEXT_PUBLIC_ACL_CONTRACT=0x...
NEXT_PUBLIC_KMS_CONTRACT=0x...
NEXT_PUBLIC_INPUT_VERIFIER_CONTRACT=0x...
NEXT_PUBLIC_DECRYPTION_CONTRACT=0x...
NEXT_PUBLIC_INPUT_VERIFICATION_CONTRACT=0x...
```

**How to get these:**
- Check Zama documentation: https://docs.zama.org/protocol
- These addresses are typically provided by Zama for their testnet/mainnet
- For Sepolia, `SepoliaConfig` should work automatically

## Configuration Checklist

Before running the frontend, make sure you have:

- [ ] Created `.env.local` file
- [ ] Set `NEXT_PUBLIC_CONTRACT_ADDRESS` (after contract deployment)
- [ ] Set `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`
- [ ] Set `NEXT_PUBLIC_RPC_URL`
- [ ] Set `NEXT_PUBLIC_CHAIN_ID`
- [ ] (Optional) Set relayer contract addresses if needed

## Testing the Configuration

1. **Start the development server:**
   ```bash
   npm run dev
   ```

2. **Open your browser:**
   - Navigate to `http://localhost:3000`

3. **Check the browser console:**
   - Look for any configuration errors
   - If you see "Contract address not configured", check your `.env.local`

4. **Test wallet connection:**
   - Click "Connect Wallet"
   - Select a wallet (MetaMask, WalletConnect, etc.)
   - Verify connection works

## Troubleshooting

### "Contract address not configured"
- Make sure `NEXT_PUBLIC_CONTRACT_ADDRESS` is set in `.env.local`
- Verify the address starts with `0x` and is 42 characters long
- Restart the development server after changing `.env.local`

### "Missing Relayer contract addresses"
- The frontend is trying to use custom relayer config
- Try setting the relayer addresses (see Optional Configuration above)
- Or check if `SepoliaConfig` is available in `@zama-fhe/relayer-sdk`

### Wallet connection fails
- Verify `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` is set
- Check that your wallet is installed and unlocked
- Try a different wallet provider

### Network errors
- Verify `NEXT_PUBLIC_RPC_URL` is correct
- Check that `NEXT_PUBLIC_CHAIN_ID` matches your network
- Try an alternative RPC URL

## Production Deployment

For production:

1. **Use environment variables in your hosting platform:**
   - Vercel: Add variables in Project Settings → Environment Variables
   - Netlify: Add variables in Site Settings → Environment Variables
   - Other platforms: Follow their documentation

2. **Never commit `.env.local` to git:**
   - It's already in `.gitignore`
   - Use `.env.example` as a template

3. **Use production RPC URLs:**
   - Consider using paid RPC services (Infura, Alchemy) for better reliability
   - Set up rate limiting and monitoring

## Next Steps

After configuration:
1. Deploy your contract (see `../contracts/README.md`)
2. Update `NEXT_PUBLIC_CONTRACT_ADDRESS` with the deployed address
3. Test sending and receiving encrypted messages
4. Deploy frontend to production

## Additional Resources

- [Zama Protocol Documentation](https://docs.zama.org/protocol)
- [WalletConnect Documentation](https://docs.walletconnect.com)
- [Wagmi Documentation](https://wagmi.sh)
- [Next.js Environment Variables](https://nextjs.org/docs/basic-features/environment-variables)

