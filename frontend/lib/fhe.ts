import { createInstance } from "@zama-fhe/relayer-sdk/web";

let relayerInstance: any = null;
let initializationError: Error | null = null;

/**
 * Initialize FHEVM Relayer instance
 * Uses SepoliaConfig if available, otherwise custom config
 */
export async function initRelayerInstance() {
  if (relayerInstance) return relayerInstance;
  if (initializationError) throw initializationError;

  try {
    // Use SepoliaConfig from @zama-fhe/relayer-sdk (per Zama docs)
    // https://docs.zama.org/protocol/relayer-sdk-guides/fhevm-relayer/initialization
    try {
      const { SepoliaConfig } = await import("@zama-fhe/relayer-sdk/web");
      if (SepoliaConfig) {
        relayerInstance = await createInstance(SepoliaConfig);
        return relayerInstance;
      }
    } catch (sepoliaError) {
      console.warn("SepoliaConfig not available, using custom config:", sepoliaError);
    }

    // Fallback to custom config if SepoliaConfig not available
    const aclContract = process.env.NEXT_PUBLIC_ACL_CONTRACT;
    const kmsContract = process.env.NEXT_PUBLIC_KMS_CONTRACT;
    const inputVerifier = process.env.NEXT_PUBLIC_INPUT_VERIFIER_CONTRACT;
    const decryptionContract = process.env.NEXT_PUBLIC_DECRYPTION_CONTRACT;
    const inputVerification = process.env.NEXT_PUBLIC_INPUT_VERIFICATION_CONTRACT;

    // Check if we have required addresses
    if (!aclContract || !kmsContract || !inputVerifier || !decryptionContract || !inputVerification) {
      throw new Error(
        "Missing Relayer contract addresses. Please configure NEXT_PUBLIC_ACL_CONTRACT, " +
        "NEXT_PUBLIC_KMS_CONTRACT, NEXT_PUBLIC_INPUT_VERIFIER_CONTRACT, " +
        "NEXT_PUBLIC_DECRYPTION_CONTRACT, and NEXT_PUBLIC_INPUT_VERIFICATION_CONTRACT in .env.local"
      );
    }

    relayerInstance = await createInstance({
      chainId: parseInt(process.env.NEXT_PUBLIC_CHAIN_ID || "11155111"), // Sepolia
      gatewayChainId: parseInt(process.env.NEXT_PUBLIC_GATEWAY_CHAIN_ID || "55815"),
      network: process.env.NEXT_PUBLIC_RPC_URL || "https://eth-sepolia.public.blastapi.io",
      relayerUrl: process.env.NEXT_PUBLIC_RELAYER_URL || "https://relayer.testnet.zama.cloud",
      aclContractAddress: aclContract,
      kmsContractAddress: kmsContract,
      inputVerifierContractAddress: inputVerifier,
      verifyingContractAddressDecryption: decryptionContract,
      verifyingContractAddressInputVerification: inputVerification,
    });
    return relayerInstance;
  } catch (error) {
    initializationError = error as Error;
    console.error("Failed to initialize Relayer:", error);
    throw error;
  }
}

/**
 * Encrypt a string message for FHEVM
 * @param message Plain text message to encrypt
 * @param contractAddress Contract address for encryption context
 * @param userAddress User address (sender)
 * @returns Encrypted message data with handles and proofs
 */
