import { getContract, type Address } from "viem";
import { usePublicClient, useWalletClient } from "wagmi";
import { useMemo } from "react";
import contractAbi from "../contracts/EncryptedMessages.json";

const CONTRACT_ADDRESS = (process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || "") as Address;

// Validate contract address
export function isValidContractAddress(address: string): boolean {
  return address !== "" && address.startsWith("0x") && address.length === 42;
}

export function useEncryptedMessagesContract() {
  const publicClient = usePublicClient();
  const { data: walletClient } = useWalletClient();

  const contract = useMemo(() => {
    if (!publicClient) return null;
    
    // Validate contract address
    if (!isValidContractAddress(CONTRACT_ADDRESS)) {
      console.warn("Contract address not configured or invalid:", CONTRACT_ADDRESS);
      return null;
    }

    return getContract({
      address: CONTRACT_ADDRESS,
      abi: contractAbi,
      client: {
        public: publicClient,
        wallet: walletClient || undefined,
      },
    });
  }, [publicClient, walletClient]);

  return contract;
}

export { CONTRACT_ADDRESS };

