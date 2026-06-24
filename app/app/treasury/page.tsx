"use client"
import React, { useEffect, useState } from "react"
import { ArrowUpRight, Copy, ExternalLink, ShieldCheck, Landmark } from "lucide-react"
import { useTheme } from "next-themes"

export default function TreasuryPage() {
  const { theme } = useTheme()
  const isDark = theme === "dark"
  
  const [publicKey, setPublicKey] = useState<string>("")
  const [balance, setBalance] = useState<string>("0.00")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadWallet() {
      try {
        const storedKey = localStorage.getItem('connected_wallet_address')
        if (storedKey) {
          setPublicKey(storedKey)
          
          // Fetch balance from Stellar Testnet Horizon
          const res = await fetch(`https://horizon-testnet.stellar.org/accounts/${storedKey}`)
          if (res.ok) {
            const data = await res.json()
            const nativeBalance = data.balances.find((b: any) => b.asset_type === 'native')
            if (nativeBalance) {
              setBalance(nativeBalance.balance)
            }
          }
        }
      } catch (err) {
        console.error("Failed to load Stellar balance", err)
      } finally {
        setLoading(false)
      }
    }
    
    loadWallet()
  }, [])

  const copyToClipboard = () => {
    navigator.clipboard.writeText(publicKey)
  }

  const cardClass = "bg-card border border-border dark:border-white/10 rounded-2xl p-6 shadow-sm"

  return (
    <div className="p-8 max-w-[1200px] mx-auto space-y-6">
      
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
          <Landmark className="h-6 w-6 text-blue-500" />
          Treasury & Vault
        </h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your corporate treasury, yield vaults, and testnet balances.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Main Balance Card */}
        <div className={`${cardClass} md:col-span-2 relative overflow-hidden`}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          
          <h3 className="text-sm font-medium text-muted-foreground">Available Treasury Balance</h3>
          {loading ? (
            <div className="h-10 w-48 bg-accent animate-pulse rounded mt-2"></div>
          ) : (
            <p className="text-4xl font-bold text-foreground mt-2 tracking-tight">
              {Number(balance).toLocaleString()} <span className="text-xl text-muted-foreground font-medium">XLM</span>
            </p>
          )}

          <div className="mt-8 pt-6 border-t border-border dark:border-white/10">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">On-Chain Identity</h4>
            
            {publicKey ? (
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="font-mono text-sm bg-accent/50 dark:bg-black/40 border border-border dark:border-white/10 px-3 py-2 rounded-lg text-muted-foreground truncate max-w-[400px]">
                  {publicKey}
                </div>
                
                <div className="flex items-center gap-2">
                  <button 
                    onClick={copyToClipboard}
                    className="flex items-center gap-1.5 px-3 py-2 bg-accent hover:bg-accent/80 text-foreground rounded-lg text-sm font-medium transition-colors"
                  >
                    <Copy className="h-3.5 w-3.5" /> Copy
                  </button>
                  
                  <a 
                    href={`https://stellar.expert/explorer/testnet/account/${publicKey}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 hover:bg-blue-100 hover:dark:bg-blue-900/40 rounded-lg text-sm font-medium transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" /> Verify on Explorer
                  </a>
                </div>
              </div>
            ) : (
              <p className="text-sm text-yellow-600">No active wallet found. Please sign out and sign up again to trigger wallet generation.</p>
            )}
          </div>
        </div>

        {/* Security / Info Card */}
        <div className={cardClass}>
          <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-4">
            <ShieldCheck className="h-5 w-5 text-green-600 dark:text-green-400" />
          </div>
          <h3 className="font-semibold text-foreground">Abstracted Security</h3>
          <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
            Your Stellar keys are abstracted. You retain full control of your testnet funds without needing external browser extensions. 
            Transactions are signed securely behind the scenes.
          </p>
        </div>

      </div>
    </div>
  )
}