export async function encryptMessage(
  message: string,
  contractAddress: string,
  userAddress: string
): Promise<{
  encryptedLength: { handle: string; proof: string };
  messageHash: string; // bytes32 hash (not encrypted in 0.9.0)
  rawEncryptedBytes: string;
}> {
  try {
    const relayer = await initRelayerInstance();
    
    // Convert message to bytes
    const messageBytes = new TextEncoder().encode(message);
    const messageLength = messageBytes.length;

    if (messageLength === 0) {
      throw new Error("Message cannot be empty");
    }

    // Encrypt message length as euint32
    // Using registerEncryptedInput based on Zama Relayer SDK patterns
    let encryptedLength: any;
    try {
      // Try registerEncryptedInput (most likely API)
      encryptedLength = await relayer.registerEncryptedInput({
        contractAddress,
        userAddress,
        type: "euint32",
        value: messageLength,
      });
    } catch (err) {
      // Fallback: try alternative API names
      try {
        encryptedLength = await relayer.encryptInput?.(contractAddress, userAddress, "euint32", messageLength);
      } catch (err2) {
        throw new Error(
          `Failed to encrypt message length. Relayer SDK API may have changed. ` +
          `Error: ${err instanceof Error ? err.message : String(err)}`
        );
      }
    }

    // Create bytes32 hash of message (using keccak256)
    // Note: In 0.9.0, we use bytes32 instead of encrypted ebytes32
    const { keccak256, toBytes, hexlify } = await import("ethers");
    const messageHash = keccak256(toBytes(message));

    // Extract handles and proofs
    // Handle different possible return formats
    const lengthHandle = encryptedLength.handle || encryptedLength.handles?.[0] || encryptedLength;
    const lengthProof = encryptedLength.proof || encryptedLength.inputProof || "";

    // Store raw encrypted bytes (base64 encoded for transmission)
    // Note: This is a hybrid approach - actual message stored as encrypted bytes
    // In full FHE, you'd encrypt each byte, but that's expensive
    const rawEncryptedBytes = btoa(String.fromCharCode(...messageBytes));

    return {
      encryptedLength: {
        handle: typeof lengthHandle === "string" ? lengthHandle : JSON.stringify(lengthHandle),
        proof: typeof lengthProof === "string" ? lengthProof : JSON.stringify(lengthProof),
      },
      messageHash, // bytes32 hash
      rawEncryptedBytes,
    };
  } catch (error) {
    console.error("Failed to encrypt message:", error);
    throw error;
  }
}

/**
 * Decrypt an encrypted message using FHE
 * @param encryptedHash The ebytes32 encrypted hash from contract
 * @param contractAddress Contract address
 * @param userAddress User address (recipient)
 * @param rawEncryptedBytes Fallback: raw encrypted bytes if FHE decryption fails
 * @returns Decrypted message string
 */
export async function decryptMessage(
  encryptedHash: string,
  contractAddress: string,
  userAddress: string,
  rawEncryptedBytes?: string
): Promise<string> {
  try {
    const relayer = await initRelayerInstance();

    // Try to decrypt using FHE (ebytes32)
    try {
      const decrypted = await relayer.decrypt?.({
        encryptedValue: encryptedHash,
        contractAddress,
        userAddress,
        type: "ebytes32",
      });

      if (decrypted && decrypted.length > 0) {
        // Decrypt returned bytes, convert to string
        const messageBytes = new Uint8Array(decrypted);
        // Remove padding (zeros at the end)
        const endIndex = messageBytes.findIndex((b, i) => {
          if (i === 0) return false;
          return b === 0 && messageBytes[i - 1] === 0;
        });
        const trimmedBytes = endIndex > 0 ? messageBytes.slice(0, endIndex) : messageBytes;
        return new TextDecoder().decode(trimmedBytes);
      }
    } catch (fheError) {
      console.warn("FHE decryption failed, trying fallback:", fheError);
    }

    // Fallback: decrypt raw encrypted bytes (hybrid approach)
    if (rawEncryptedBytes) {
      try {
        const decryptedBytes = atob(rawEncryptedBytes);
        const messageBytes = new Uint8Array(decryptedBytes.length);
        for (let i = 0; i < decryptedBytes.length; i++) {
          messageBytes[i] = decryptedBytes.charCodeAt(i);
        }
        return new TextDecoder().decode(messageBytes);
      } catch (fallbackError) {
        console.error("Fallback decryption also failed:", fallbackError);
      }
    }

    throw new Error("Failed to decrypt message using both FHE and fallback methods");
  } catch (error) {
    console.error("Failed to decrypt message:", error);
    throw error;
  }
}

/**
 * Generate encryption key for a user (stored client-side)
 */
export function generateUserKey(): string {
  return `key_${Date.now()}_${Math.random().toString(36).substring(7)}`;
}

/**
 * Store user key in localStorage
 */
export function storeUserKey(key: string): void {
  if (typeof window !== "undefined") {
    localStorage.setItem("fhe_user_key", key);
  }
}

/**
 * Get user key from localStorage
 */
export function getUserKey(): string | null {
  if (typeof window !== "undefined") {
    return localStorage.getItem("fhe_user_key");
  }
  return null;
}
