"use client"
import React, { useState } from 'react'
import { GlobeLock } from "lucide-react"
import Link from 'next/link'
import { Button } from '../ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import RecoverWalletModal from "@/components/RecoverWalletModal"

const Landingpage = () => {
    const [isRecoverOpen, setIsRecoverOpen] = useState(false)
    console.log("langin page rendered")

  console.log("Landingpage rendered, isRecoverOpen:", isRecoverOpen)

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white px-4 font-sans selection:bg-zinc-700">
      {/* Icon/Logo Area */}
      <div className="mb-8">
        <div className="p-5 border-[1px] border-zinc-800 rounded-full bg-zinc-950/50 shadow-2xl">
          <GlobeLock size={48} strokeWidth={1.5} className="text-zinc-100" />
        </div>
      </div>

      {/* Heading Section */}
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Welcome to Dgrecover
        </h1>

        <p className="text-zinc-400 max-w-sm mx-auto text-lg leading-snug">
          You’ll use this account to manage and access <br />
          <span className="text-white font-medium">Solana</span> wallets{" "}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-4 w-full max-w-[380px] mb-6">
        <button
          className="w-full bg-zinc-100 text-black font-semibold py-3.5 px-6 rounded-xl 
                     hover:bg-white active:scale-[0.98] transition-all duration-200 text-base"
        >
          Create a new account
        </button>
      </div>

      <Dialog open={isRecoverOpen} onOpenChange={setIsRecoverOpen}>
        <DialogTrigger asChild>
          <button
            className="w-full bg-zinc-900/40 border border-zinc-800 text-zinc-100 font-semibold 
                     py-3.5 px-6 rounded-xl hover:bg-zinc-800/60 active:scale-[0.98] 
                     transition-all duration-200 text-base max-w-[380px]"
          >
            Recover existing wallets
          </button>
        </DialogTrigger>
        <DialogContent className="bg-black border-gray-600 text-white sm:max-w-sm">
          <RecoverWalletModal onClose={() => setIsRecoverOpen(false)} />
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer className="absolute bottom-10 text-zinc-500 text-xs tracking-wide">
        Designed and Developed by{" "}
        <a href="https://www.linkedin.com/in/abishkar-dhenga/" target="/">
          <span className="text-zinc-300 font-semibold">Abishkar dhenga</span>
        </a>
      </footer>
    </div>
  )
}

export default Landingpage
