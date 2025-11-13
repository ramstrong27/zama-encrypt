# 🚀 Deployment Guide - Step by Step

## Prerequisites

1. Node.js 18+ installed
2. npm or yarn installed
3. Private key for deployment (with Sepolia ETH for gas)
4. Relayer contract addresses (for frontend)

---

## Step 1: Install Dependencies

```bash
# Install contract dependencies
cd contracts
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

---

## Step 2: Configure Environment

### Contracts Configuration

Create `contracts/.env`:

```env
RPC_URL=https://eth-sepolia.public.blastapi.io
PRIVATE_KEY=your_private_key_here
CHAIN_ID=11155111
```

**⚠️ Important:** 
- Never commit `.env` file
- Use a test account with Sepolia ETH
- Get Sepolia ETH from: https://sepoliafaucet.com/

### Frontend Configuration

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_RPC_URL=https://eth-sepolia.public.blastapi.io
NEXT_PUBLIC_CHAIN_ID=11155111
NEXT_PUBLIC_CONTRACT_ADDRESS=  # Will be filled after deployment
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id

# Relayer SDK Configuration (Sepolia addresses)
NEXT_PUBLIC_ACL_CONTRACT=0x687820221192C5B662b25367F70076A37bc79b6c
NEXT_PUBLIC_KMS_CONTRACT=0x1364cBBf2cDF5032C47d8226a6f6FBD2AFCDacAC
NEXT_PUBLIC_INPUT_VERIFIER_CONTRACT=0xbc91f3daD1A5F19F8390c400196e58073B6a0BC4
NEXT_PUBLIC_DECRYPTION_CONTRACT=0xb6E160B1ff80D67Bfe90A85eE06Ce0A2613607D1
NEXT_PUBLIC_INPUT_VERIFICATION_CONTRACT=0x7048C39f048125eDa9d678AEbaDfB22F7900a29F
```

**Note:** Verify Relayer addresses from Zama documentation for Sepolia.

---

## Step 3: Compile Contract

```bash
cd contracts
npm run compile
```

**Expected Output:**
```
Compiled 1 Solidity file successfully
```

If compilation fails:
- Check Solidity version (should be 0.8.24)
- Verify FHEVM packages are installed
- Check for syntax errors

---

## Step 4: Generate ABI

```bash
cd contracts
npm run generate-abi
```

**Expected Output:**
```
✅ ABI saved to ../frontend/contracts/EncryptedMessages.json
```

This updates the frontend with the correct contract interface.

---

## Step 5: Run Tests (Optional but Recommended)

```bash
cd contracts
npm run test
```

Verify all tests pass before deployment.

---

## Step 6: Deploy to Sepolia

### Update Hardhat Config

Ensure `contracts/hardhat.config.ts` has Sepolia network:

```typescript
networks: {
  sepolia: {
    url: process.env.RPC_URL || "https://eth-sepolia.public.blastapi.io",
    chainId: 11155111,
    accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
  },
}
```

### Deploy

```bash
cd contracts
npx hardhat run scripts/deploy.ts --network sepolia
```

**Expected Output:**
```
Deploying EncryptedMessages contract...
Network: sepolia
EncryptedMessages deployed to: 0x...
Deployment info saved to exports/
```

**⚠️ Important:** Copy the deployed contract address!

---

## Step 7: Update Frontend with Contract Address

Edit `frontend/.env.local`:

```env
NEXT_PUBLIC_CONTRACT_ADDRESS=0x...  # Paste deployed address here
```

---

## Step 8: Start Frontend

```bash
cd frontend
npm run dev
```

Open http://localhost:3000 in your browser.

---

## Step 9: Test the Application

1. **Connect Wallet**
   - Click "Connect Wallet"
   - Select MetaMask or other wallet
   - Switch to Sepolia network if needed
   - Approve connection

2. **Send Message**
   - Go to "Send" page
   - Enter recipient address
   - Type message
   - Click "Encrypt & Send Message"
   - Approve transaction in wallet
   - Wait for confirmation

3. **Receive & Decrypt**
   - Switch to recipient wallet
   - Go to "Inbox" page
   - Click "Decrypt Message"
   - Verify message appears correctly

4. **Verify Access Control**
   - Try to decrypt with non-recipient wallet
   - Should fail or show error

---

## Troubleshooting

### Compilation Errors

**Error: "Cannot find module '@fhevm/solidity'"**
```bash
cd contracts
npm install @fhevm/solidity@^0.9.0 @fhevm/hardhat-plugin@^0.9.0
```

**Error: "Solidity version mismatch"**
- Ensure Solidity version is 0.8.24 in `hardhat.config.ts`

### Deployment Errors

**Error: "insufficient funds"**
- Get Sepolia ETH from faucet
- Check account has enough ETH for gas

**Error: "nonce too low"**
- Wait a few seconds and retry
- Or manually set nonce in Hardhat config

### Frontend Errors

**Error: "Contract not initialized"**
- Check `NEXT_PUBLIC_CONTRACT_ADDRESS` is set
- Verify address is correct
- Ensure contract is deployed on Sepolia

**Error: "Failed to initialize Relayer"**
- Check all Relayer addresses are set in `.env.local`
- Verify addresses are correct for Sepolia
- Check network connection

**Error: "Failed to encrypt message"**
- Check Relayer SDK is properly configured
- Verify contract address is correct
- Check browser console for detailed errors

---

## Verification Checklist

- [ ] Dependencies installed
- [ ] Environment variables configured
- [ ] Contract compiled successfully
- [ ] ABI generated
- [ ] Tests pass (optional)
- [ ] Contract deployed to Sepolia
- [ ] Contract address added to frontend
- [ ] Frontend starts without errors
- [ ] Wallet connects successfully
- [ ] Can send encrypted message
- [ ] Recipient can decrypt message
- [ ] Access control works (non-recipients can't decrypt)

---

## Next Steps After Deployment

1. **Test thoroughly** on Sepolia
2. **Fix any bugs** found during testing
3. **Optimize gas costs** if needed
4. **Add analytics** (optional)
5. **Prepare for mainnet** (when ready)

---

## Support

If you encounter issues:
1. Check error messages in console
2. Review `WHY_FHE_BROKEN.md` for common issues
3. Check Zama documentation
4. Review contract deployment logs

---

**Good luck with deployment! 🚀**

