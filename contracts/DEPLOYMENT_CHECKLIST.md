# 🚀 Deployment Checklist

Use this checklist to ensure everything is ready before deployment.

## Pre-Deployment Checklist

### 1. Environment Setup
- [ ] Node.js 18+ installed
- [ ] npm dependencies installed (`npm install`)
- [ ] Contract compiles successfully (`npm run compile`)
- [ ] All tests pass (`npm run test`)
- [ ] ABI generated (`npm run generate-abi`)

### 2. Network Configuration
- [ ] Created `contracts/.env` from `.env.template`
- [ ] Set `RPC_URL` (Sepolia or Zama Devnet)
- [ ] Set `PRIVATE_KEY` (deployment account)
- [ ] Verified account has testnet ETH for gas
- [ ] Tested RPC connection

### 3. Account Preparation
- [ ] Have a test account with private key
- [ ] Account has testnet ETH (Sepolia or Zama Devnet)
- [ ] Private key is secure (not committed to git)
- [ ] Account balance checked (need ~0.01 ETH minimum)

### 4. Contract Verification
- [ ] Contract code reviewed
- [ ] All tests passing (25/25)
- [ ] No compilation errors
- [ ] ABI matches contract interface

### 5. Frontend Preparation
- [ ] Frontend dependencies installed
- [ ] Created `frontend/.env.local` from `env.template`
- [ ] Set `NEXT_PUBLIC_RPC_URL`
- [ ] Set `NEXT_PUBLIC_CHAIN_ID`
- [ ] Set `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`
- [ ] Ready to update contract address after deployment

## Deployment Steps

### Step 1: Deploy Contract
```bash
cd contracts
npx hardhat run scripts/deploy.ts --network sepolia
```

- [ ] Deployment command executed
- [ ] Contract address received
- [ ] Deployment confirmed on network
- [ ] Contract address saved

### Step 2: Update Frontend
- [ ] Copy contract address from deployment
- [ ] Update `frontend/.env.local` with `NEXT_PUBLIC_CONTRACT_ADDRESS`
- [ ] Verify address format (0x... 42 characters)

### Step 3: Start Frontend
```bash
cd frontend
npm run dev
```

- [ ] Frontend starts without errors
- [ ] No console errors about missing config
- [ ] Can access http://localhost:3000

## Post-Deployment Testing

### 4. Wallet Connection
- [ ] Connect wallet (MetaMask, etc.)
- [ ] Switch to correct network (Sepolia/Zama Devnet)
- [ ] Wallet address displays correctly
- [ ] No connection errors

### 5. Send Message Test
- [ ] Navigate to Send page
- [ ] Enter recipient address
- [ ] Enter test message
- [ ] Click "Encrypt & Send"
- [ ] Transaction approved in wallet
- [ ] Transaction confirmed on network
- [ ] Success message displayed

### 6. Receive & Decrypt Test
- [ ] Switch to recipient wallet/account
- [ ] Navigate to Inbox page
- [ ] Message appears in inbox
- [ ] Click "Decrypt Message"
- [ ] Message decrypts successfully
- [ ] Original message content matches

### 7. Access Control Test
- [ ] Try to decrypt with non-recipient account
- [ ] Access denied (expected behavior)
- [ ] Error message displayed appropriately

### 8. Additional Tests
- [ ] View sent messages
- [ ] Check user statistics
- [ ] Mark message as read
- [ ] Verify read status updates

## Troubleshooting

If deployment fails:
- [ ] Check RPC URL is correct
- [ ] Verify account has enough ETH
- [ ] Check network is accessible
- [ ] Review error messages
- [ ] Check Hardhat network configuration

If frontend doesn't work:
- [ ] Verify contract address is correct
- [ ] Check network matches (Sepolia/Zama Devnet)
- [ ] Verify WalletConnect Project ID
- [ ] Check browser console for errors
- [ ] Verify RPC URL in frontend config

## Success Criteria

✅ Contract deployed successfully
✅ Contract address saved
✅ Frontend configured with contract address
✅ Wallet connects successfully
✅ Can send encrypted message
✅ Recipient can decrypt message
✅ Access control works correctly
✅ All features functional

---

**Once all items are checked, your dApp is fully deployed and functional! 🎉**

