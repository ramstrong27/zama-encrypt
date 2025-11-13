"use client";

import { useState } from "react";
import { useAccount } from "wagmi";
import { useEncryptedMessagesContract, CONTRACT_ADDRESS, isValidContractAddress } from "@/lib/contract";
import { encryptMessage } from "@/lib/fhe";
import { useRouter } from "next/navigation";
import { 
  PaperAirplaneIcon, 
  LockClosedIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon 
} from "@heroicons/react/24/outline";

export default function SendPage() {
  const { address, isConnected } = useAccount();
  const contract = useEncryptedMessagesContract();
  const router = useRouter();
  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSend = async () => {
    if (!isConnected || !address) {
      setError("Please connect your wallet");
      return;
    }

    if (!recipient || !message.trim()) {
      setError("Please fill in all fields");
      return;
    }

    if (!recipient.match(/^0x[a-fA-F0-9]{40}$/)) {
      setError("Invalid recipient address. Must be a valid Ethereum address (0x...)");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      if (!contract || !address) {
        throw new Error("Contract not initialized or wallet not connected");
      }

      const contractAddress = CONTRACT_ADDRESS;
      if (!isValidContractAddress(contractAddress)) {
        throw new Error("Contract address not configured. Please set NEXT_PUBLIC_CONTRACT_ADDRESS in .env.local");
      }

      // Encrypt the message using FHE
      const encrypted = await encryptMessage(message, contractAddress, address);

      // Convert raw encrypted bytes to hex format for contract
      const decodedBytes = Uint8Array.from(
        atob(encrypted.rawEncryptedBytes),
        (c) => c.charCodeAt(0)
      );
      const rawEncryptedBytesHex = "0x" + Array.from(decodedBytes)
        .map(b => b.toString(16).padStart(2, "0"))
        .join("");

      // Send transaction with encrypted data
      const hash = await contract.write.sendMessage([
        recipient,
        encrypted.encryptedLength.handle,
        encrypted.encryptedLength.proof,
        encrypted.messageHash,
        "0x",
        rawEncryptedBytesHex,
      ]);
      
      // Wait for transaction
      const publicClient = contract.client?.public;
      if (!publicClient) {
        throw new Error("Public client not available");
      }
      await publicClient.waitForTransactionReceipt({ hash });

      setSuccess(true);
      
      // Reset form after delay
      setTimeout(() => {
        setRecipient("");
        setMessage("");
        setSuccess(false);
        router.push("/sent");
      }, 2000);
    } catch (err: any) {
      console.error("Error sending message:", err);
      setError(err.message || "Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!isConnected) {
    return (
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-md mx-auto text-center">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700">
            <LockClosedIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              Wallet Not Connected
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Please connect your wallet to send encrypted messages
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl mb-4">
            <PaperAirplaneIcon className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-2 text-gray-900 dark:text-white">
            Send Encrypted Message
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Your message will be encrypted using FHE before being sent on-chain
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-200 dark:border-gray-700">
          {/* Success Message */}
          {success && (
            <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl flex items-center space-x-3">
              <CheckCircleIcon className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0" />
              <div>
                <p className="text-green-800 dark:text-green-200 font-semibold">
                  Message sent successfully!
                </p>
                <p className="text-green-600 dark:text-green-300 text-sm">
                  Redirecting to sent messages...
                </p>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl flex items-start space-x-3">
              <ExclamationTriangleIcon className="w-6 h-6 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-red-800 dark:text-red-200 font-semibold">
                  Error
                </p>
                <p className="text-red-600 dark:text-red-300 text-sm">
                  {error}
                </p>
              </div>
            </div>
          )}

          <div className="space-y-6">
            {/* Recipient Address */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                Recipient Address
              </label>
              <input
                type="text"
                value={recipient}
                onChange={(e) => {
                  setRecipient(e.target.value);
                  setError("");
                }}
                placeholder="0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb"
                className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:border-blue-500 dark:focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all font-mono text-sm"
              />
              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                Enter the Ethereum address of the message recipient
              </p>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                Message
              </label>
              <textarea
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setError("");
                }}
                placeholder="Type your secret message here... It will be encrypted using Fully Homomorphic Encryption before being sent on-chain."
                rows={10}
                className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:border-blue-500 dark:focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"
              />
              <div className="mt-2 flex items-center justify-between">
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Your message will be encrypted end-to-end
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500">
                  {message.length} characters
                </p>
              </div>
            </div>

            {/* Security Info */}
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
              <div className="flex items-start space-x-3">
                <LockClosedIcon className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-blue-900 dark:text-blue-200 mb-1">
                    End-to-End Encryption
                  </p>
                  <p className="text-xs text-blue-700 dark:text-blue-300">
                    Your message is encrypted using FHE before being sent. Only the recipient can decrypt and read it.
                  </p>
                </div>
              </div>
            </div>

            {/* Send Button */}
            <button
              onClick={handleSend}
              disabled={loading || !recipient || !message.trim() || success}
              className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02] disabled:transform-none flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Encrypting & Sending...</span>
                </>
              ) : success ? (
                <>
                  <CheckCircleIcon className="w-5 h-5" />
                  <span>Message Sent!</span>
                </>
              ) : (
                <>
                  <PaperAirplaneIcon className="w-5 h-5" />
                  <span>Encrypt & Send Message</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
