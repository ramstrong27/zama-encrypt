"use client";

import { useAccount } from "wagmi";
import Link from "next/link";
import { 
  LockClosedIcon, 
  ShieldCheckIcon, 
  GlobeAltIcon,
  SparklesIcon,
  ArrowRightIcon 
} from "@heroicons/react/24/outline";

export default function Home() {
  const { isConnected } = useAccount();

  const features = [
    {
      icon: LockClosedIcon,
      title: "Fully Encrypted",
      description: "Messages are encrypted using Fully Homomorphic Encryption (FHE) and only recipients can decrypt them.",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: ShieldCheckIcon,
      title: "Privacy First",
      description: "Your message content is never visible to anyone except the recipient, not even on the blockchain.",
      color: "from-green-500 to-green-600",
    },
    {
      icon: GlobeAltIcon,
      title: "On-Chain Storage",
      description: "All messages are stored on-chain with complete transparency while maintaining privacy through encryption.",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: SparklesIcon,
      title: "Zero-Knowledge",
      description: "Built on Zama's FHEVM technology, enabling computation on encrypted data without decryption.",
      color: "from-pink-500 to-pink-600",
    },
  ];

  const steps = [
    {
      number: "1",
      title: "Connect Wallet",
      description: "Connect your Web3 wallet to get started",
    },
    {
      number: "2",
      title: "Encrypt & Send",
      description: "Compose your message and encrypt it using FHE",
    },
    {
      number: "3",
      title: "On-Chain Delivery",
      description: "Your encrypted message is stored on the blockchain",
    },
    {
      number: "4",
      title: "Secure Decryption",
      description: "Only the recipient can decrypt and read the message",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      {/* Hero Section */}
      <div className="text-center mb-20">
        <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-6">
          <span className="text-blue-600 dark:text-blue-400 font-medium text-sm">
            Powered by Zama FHEVM
          </span>
        </div>
        
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Private Messages,
          <br />
          <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
            Publicly Verified
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
          Send fully encrypted messages on-chain using Fully Homomorphic Encryption.
          Your privacy is protected while maintaining blockchain transparency.
        </p>

        {isConnected ? (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/send"
              className="group inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              <span>Send Message</span>
              <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/inbox"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl font-semibold text-lg border-2 border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 transition-all duration-200"
            >
              <span>View Inbox</span>
            </Link>
          </div>
        ) : (
          <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 max-w-md mx-auto border border-gray-200 dark:border-gray-700">
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Connect your wallet to start sending encrypted messages
            </p>
            <div className="w-2 h-2 bg-blue-500 rounded-full mx-auto animate-pulse"></div>
          </div>
        )}
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
        {features.map((feature, index) => (
          <div
            key={index}
            className="group relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
          >
            <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${feature.color} mb-4`}>
              <feature.icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
              {feature.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      {/* How It Works */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-100 dark:border-gray-700 mb-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
          How It Works
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-2xl mb-4 shadow-lg">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {step.description}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 transform translate-x-4"></div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      {isConnected && (
        <div className="text-center bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-12 shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Send Your First Message?
          </h2>
          <p className="text-blue-100 mb-8 text-lg">
            Start sending encrypted messages on-chain today
          </p>
          <Link
            href="/send"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            <span>Get Started</span>
            <ArrowRightIcon className="w-5 h-5" />
          </Link>
        </div>
      )}
    </div>
  );
}
