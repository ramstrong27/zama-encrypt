"use client";

import { useAccount } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useEncryptedMessagesContract } from "@/lib/contract";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function ProfilePage() {
  const { address, isConnected } = useAccount();
  const contract = useEncryptedMessagesContract();
  const [stats, setStats] = useState({
    sentCount: 0,
    receivedCount: 0,
    unreadCount: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isConnected && contract && address) {
      loadStats();
    }
  }, [isConnected, contract, address]);

  const loadStats = async () => {
    if (!contract || !address) return;

    try {
      setLoading(true);
      const [sentCount, receivedCount, unreadCount] = await contract.read.getUserStats([address]);
      setStats({
        sentCount: Number(sentCount),
        receivedCount: Number(receivedCount),
        unreadCount: Number(unreadCount),
      });
    } catch (error) {
      console.error("Error loading stats:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 8)}...${addr.slice(-6)}`;
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
            Connect Your Wallet
          </h1>
          <ConnectButton />
          <Link href="/" className="block mt-4 text-blue-600 dark:text-blue-400">
            Go back home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Profile
          </h1>
          <ConnectButton />
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8">
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              Wallet Address
            </h2>
            <p className="text-gray-600 dark:text-gray-300 font-mono">
              {address ? formatAddress(address) : "Not connected"}
            </p>
            {address && (
              <button
                onClick={() => {
                  navigator.clipboard.writeText(address);
                }}
                className="mt-2 text-sm text-blue-600 dark:text-blue-400 hover:underline"
              >
                Copy address
              </button>
            )}
          </div>

          {loading ? (
            <div className="text-center py-8 text-gray-600 dark:text-gray-400">
              Loading stats...
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 dark:bg-gray-700 rounded-lg text-center">
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {stats.sentCount}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                  Sent
                </p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-gray-700 rounded-lg text-center">
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {stats.receivedCount}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                  Received
                </p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-gray-700 rounded-lg text-center">
                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                  {stats.unreadCount}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                  Unread
                </p>
              </div>
            </div>
          )}

          <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
              Quick Actions
            </h3>
            <div className="flex flex-col gap-2">
              <Link
                href="/send"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-center"
              >
                Send Message
              </Link>
              <Link
                href="/inbox"
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-center"
              >
                View Inbox
              </Link>
              <Link
                href="/sent"
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition text-center"
              >
                Sent Messages
              </Link>
            </div>
          </div>

          <div className="mt-8">
            <Link
              href="/"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              ← Back to home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

