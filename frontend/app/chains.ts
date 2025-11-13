import { defineChain } from "viem";

export const zamaDevnet = defineChain({
  id: 8009,
  name: "Zama Devnet",
  nativeCurrency: {
    decimals: 18,
    name: "Ether",
    symbol: "ETH",
  },
  rpcUrls: {
    default: {
      http: [process.env.NEXT_PUBLIC_RPC_URL || "https://devnet.zama.ai"],
    },
  },
  blockExplorers: {
    default: {
      name: "Zama Explorer",
      url: "https://explorer.zama.ai",
    },
  },
});

export const sepolia = defineChain({
  id: 11155111,
  name: "Sepolia",
  nativeCurrency: {
    decimals: 18,
    name: "Ether",
    symbol: "ETH",
  },
  rpcUrls: {
    default: {
      http: [process.env.NEXT_PUBLIC_RPC_URL || "https://eth-sepolia.public.blastapi.io"],
    },
  },
  blockExplorers: {
    default: {
      name: "Etherscan",
      url: "https://sepolia.etherscan.io",
    },
  },
});

