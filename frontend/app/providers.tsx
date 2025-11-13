"use client";

import "@rainbow-me/rainbowkit/styles.css";
import { getDefaultConfig, RainbowKitProvider } from "@rainbow-me/rainbowkit";
import { WagmiProvider } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { sepolia, zamaDevnet } from "./chains";

// Use Sepolia by default, fallback to Zama Devnet
const chainId = parseInt(process.env.NEXT_PUBLIC_CHAIN_ID || "11155111");
const selectedChain = chainId === 11155111 ? sepolia : zamaDevnet;

const config = getDefaultConfig({
  appName: "Encrypted Secret Messages",
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "demo",
  chains: [selectedChain],
  ssr: true,
});

const queryClient = new QueryClient();

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>{children}</RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}

