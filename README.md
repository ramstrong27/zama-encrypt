# 🔐 Encrypted Secret Messages

A decentralized application (dApp) that enables users to send encrypted messages on-chain using Zama's Fully Homomorphic Encryption (FHE). Messages are stored encrypted on the blockchain, and only recipients can decrypt and read them.

## Features

- 🔒 **Fully Encrypted**: Messages are encrypted using FHE and only recipients can decrypt
- ⛓️ **On-Chain Storage**: All messages are stored on-chain with complete transparency
- 🎯 **Privacy First**: Message content is never visible to anyone except the recipient
- 💼 **Wallet Integration**: Seamless wallet connection with MetaMask, WalletConnect, and Coinbase Wallet
- 📱 **Responsive Design**: Beautiful, modern UI that works on all devices
- 🌙 **Dark Mode**: Built-in dark mode support

## Tech Stack

### Smart Contracts
- **Solidity** ^0.8.24 (required for FHEVM)
- **Hardhat** for development and testing
- **TypeScript** for type safety
- **@fhevm/solidity** for FHE types and operations
- **@fhevm/hardhat-plugin** for FHE testing

### Frontend
- **Next.js 14** with App Router
- **React 18** with TypeScript
- **Wagmi v2** for Ethereum interactions
- **RainbowKit** for wallet connection
- **Tailwind CSS** for styling
- **@zama-fhe/relayer-sdk** for FHE encryption/decryption

## Project Structure

```
encrypted-secret-messages/
├── contracts/              # Smart contracts
│   ├── contracts/         # Solidity contracts
│   ├── scripts/           # Deployment scripts
│   ├── test/              # Contract tests
│   └── exports/           # Deployment artifacts
├── frontend/              # Next.js frontend
│   ├── app/               # Next.js app directory
│   ├── lib/               # Utilities and helpers
│   └── contracts/         # Contract ABIs
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- A wallet (MetaMask recommended)
- Access to Zama devnet

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd encrypted-secret-messages
   ```

2. **Install dependencies**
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

3. **Configure environment variables**

   Create `contracts/.env`:
   ```env
   RPC_URL=https://devnet.zama.ai
   PRIVATE_KEY=your_private_key_here
   CHAIN_ID=8009
   ```

   Create `frontend/.env.local`:
   ```env
   NEXT_PUBLIC_RPC_URL=https://devnet.zama.ai
   NEXT_PUBLIC_CHAIN_ID=8009
   NEXT_PUBLIC_CONTRACT_ADDRESS=your_deployed_contract_address
   NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id
   
   # Relayer SDK Configuration (get from Zama devnet docs)
   NEXT_PUBLIC_ACL_CONTRACT=0x...
   NEXT_PUBLIC_KMS_CONTRACT=0x...
   NEXT_PUBLIC_INPUT_VERIFIER_CONTRACT=0x...
   NEXT_PUBLIC_DECRYPTION_CONTRACT=0x...
   NEXT_PUBLIC_INPUT_VERIFICATION_CONTRACT=0x...
   ```

### Development

1. **Compile contracts**
   ```bash
   cd contracts
   npm run compile
   ```

2. **Run tests**
   ```bash
   cd contracts
   npm run test
   ```

3. **Deploy contracts**
   ```bash
   cd contracts
   npm run deploy:devnet
   ```
   
   Copy the deployed contract address to `frontend/.env.local`

4. **Start frontend**
   ```bash
   cd frontend
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Connect Wallet**: Click the "Connect Wallet" button and select your preferred wallet
2. **Send Message**: 
   - Navigate to the "Send" page
   - Enter recipient address
   - Type your message
   - Click "Encrypt & Send Message"
3. **View Inbox**: 
   - Go to "Inbox" to see received messages
   - Click "Decrypt Message" to read encrypted messages
4. **View Sent**: Check "Sent Messages" to see messages you've sent

## Smart Contract Functions

### `sendMessage(address recipient, bytes encryptedMessage)`
Sends an encrypted message to a recipient.

### `getMessage(uint256 messageId)`
Retrieves an encrypted message (only recipient can call).

### `getMyMessages()`
Returns all message IDs for the current user (sent + received).

### `getSentMessages(address user)`
Returns message IDs sent by a user.

### `getReceivedMessages(address user)`
Returns message IDs received by a user.

### `markAsRead(uint256 messageId)`
Marks a message as read (only recipient can call).

### `getUserStats(address user)`
Returns user statistics (sent count, received count, unread count).

## Testing

### Contract Tests
```bash
cd contracts
npm run test
```

### Coverage
```bash
cd contracts
npm run coverage
```

## Deployment

### Deploy to Zama Devnet

1. Ensure your `.env` file is configured with the correct RPC URL and private key
2. Run the deployment script:
   ```bash
   cd contracts
   npm run deploy:devnet
   ```
3. Update `frontend/.env.local` with the deployed contract address
4. Build and deploy the frontend:
   ```bash
   cd frontend
   npm run build
   ```

## Security Considerations

- Messages are encrypted using FHE (Fully Homomorphic Encryption) before being sent on-chain
- Only recipients can decrypt messages (enforced via ACL)
- Access control is enforced at both smart contract and FHE levels
- FHE types (`euint32`, `ebytes32`) ensure data remains encrypted on-chain
- Always verify contract addresses before interacting
- Never share your private keys
- Relayer contract addresses must be verified from official Zama sources

## FHE Integration

This dApp uses Zama's FHEVM for fully homomorphic encryption:
- Smart contracts use FHE types (`euint32`, `ebytes32`) from `@fhevm/solidity`
- Frontend uses `@zama-fhe/relayer-sdk` for encryption/decryption
- Messages are encrypted client-side and stored encrypted on-chain
- Only recipients with proper ACL permissions can decrypt

See [FHE_INTEGRATION.md](./FHE_INTEGRATION.md) for detailed integration status.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT

## Resources

- [Zama Developer Program](https://www.zama.ai/program/devloper-program)
- [Zama FHEVM Documentation](https://docs.zama.ai/fhevm)
- [FHEVM SDK GitHub](https://github.com/zama-ai/fhevm)
- [Hardhat Documentation](https://hardhat.org/docs)
- [Wagmi Documentation](https://wagmi.sh)
- [RainbowKit Documentation](https://rainbowkit.com)

## Support

For issues and questions, please open an issue on GitHub.

---

Built with ❤️ using Zama FHEVM

