"use client"
import React from "react"
import { ArrowLeftRight, Building2 } from "lucide-react"

export default function BridgePage() {
  return (
    <div className="p-8 max-w-[1200px] mx-auto flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="w-20 h-20 bg-violet-100 dark:bg-violet-900/30 rounded-full flex items-center justify-center mb-6">
        <ArrowLeftRight className="w-10 h-10 text-violet-600 dark:text-violet-400" />
      </div>
      <h1 className="text-3xl font-bold text-foreground mb-4">Fiat-to-Crypto Bridge</h1>
      <p className="text-muted-foreground max-w-lg mb-8">
        Direct integration with MoneyGram Access. On-ramp from your USD bank account directly into Stellar USDC without touching a centralized exchange.
      </p>
      <button className="px-6 py-3 bg-foreground text-background rounded-xl font-semibold opacity-50 cursor-not-allowed">
        Integration Pending API Approval
      </button>
    </div>
  )
}
