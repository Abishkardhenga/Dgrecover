"use client"
import React, { useState } from "react"
import { X, ClipboardPaste, Eraser, Eye, EyeOff } from "lucide-react"
  import * as bip39 from "bip39"
  import { derivePath } from "ed25519-hd-key"
import { Keypair } from "@solana/web3.js"
  import { useRouter } from "next/navigation"


interface RecoverWalletModalProps {
  onClose: () => void
}

const RecoverWalletModal = ({ onClose }: RecoverWalletModalProps) => {
  const [showPhrase, setShowPhrase] = useState(true)
  const [words, setWords] = useState(Array(12).fill(""))
  const [privateKey, setPrivateKey] = useState<Uint8Array | null>(null)
  const [isRecovering, setIsRecovering] = useState(false)
  const [privateKeyHex, setPrivateKeyHex] = useState("")
  const router = useRouter() // Destructuring the hook

  console.log("Recover modal rendered")

  const recoverWallet = () => {
    try {
      setIsRecovering(true)
      console.log("wallet function called")
      if (words.includes("")) {
        alert("Please fill in all 12 words of the recovery phrase.")
        setIsRecovering(false)
        return
      }

      const recoveryPhrase = words.join(" ")

      const isValid = bip39.validateMnemonic(recoveryPhrase)
      console.log("is Valid", isValid)

      if (!isValid) {
        setIsRecovering(false)
        return alert("Invalid recovery phrase. Please check and try again.")
      }
      // 1. mnemonic → seed
      const seed = bip39.mnemonicToSeedSync(recoveryPhrase)

      // 2. derive Solana path
      const path = "m/44'/501'/0'/0'"
      const derivedSeed = derivePath(path, seed.toString("hex")).key

      // 3. create keypair
      const keypair = Keypair.fromSeed(derivedSeed)

      // Clear timeout if successful

      const publicKey = keypair.publicKey.toBase58()
      console.log("Public Key:", publicKey)
      setPrivateKey(keypair.secretKey)
      console.log("Private Key:", Array.from(keypair.secretKey))

      const hex =
        "0x" +
        Array.from(keypair.secretKey)
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("")
      setPrivateKeyHex(hex)

      // Store keys in localStorage
      localStorage.setItem("publicKey", publicKey)
      localStorage.setItem("privateKey", hex)

      setIsRecovering(true)
      router.push("/dashboard") // Programmatic navigation
    } catch (error) {
      setIsRecovering(false)
      console.error("Error recovering wallet:", error)
      alert(
        "Failed to recover wallet. Please check your recovery phrase and try again.",
      )
    }
  }

  const handleClear = () => setWords(Array(12).fill(""))

  // Logic to handle pasting the entire 12-word phrase at once
  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText()
      const pastedWords = text.trim().split(/\s+/).slice(0, 12)
      if (pastedWords.length > 0) {
        const newWords = [...words]
        pastedWords.forEach((word, i) => {
          if (i < 12) newWords[i] = word
        })
        setWords(newWords)
      }
    } catch (err) {
      console.error("Failed to read clipboard", err)
    }
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">
          Recover Existing Wallets
        </h2>
      </div>

      {/* Action Toolbar */}
      <div className="flex justify-end gap-2 mb-6">
        <button
          onClick={handlePaste}
          className="group relative p-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors"
        >
          <ClipboardPaste size={18} className="text-zinc-300" />
          <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-bold py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
            PASTE
          </span>
        </button>
        <button
          onClick={handleClear}
          className="p-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors"
        >
          <Eraser size={18} className="text-zinc-300" />
        </button>
        <button
          onClick={() => setShowPhrase(!showPhrase)}
          className="p-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors"
        >
          {showPhrase ? (
            <EyeOff size={18} className="text-zinc-300" />
          ) : (
            <Eye size={18} className="text-zinc-300" />
          )}
        </button>
      </div>

      {/* Seed Phrase Grid */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {words.map((word, index) => (
          <div
            key={index}
            className="relative flex border border-zinc-600 items-center rounded-lg"
          >
            <span className="absolute left-3 text-white text-center text-xs font-mono">
              {index + 1}
            </span>
            <input
              type={showPhrase ? "text" : "password"}
              value={word}
              onChange={(e) => {
                const newWords = [...words]
                newWords[index] = e.target.value
                setWords(newWords)
              }}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-3 pl-8 pr-2 text-sm text-zinc-200 focus:outline-none focus:border-zinc-500 transition-all"
            />
          </div>
        ))}
      </div>

      <p className="text-zinc-500 text-sm mb-6">
        Type or paste your 12 word secret recovery phrase.
      </p>

      {/* Bottom Buttons */}
      <div className="flex justify-end gap-3">
        <button
          onClick={onClose}
          className="px-6 py-2 rounded-lg font-semibold text-zinc-300 bg-zinc-800 hover:bg-zinc-700 transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={() => recoverWallet()}
          className="px-6 py-2 rounded-lg font-semibold text-black bg-zinc-100 hover:bg-white transition-colors"
        >
          {isRecovering ? "Recovering" : "Recover "}
        </button>
      </div>
    </div>
  )
}

export default RecoverWalletModal
