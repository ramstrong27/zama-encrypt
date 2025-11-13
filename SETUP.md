# Setup Guide

This guide will walk you through setting up the Encrypted Secret Messages dApp.

## Prerequisites

- Node.js 18 or higher
- npm or yarn package manager
- A crypto wallet (MetaMask recommended)
- Git

## Step-by-Step Setup

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install contract dependencies
cd contracts
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Configure Smart Contracts

1. Navigate to the `contracts` directory:
   ```bash
   cd contracts
   ```

2. Create a `.env` file:
   ```bash
   cp .env.example .env
   ```

3. Edit `.env` and add your configuration:
   ```env
   RPC_URL=https://devnet.zama.ai
   PRIVATE_KEY=your_private_key_here
   CHAIN_ID=8009
   ```

   **Important:** Never commit your private key to version control!

### 3. Compile and Test Contracts

```bash
# Compile contracts
npm run compile

# Run tests
npm run test
```

### 4. Deploy Contracts

```bash
# Deploy to Zama devnet
npm run deploy:devnet
```

After deployment, you'll see the contract address. **Save this address** - you'll need it for the frontend.

### 5. Configure Frontend

1. Navigate to the `frontend` directory:
   ```bash
   cd ../frontend
   ```

2. Create a `.env.local` file:
   ```env
   NEXT_PUBLIC_RPC_URL=https://devnet.zama.ai
   NEXT_PUBLIC_CHAIN_ID=8009
   NEXT_PUBLIC_CONTRACT_ADDRESS=your_deployed_contract_address_here
   NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id
   ```

   Replace `your_deployed_contract_address_here` with the address from step 4.

   For WalletConnect Project ID:
   - Go to [WalletConnect Cloud](https://cloud.walletconnect.com/)
   - Create a new project
   - Copy the Project ID

### 6. Start Development Server

```bash
# Start the frontend
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Testing the Application

1. **Connect Wallet**
   - Click "Connect Wallet"
   - Select your wallet (MetaMask, WalletConnect, etc.)
   - Approve the connection

2. **Send a Message**
   - Navigate to "Send" page
   - Enter a recipient address (use a different wallet for testing)
   - Type your message
   - Click "Encrypt & Send Message"
   - Approve the transaction in your wallet

3. **View Messages**
   - Go to "Inbox" to see received messages
   - Click "Decrypt Message" to read encrypted messages
   - Check "Sent Messages" to see messages you've sent

## Troubleshooting

### Contract Deployment Fails

- Check your RPC URL is correct
- Ensure you have testnet ETH for gas fees
- Verify your private key is correct

### Frontend Can't Connect to Contract

- Verify the contract address in `.env.local` is correct
- Check the RPC URL is accessible
- Ensure you're on the correct network (Zama Devnet)

### Wallet Connection Issues

- Make sure your wallet is unlocked
- Check that you're connected to the correct network
- Try disconnecting and reconnecting your wallet

### FHE Encryption/Decryption Issues

- Ensure the FHEVM instance is properly initialized
- Check browser console for errors
- Verify the network supports FHE operations

## Next Steps

- Read the [main README](./README.md) for more details
- Check [contract documentation](./contracts/README.md) for smart contract details
- Review [frontend documentation](./frontend/README.md) for frontend specifics

## Getting Help

If you encounter issues:

1. Check the error messages in the browser console
2. Review the contract deployment logs
3. Verify all environment variables are set correctly
4. Open an issue on GitHub with details about your problem

## Security Notes

- Never share your private keys
- Always verify contract addresses before interacting
- Use testnet for development and testing
- Review smart contract code before deploying to mainnet

