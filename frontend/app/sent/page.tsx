"use client";

import { useEffect, useState } from "react";
import { useAccount } from "wagmi";
import { useEncryptedMessagesContract } from "@/lib/contract";
import { 
  DocumentTextIcon,
  PaperAirplaneIcon,
  ClockIcon,
  CheckCircleIcon 
} from "@heroicons/react/24/outline";

interface Message {
  id: string;
  sender: string;
  recipient: string;
  timestamp: bigint;
}

export default function SentPage() {
  const { address, isConnected } = useAccount();
  const contract = useEncryptedMessagesContract();
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isConnected && contract && address) {
      loadMessages();
    }
  }, [isConnected, contract, address]);

  const loadMessages = async () => {
    if (!contract || !address) return;

    try {
      setLoading(true);
      const sentIds = (await contract.read.getSentMessages([address])) as bigint[];
      
      const messagePromises = sentIds.map(async (id: bigint) => {
        const metadata = (await contract.read.getMessageMetadata([id]).catch(() => null)) as [string, string, bigint, boolean] | null;
        if (!metadata) return null;
        
        return {
          id: id.toString(),
          sender: metadata[0],
          recipient: metadata[1],
          timestamp: metadata[2],
        };
      });

      const loadedMessages = (await Promise.all(messagePromises)).filter(
        (msg): msg is Message => msg !== null
      );
      
      setMessages(loadedMessages.sort((a, b) => Number(b.timestamp - a.timestamp)));
    } catch (error) {
      console.error("Error loading messages:", error);
    } finally {
      setLoading(false);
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
            <DocumentTextIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              Wallet Not Connected
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Please connect your wallet to view sent messages
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center space-x-3 mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl">
            <DocumentTextIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              Sent Messages
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Messages you've sent
            </p>
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-12 text-center border border-gray-200 dark:border-gray-700">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-purple-600 border-t-transparent mb-4"></div>
            <p className="text-gray-600 dark:text-gray-300">Loading messages...</p>
          </div>
        ) : messages.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-12 text-center border border-gray-200 dark:border-gray-700">
            <PaperAirplaneIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
              No Sent Messages
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              You haven't sent any messages yet. Start by sending your first encrypted message!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                      <PaperAirplaneIcon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                          To:
                        </span>
                        <span className="font-mono text-sm font-semibold text-gray-900 dark:text-white">
                          {formatAddress(message.recipient)}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
                        <ClockIcon className="w-4 h-4" />
                        <span>{formatDate(message.timestamp)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircleIcon className="w-5 h-5 text-green-500" />
                    <span className="text-xs text-green-600 dark:text-green-400 font-semibold">
                      Sent
                    </span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Message ID: <span className="font-mono">{message.id}</span>
                  </p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                    Encrypted content is only accessible to the recipient
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
