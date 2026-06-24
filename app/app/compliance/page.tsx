import * as React from "react"
import { ShieldCheck } from "lucide-react"

export default function CompliancePage() {
  return (
    <div className="w-full max-w-[1400px] mx-auto text-foreground font-sans">
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight flex items-center gap-3">
          <ShieldCheck className="w-8 h-8 text-emerald-500" /> Compliance (KYB/AML)
        </h2>
        <p className="text-muted-foreground mt-2">Manage autonomous identity verification and sanctions screening.</p>
      </div>

      <div className="border border-border rounded-xl p-8 bg-card flex flex-col items-center justify-center min-h-[400px] text-center">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
          <ShieldCheck className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-semibold mb-2">Compliance Engine Active</h3>
        <p className="text-muted-foreground max-w-md">
          All escrows are automatically checked against global watchlists before settlement. No manual reviews currently required.
        </p>
      </div>
    </div>
  )
}
