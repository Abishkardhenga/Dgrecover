"use client"
import React, { useState, useEffect } from "react"
import {
  Plus,
  Copy,
  ChevronDown,
  Sun,
  Moon,
  ArrowDown,
  ArrowUp,
  Settings,
  RefreshCcw,
  X,
  Eye,
  EyeOff,
} from "lucide-react"
import { ModeToggle } from "@/components/toggle"

const WalletDashboard = () => {
  const [activeTab, setActiveTab] = useState("Tokens")
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [isReceiveModalOpen, setIsReceiveModalOpen] = useState(false)
  const [publicKey, setPublicKey] = useState<string>("")
  const [privateKey, setPrivateKey] = useState<string>("")
  const [copiedPublic, setCopiedPublic] = useState(false)
  const [copiedPrivate, setCopiedPrivate] = useState(false)
  const [showPrivateKey, setShowPrivateKey] = useState(false)

  useEffect(() => {
    // Load keys from localStorage
    const storedPublicKey = localStorage.getItem("publicKey")
    const storedPrivateKey = localStorage.getItem("privateKey")

    if (storedPublicKey) setPublicKey(storedPublicKey)
    if (storedPrivateKey) setPrivateKey(storedPrivateKey)
  }, [])

  const copyToClipboard = (text: string, type: "public" | "private") => {
    navigator.clipboard.writeText(text)
    if (type === "public") {
      setCopiedPublic(true)
      setTimeout(() => setCopiedPublic(false), 2000)
    } else {
      setCopiedPrivate(true)
      setTimeout(() => setCopiedPrivate(false), 2000)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans flex flex-col">
      {/* --- TOP NAVIGATION BAR --- */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-zinc-900 relative z-50">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-zinc-100 rounded-full flex items-center justify-center">
              <div className="w-4 h-4 bg-black rounded-sm rotate-45"></div>
                      </div>
                      <a href="/">
            <span  className="text-xl font-bold tracking-tight">Dgrecover</span>
                      </a>
          </div>
          {/* Account/Network Selector */}
        
        </div>

        {/* Center Wallet Selector */}
        {/* <div className="flex items-center gap-2 bg-zinc-900/50 border border-zinc-800 rounded-full px-4 py-2">
          <div className="w-5 h-5 bg-indigo-500 rounded-full flex items-center justify-center text-[10px]">
            Ξ
          </div>
          <span className="text-sm font-medium">Wallet 0</span>
          <ChevronDown size={14} className="text-zinc-500" />
          <div className="w-px h-4 bg-zinc-800 mx-1"></div>
          <Copy
            size={14}
            className="text-zinc-500 hover:text-white cursor-pointer"
          />
        </div> */}

        {/* Right Controls */}
        <div className="flex items-center gap-4">
          <ModeToggle />
        </div>
      </nav>

      {/* --- MAIN CONTENT --- */}
      <main className="flex-1 flex flex-col items-center pt-12 px-4">
        {/* Tab Switcher */}
        {/* <div className="bg-zinc-900/80 p-1 rounded-full flex mb-12 border border-zinc-800">
          {["Tokens", "Activity"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-1.5 rounded-full text-sm font-medium transition-all ${
                activeTab === tab
                  ? "bg-zinc-800 text-white shadow-lg"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {tab}
            </button>
          ))}
        </div> */}

        {/* Balance Display */}
        {/* <div className="flex flex-col items-center mb-16">
          <div className="w-20 h-20 bg-indigo-600 rounded-full flex items-center justify-center mb-8 shadow-[0_0_50px_-12px_rgba(79,70,229,0.5)]">
            <span className="text-4xl">Ξ</span>
          </div>

          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-6xl font-bold tracking-tighter">$0.00</h2>
            <RefreshCcw
              size={20}
              className="text-zinc-600 hover:text-zinc-400 cursor-pointer transition-colors"
            />
          </div>
          <p className="text-zinc-500 text-xl font-medium">0.0000 ETH</p>
        </div> */}

        {/* Primary Action Buttons */}
        <div className="grid grid-cols-3 gap-4 w-full max-w-sm">
          <button onClick={() => setIsReceiveModalOpen(true)}>
            <ActionButton icon={<ArrowDown size={24} />} label="Receive" />
          </button>
          <button onClick={() => alert("This feature comming soon")}>
            <ActionButton icon={<ArrowUp size={24} />} label="Send" />
          </button>
          <ActionButton icon={<Settings size={24} />} label="Manage" />
        </div>

        {/* Wallet Keys Display */}
        {publicKey && (
          <div className="w-full max-w-2xl mt-12 space-y-6">
            {/* Public Key */}
            <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">
                  Public Key
                </h3>
                <button
                  onClick={() => copyToClipboard(publicKey, "public")}
                  className="flex items-center gap-2 px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors"
                >
                  <Copy size={14} className="text-zinc-300" />
                  <span className="text-xs text-zinc-300">
                    {copiedPublic ? "Copied!" : "Copy"}
                  </span>
                </button>
              </div>
              <code className="text-sm text-zinc-300 break-all font-mono">
                {publicKey}
              </code>
            </div>

            {/* Private Key */}
            <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">
                  Private Key
                </h3>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowPrivateKey(!showPrivateKey)}
                    className="p-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors"
                  >
                    {showPrivateKey ? (
                      <EyeOff size={14} className="text-zinc-300" />
                    ) : (
                      <Eye size={14} className="text-zinc-300" />
                    )}
                  </button>
                  <button
                    onClick={() => copyToClipboard(privateKey, "private")}
                    className="flex items-center gap-2 px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors"
                  >
                    <Copy size={14} className="text-zinc-300" />
                    <span className="text-xs text-zinc-300">
                      {copiedPrivate ? "Copied!" : "Copy"}
                    </span>
                  </button>
                </div>
              </div>
              <code className="text-sm text-red-400 break-all font-mono">
                {showPrivateKey ? privateKey : "•".repeat(privateKey.length)}
              </code>
              <p className="text-xs text-zinc-500 mt-3">
                ⚠️ Never share your private key with anyone
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Receive Modal */}
      {isReceiveModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-black border border-zinc-800 w-full max-w-sm rounded-2xl shadow-2xl p-8">
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold text-white">Receive</h2>
              <button
                onClick={() => setIsReceiveModalOpen(false)}
                className="text-zinc-500 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* QR Code Placeholder */}
            <div className="bg-white p-4 rounded-lg mb-6 flex items-center justify-center">
              <div className="w-32 h-32 bg-gray-200 rounded flex items-center justify-center">
                <span className="text-gray-400 text-sm">QR Code</span>
              </div>
            </div>

            {/* Wallet Address */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-4 mb-6">
              <p className="text-xs text-zinc-500 mb-2">Wallet Address</p>
              <div className="flex items-center gap-2">
                <code className="text-xs text-zinc-300 break-all flex-1">
                  9B5X4vbn32zXc...
                </code>
                <Copy size={14} className="text-zinc-500 hover:text-white cursor-pointer flex-shrink-0 transition-colors" />
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={() => setIsReceiveModalOpen(false)}
              className="w-full bg-zinc-900 hover:bg-zinc-800 text-white font-semibold py-2.5 rounded-lg transition-colors text-sm"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="py-8 text-center text-zinc-600 text-xs">
        Designed and Developed by{" "}
        <span className="text-zinc-400 font-medium">Abishkar dhenga</span>
      </footer>
    </div>
  )
}

// Helper Component for the Bottom Buttons
const ActionButton = ({
  icon,
  label,
}: {
  icon: React.ReactNode
  label: string
}) => (
  <button className="flex flex-col items-center gap-3 p-6 bg-zinc-900/40 border border-zinc-800 rounded-2xl hover:bg-zinc-800/60 hover:border-zinc-700 transition-all group active:scale-95">
    <div className="text-zinc-400 group-hover:text-white transition-colors">
      {icon}
    </div>
    <span className="text-xs font-semibold text-zinc-500 group-hover:text-zinc-200 uppercase tracking-widest">
      {label}
    </span>
  </button>
)

export default WalletDashboard
