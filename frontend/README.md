# Encrypted Messages Frontend

Next.js frontend for the Encrypted Secret Messages dApp.

## Features

- 🔗 Wallet connection (MetaMask, WalletConnect, Coinbase Wallet)
- 📨 Send encrypted messages
- 📥 View and decrypt received messages
- 📤 View sent messages
- 📊 User statistics and profile
- 🌙 Dark mode support
- 📱 Responsive design

## Pages

### `/` - Home
Landing page with project overview and quick navigation.

### `/send` - Send Message
Form to send encrypted messages to recipients.

### `/inbox` - Inbox
View and decrypt received messages.

### `/sent` - Sent Messages
View messages you've sent (encrypted view).

### `/profile` - Profile
View your wallet address and message statistics.

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   
   Copy the template and fill in values:
   ```bash
   cp env.template .env.local
   ```
   
   Edit `.env.local` and set:
   - `NEXT_PUBLIC_CONTRACT_ADDRESS` - Your deployed contract address
   - `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` - Get from https://cloud.walletconnect.com
   - `NEXT_PUBLIC_RPC_URL` - RPC endpoint (Sepolia or Zama Devnet)
   - `NEXT_PUBLIC_CHAIN_ID` - Chain ID (11155111 for Sepolia, 8009 for Zama Devnet)
   
   **See [FRONTEND_CONFIGURATION.md](./FRONTEND_CONFIGURATION.md) for detailed configuration guide.**

3. **Run development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000)

## Build

```bash
npm run build
npm start
```

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Wagmi v2** - Ethereum interactions
- **RainbowKit** - Wallet connection UI
- **Tailwind CSS** - Styling
- **fhevmjs** - FHE encryption/decryption
- **React Query** - Data fetching

## Project Structure

```
frontend/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Home page
│   ├── send/              # Send message page
│   ├── inbox/             # Inbox page
│   ├── sent/              # Sent messages page
│   ├── profile/           # Profile page
│   ├── layout.tsx         # Root layout
│   ├── providers.tsx      # Wallet providers
│   └── chains.ts          # Chain configuration
├── lib/                    # Utilities
│   ├── fhe.ts             # FHE encryption/decryption
│   ├── contract.ts        # Contract interaction
│   └── store.ts           # State management
└── contracts/             # Contract ABIs
```

## FHE Integration

The frontend uses `fhevmjs` for client-side encryption and decryption:

- Messages are encrypted before sending
- Recipients decrypt messages using their private keys
- Encryption keys are stored securely in localStorage

## License

MIT

