"use client"
import React, { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { QRCodeSVG } from "qrcode.react"
import { CheckCircle2, Copy, Shield, ShieldCheck, Wallet, ArrowRight, Lock } from "lucide-react"

export default function CheckoutPage({ params }: { params: { linkId: string } }) {
  const searchParams = useSearchParams()
  const title = searchParams.get("title") || "NovaX Invoice"
  const amount = searchParams.get("amount") || "0.00"
  const dest = searchParams.get("dest") || ""
  const isPrivate = searchParams.get("priv") === "true"

  const [copied, setCopied] = useState(false)
  const [memo, setMemo] = useState("")

  useEffect(() => {
    // If private, generate a mock SHA-256 hash representing the encrypted invoice
    if (isPrivate) {
      const mockHash = Array.from({length: 64}, () => Math.floor(Math.random() * 16).toString(16)).join('')
      setMemo(mockHash)
    } else {
      setMemo(title)
    }
  }, [isPrivate, title])

  // SEP-0007 standard URI for Stellar wallets
  const sep7Uri = `web+stellar:pay?destination=${dest}&amount=${amount}&memo=${encodeURIComponent(memo)}&memo_type=${isPrivate ? 'hash' : 'text'}`

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-[#F7F9FC] dark:bg-[#0B1120] flex flex-col">
      {/* Top Bar */}
      <header className="p-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
            <span className="text-white font-black text-sm">N</span>
          </div>
          <span className="font-bold text-foreground">NovaX Checkout</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground bg-black/5 dark:bg-white/5 px-3 py-1.5 rounded-full">
          <ShieldCheck className="w-4 h-4 text-green-500" /> Secure Payment
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-[1000px] grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 bg-white dark:bg-[#111827] rounded-3xl shadow-2xl shadow-blue-900/5 dark:shadow-none overflow-hidden border border-black/5 dark:border-white/5">
          
          {/* Left Column: Invoice Details */}
          <div className="p-8 md:p-12 bg-gray-50/50 dark:bg-black/20 border-r border-black/5 dark:border-white/5">
            <div className="mb-12">
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Payment Request</p>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">{title}</h1>
            </div>

            <div className="space-y-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Amount Due</p>
                <p className="text-5xl font-black text-foreground tracking-tighter">
                  {Number(amount).toLocaleString()} <span className="text-2xl text-muted-foreground font-semibold tracking-normal">XLM</span>
                </p>
                <p className="text-sm text-muted-foreground mt-2 font-medium flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-500" /> Settles instantly on Stellar
                </p>
              </div>

              <div className="pt-6 border-t border-black/5 dark:border-white/5">
                <div className="flex items-start gap-4">
                  {isPrivate ? (
                    <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center shrink-0">
                      <Lock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center shrink-0">
                      <Shield className="w-5 h-5 text-gray-500" />
                    </div>
                  )}
                  <div>
                    <h3 className="font-semibold text-foreground">{isPrivate ? "Private Settlement Enabled" : "Public Memo"}</h3>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                      {isPrivate 
                        ? "The details of this invoice will remain hidden. Only a cryptographic hash will be visible on the blockchain, ensuring your business privacy." 
                        : "The title of this invoice will be stamped publicly on the Stellar blockchain memo."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Payment Actions */}
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <div className="text-center mb-8">
              <h2 className="text-xl font-bold text-foreground">Pay with a Wallet app</h2>
              <p className="text-sm text-muted-foreground mt-2">Scan with Lobstr, xBull, or Freighter mobile.</p>
            </div>

            {/* QR Code Container */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 mx-auto w-fit mb-8 relative group cursor-pointer transition-transform hover:scale-105">
              <QRCodeSVG 
                value={sep7Uri} 
                size={220} 
                level="Q"
                includeMargin={false}
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-black/50 backdrop-blur-sm rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white font-medium">
                <Wallet className="w-8 h-8 mb-2" />
                <p>Click to Open Wallet</p>
              </div>
              {/* Click overlay for desktop wallets */}
              <a href={sep7Uri} className="absolute inset-0 z-10" aria-label="Open Stellar Wallet" />
            </div>

            {/* Manual Payment Details */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex-1 h-px bg-border" />
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Or pay manually</span>
                <div className="flex-1 h-px bg-border" />
              </div>

              <div className="space-y-3">
                <button 
                  onClick={() => handleCopy(dest)}
                  className="w-full p-4 rounded-xl border border-border dark:border-white/10 bg-accent/30 hover:bg-accent/50 transition-colors text-left flex items-center justify-between group"
                >
                  <div className="overflow-hidden pr-4">
                    <p className="text-xs text-muted-foreground font-medium mb-1">Destination Address</p>
                    <p className="font-mono text-sm text-foreground truncate">{dest}</p>
                  </div>
                  <Copy className="w-5 h-5 text-muted-foreground group-hover:text-foreground shrink-0" />
                </button>

                <button 
                  onClick={() => handleCopy(memo)}
                  className="w-full p-4 rounded-xl border border-border dark:border-white/10 bg-accent/30 hover:bg-accent/50 transition-colors text-left flex items-center justify-between group"
                >
                  <div className="overflow-hidden pr-4">
                    <p className="text-xs text-muted-foreground font-medium mb-1">Memo ({isPrivate ? 'Hash' : 'Text'}) — <span className="text-red-500">Required</span></p>
                    <p className="font-mono text-sm text-foreground truncate">{memo}</p>
                  </div>
                  <Copy className="w-5 h-5 text-muted-foreground group-hover:text-foreground shrink-0" />
                </button>
              </div>
            </div>

            {copied && (
              <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-6 py-3 rounded-full text-sm font-medium flex items-center gap-2 shadow-2xl animate-in slide-in-from-bottom-4">
                <CheckCircle2 className="w-4 h-4 text-green-400" /> Copied to clipboard!
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
