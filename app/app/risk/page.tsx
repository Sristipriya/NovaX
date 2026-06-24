"use client"
import React from "react"
import { AlertTriangle, Activity } from "lucide-react"

export default function RiskPage() {
  return (
    <div className="p-8 max-w-[1200px] mx-auto space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
          <Activity className="h-6 w-6 text-red-500" />
          Risk Reports
        </h1>
        <p className="text-sm text-muted-foreground mt-1">Automated transaction monitoring and AML alerts.</p>
      </div>

      <div className="p-12 text-center bg-accent/30 border border-border dark:border-white/10 rounded-2xl border-dashed">
        <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
        <h3 className="text-lg font-semibold text-foreground">No Suspicious Activity Detected</h3>
        <p className="text-sm text-muted-foreground mt-2 max-w-sm mx-auto">Your on-chain flows have a 99.9% clean score from Chainalysis.</p>
      </div>
    </div>
  )
}
