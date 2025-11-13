"use client";

import { useEffect, useState } from "react";
import { useAccount } from "wagmi";
import { useEncryptedMessagesContract, CONTRACT_ADDRESS, isValidContractAddress } from "@/lib/contract";
import { decryptMessage } from "@/lib/fhe";
import { 
  InboxIcon, 
  LockClosedIcon,
  EyeIcon,
  ClockIcon,
  CheckCircleIcon 
} from "@heroicons/react/24/outline";

interface Message {
  id: string;
  sender: string;
  recipient: string;
  timestamp: bigint;
  isRead: boolean;
  encryptedData: {
    encryptedHash: string;
    encryptedLength: string;
    rawEncryptedBytes: string;
  } | null;
}

export default function InboxPage() {
  const { address, isConnected } = useAccount();
  const contract = useEncryptedMessagesContract();
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [decrypting, setDecrypting] = useState<{ [key: string]: boolean }>({});
  const [decryptedMessages, setDecryptedMessages] = useState<{ [key: string]: string }>({});
  const [error, setError] = useState("");

  useEffect(() => {
    if (isConnected && contract && address) {
      loadMessages();
    }
  }, [isConnected, contract, address]);

  const loadMessages = async () => {
    if (!contract || !address) return;

    try {
      setLoading(true);
      const receivedIds = (await contract.read.getReceivedMessages([address])) as bigint[];
      
      const messagePromises = receivedIds.map(async (id: bigint) => {
        const metadata = (await contract.read.getMessageMetadata([id])) as [string, string, bigint, boolean];
        
        let encryptedData = null;
        try {
          const encrypted = (await contract.read.getEncryptedMessage([id])) as [string, string, string];
          encryptedData = {
            encryptedHash: encrypted[1],
            encryptedLength: encrypted[2],
            rawEncryptedBytes: encrypted[0],
          };
        } catch (err) {
          console.error("Error getting encrypted content:", err);
        }

        return {
          id: id.toString(),
          sender: metadata[0],
          recipient: metadata[1],
          timestamp: metadata[2],
          isRead: metadata[3],
          encryptedData,
        };
      });

      const loadedMessages = await Promise.all(messagePromises);
      setMessages(loadedMessages.sort((a, b) => Number(b.timestamp - a.timestamp)));
    } catch (error) {
      console.error("Error loading messages:", error);
      setError("Failed to load messages");
    } finally {
      setLoading(false);
    }
  };

  const handleDecrypt = async (messageId: string, encryptedData: Message["encryptedData"]) => {
    if (!encryptedData || !address) {
      setError("Cannot decrypt: missing encrypted data or wallet not connected");
      return;
    }
    
    if (!isValidContractAddress(CONTRACT_ADDRESS)) {
      setError("Contract address not configured");
      return;
    }

    setDecrypting({ ...decrypting, [messageId]: true });
    setError("");
    
    try {
      const decrypted = await decryptMessage(
        encryptedData.encryptedHash,
        CONTRACT_ADDRESS,
        address,
        encryptedData.rawEncryptedBytes
      );
      setDecryptedMessages({ ...decryptedMessages, [messageId]: decrypted });
      
      // Mark as read
      if (contract && 'write' in contract) {
        const hash = await contract.write.markAsRead([BigInt(messageId)]);
        const publicClient = contract.client?.public;
        if (publicClient) {
          await publicClient.waitForTransactionReceipt({ hash });
        }
        await loadMessages();
      }
    } catch (error) {
      console.error("Error decrypting message:", error);
      setError("Failed to decrypt message. Make sure you're the recipient.");
    } finally {
      setDecrypting({ ...decrypting, [messageId]: false });
    }
  };

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) * 1000);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (days === 1) {
      return 'Yesterday';
    } else if (days < 7) {
      return `${days} days ago`;
    } else {
      return date.toLocaleDateString();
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
            <p className="text-gray-600 dark:text-gray-300">
              Please connect your wallet to view your inbox
            </p>
          </div>
        </div>
      </div>
    );
  }

  const unreadCount = messages.filter(m => !m.isRead).length;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl">
                <InboxIcon className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                Inbox
              </h1>
            </div>
            {unreadCount > 0 && (
              <p className="text-gray-600 dark:text-gray-300 ml-16">
                {unreadCount} unread message{unreadCount !== 1 ? 's' : ''}
              </p>
            )}
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
            <p className="text-red-800 dark:text-red-200 text-sm">{error}</p>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-12 text-center border border-gray-200 dark:border-gray-700">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mb-4"></div>
            <p className="text-gray-600 dark:text-gray-300">Loading messages...</p>
          </div>
        ) : messages.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-12 text-center border border-gray-200 dark:border-gray-700">
            <InboxIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
              No Messages Yet
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Your inbox is empty. Start receiving messages by sharing your address!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border-2 transition-all ${
                  !message.isRead 
                    ? "border-blue-500 dark:border-blue-500 shadow-blue-500/10" 
                    : "border-gray-200 dark:border-gray-700"
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-semibold">
                        {message.sender.slice(2, 4).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          {formatAddress(message.sender)}
                        </p>
                        <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
                          <ClockIcon className="w-4 h-4" />
                          <span>{formatDate(message.timestamp)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {!message.isRead && (
                      <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 text-xs font-semibold rounded-full">
                        New
                      </span>
                    )}
                    {message.isRead && (
                      <CheckCircleIcon className="w-5 h-5 text-green-500" />
                    )}
                  </div>
                </div>

                {decryptedMessages[message.id] ? (
                  <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-200 dark:border-gray-600">
                    <div className="flex items-center space-x-2 mb-2">
                      <EyeIcon className="w-4 h-4 text-green-600 dark:text-green-400" />
                      <span className="text-xs font-semibold text-green-700 dark:text-green-300">
                        Decrypted Message
                      </span>
                    </div>
                    <p className="text-gray-900 dark:text-white whitespace-pre-wrap break-words">
                      {decryptedMessages[message.id]}
                    </p>
                  </div>
                ) : message.encryptedData ? (
                  <button
                    onClick={() => handleDecrypt(message.id, message.encryptedData)}
                    disabled={decrypting[message.id]}
                    className="mt-4 w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center space-x-2"
                  >
                    {decrypting[message.id] ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                        <span>Decrypting...</span>
                      </>
                    ) : (
                      <>
                        <LockClosedIcon className="w-5 h-5" />
                        <span>Decrypt Message</span>
                      </>
                    )}
                  </button>
                ) : (
                  <div className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl">
                    <p className="text-sm text-yellow-800 dark:text-yellow-200">
                      Encrypted content not available
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
