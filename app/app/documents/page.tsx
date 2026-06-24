"use client"
import React from "react"
import { FileText, Upload } from "lucide-react"

export default function DocumentsPage() {
  return (
    <div className="p-8 max-w-[1200px] mx-auto space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
          <FileText className="h-6 w-6 text-amber-500" />
          Document Vault
        </h1>
        <p className="text-sm text-muted-foreground mt-1">End-to-end encrypted storage for KYC/KYB docs and Master Service Agreements.</p>
      </div>

      <div className="p-12 text-center bg-accent/30 border border-border dark:border-white/10 rounded-2xl border-dashed hover:bg-accent/50 transition-colors cursor-pointer group">
        <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4 group-hover:text-amber-500 transition-colors" />
        <h3 className="text-lg font-semibold text-foreground">Upload Document</h3>
        <p className="text-sm text-muted-foreground mt-2">Drag & drop PDF, JPG, or PNG</p>
      </div>
    </div>
  )
}
