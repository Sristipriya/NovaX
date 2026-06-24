"use client"
import React from "react"
import { Scale, Globe } from "lucide-react"

export default function RegulationsPage() {
  return (
    <div className="p-8 max-w-[1200px] mx-auto space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
          <Scale className="h-6 w-6 text-indigo-500" />
          Regulatory Intelligence
        </h1>
        <p className="text-sm text-muted-foreground mt-1">Live updates on global Web3 compliance frameworks.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-card border border-border dark:border-white/10 rounded-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
            <Globe className="w-4 h-4" /> European Union
          </div>
          <h3 className="text-lg font-bold text-foreground mb-2">MiCA Framework Enforced</h3>
          <p className="text-sm text-muted-foreground">Stablecoin issuers must now hold 1:1 liquid reserves. NovaX USDC (Circle) is fully compliant.</p>
        </div>
        
        <div className="p-6 bg-card border border-border dark:border-white/10 rounded-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-red-600 dark:text-red-400 uppercase tracking-wider mb-2">
            <Globe className="w-4 h-4" /> United States
          </div>
          <h3 className="text-lg font-bold text-foreground mb-2">SEC vs. DeFi Escrows</h3>
          <p className="text-sm text-muted-foreground">Recent rulings classify certain yield-bearing escrows as securities. NovaX legal team is monitoring.</p>
        </div>
      </div>
    </div>
  )
}
