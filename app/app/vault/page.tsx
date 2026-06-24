"use client"
import React from "react"
import { Shield, Lock } from "lucide-react"

export default function VaultPage() {
  return (
    <div className="p-8 max-w-[1200px] mx-auto flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-6 relative">
        <Shield className="w-10 h-10 text-blue-600 dark:text-blue-400" />
        <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-100 dark:bg-green-900/50 rounded-full border-2 border-background flex items-center justify-center">
          <Lock className="w-4 h-4 text-green-600 dark:text-green-400" />
        </div>
      </div>
      <h1 className="text-3xl font-bold text-foreground mb-4">Yield Vaults (Beta)</h1>
      <p className="text-muted-foreground max-w-lg mb-8">
        Deposit idle USDC into tokenized Real World Assets (like US Treasuries) on Stellar to earn 5% APY risk-free.
      </p>
      <div className="p-6 bg-accent/50 border border-border dark:border-white/10 rounded-2xl">
        <p className="text-sm font-semibold text-foreground uppercase tracking-widest">Available to Institutional Clients Soon</p>
      </div>
    </div>
  )
}
