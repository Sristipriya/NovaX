"use client"
import React, { useState, useEffect } from "react"
import { ExternalLink, ChevronDown, User, Calendar, Wallet, QrCode, Building2, CreditCard, Shield, Lock, Link as LinkIcon, AlertTriangle, CheckCircle2, RotateCcw, ScanLine, DollarSign } from "lucide-react"
import { QRCodeSVG } from "qrcode.react"
import { fetchAccountBalance, fetchRecentTransactions } from "@/lib/stellar/client"

export default function PaymentsPage() {
  const [activeTab, setActiveTab] = useState("links")

  // Payment Link State
  const [amount, setAmount] = useState("10")
  const [description, setDescription] = useState("")
  const [privateSettlement, setPrivateSettlement] = useState(false)
  const [activeMethod, setActiveMethod] = useState("wallet")
  const [generatedLink, setGeneratedLink] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)

  // Live Stellar State
  const [balance, setBalance] = useState("0.00")
  const [transactions, setTransactions] = useState<any[]>([])
  const [isLoadingLive, setIsLoadingLive] = useState(true)

  // POS State
  const [posAmount, setPosAmount] = useState("0")
  const [posMemo, setPosMemo] = useState("In-store purchase")

  const DEMO_TESTNET_KEY = "GDN2RMWHNYYNNFYYQZ4T7JOSYYZODW376QO6JZZG2KFXPBN7O4ZOY6A3" // Fallback account for demo

  useEffect(() => {
    async function loadLiveData() {
      setIsLoadingLive(true)
      const publicKey = localStorage.getItem('connected_wallet_address') || DEMO_TESTNET_KEY
      
      const [liveBalance, liveTxs] = await Promise.all([
        fetchAccountBalance(publicKey),
        fetchRecentTransactions(publicKey)
      ])
      
      setBalance(liveBalance)
      setTransactions(liveTxs)
      setIsLoadingLive(false)
    }
    loadLiveData()
  }, [])

  const handleCreateLink = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsGenerating(true)
    try {
      const publicKey = localStorage.getItem('connected_wallet_address') || DEMO_TESTNET_KEY
      const res = await fetch('/api/links', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: amount,
          description: description,
          private_settlement: privateSettlement,
          wallet_address: publicKey
        })
      })
      const json = await res.json()
      if (json.success && json.data?.link_id) {
        setGeneratedLink(`${window.location.origin}/pay/${json.data.link_id}`)
      } else {
        console.error("Failed to create link:", json.error)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setIsGenerating(false)
    }
  }

  const copyLink = () => {
    navigator.clipboard.writeText(generatedLink)
  }

  // POS URI Generation
  const dest = localStorage.getItem('connected_wallet_address') || DEMO_TESTNET_KEY
  const posUri = `web+stellar:pay?destination=${dest}&amount=${posAmount}&memo=${encodeURIComponent(posMemo)}&memo_type=text`

  return (
    <div className="min-h-screen bg-[#F9FAFB] dark:bg-[#0B1120] pb-24">
      
      {/* Top Banner */}
      <div className="w-full bg-[#FFFBEB] dark:bg-yellow-900/20 border-b border-[#FEF3C7] dark:border-yellow-900/50 py-2.5 px-4 text-center">
        <p className="text-xs font-medium text-[#B45309] dark:text-yellow-500">
          Private settlement and on-chain commitments are live on Stellar testnet. Not audited — do not use with real funds.
        </p>
      </div>

      <div className="max-w-[1600px] mx-auto w-full p-6 xl:p-10">
        
        {/* Navigation Tabs */}
        <div className="flex items-center gap-6 border-b border-gray-200 dark:border-gray-800 mb-8">
          <button 
            onClick={() => setActiveTab("links")}
            className={`pb-4 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${activeTab === "links" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-white"}`}
          >
            <LinkIcon className="w-4 h-4" /> Payment Links
          </button>
          <button 
            onClick={() => setActiveTab("pos")}
            className={`pb-4 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${activeTab === "pos" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-white"}`}
          >
            <ScanLine className="w-4 h-4" /> Point of Sale (QR)
          </button>
          <button 
            onClick={() => setActiveTab("subscriptions")}
            className={`pb-4 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${activeTab === "subscriptions" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-white"}`}
          >
            <RotateCcw className="w-4 h-4" /> Subscriptions
          </button>
        </div>

        {/* TAB 1: PAYMENT LINKS */}
        {activeTab === "links" && (
          <div className="flex flex-col xl:flex-row gap-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="flex-1">
              <div className="max-w-[1000px]">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Create a Payment Link</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Collect payments in USDC or XLM on Stellar. Funds settle to your global pool with memo attribution.</p>
                  </div>
                  {generatedLink && (
                    <a href={generatedLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-lg">
                      Preview Payment Page <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>

                <form onSubmit={handleCreateLink}>
                  <div className="bg-white dark:bg-[#111827] rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-2">
                      <div className="p-8 border-b md:border-b-0 md:border-r border-gray-100 dark:border-gray-800 space-y-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Amount</label>
                          <div className="flex rounded-lg border border-gray-200 dark:border-gray-700 focus-within:ring-2 ring-blue-500/20 bg-gray-50 dark:bg-[#1E293B]">
                            <input 
                              type="number" 
                              value={amount}
                              onChange={(e) => setAmount(e.target.value)}
                              required
                              className="flex-1 bg-transparent px-4 py-2.5 text-gray-900 dark:text-white outline-none w-full"
                            />
                            <div className="flex items-center gap-2 px-4 border-l border-gray-200 dark:border-gray-700 cursor-pointer">
                              <span className="text-sm font-bold text-gray-700 dark:text-gray-300">XLM</span>
                              <ChevronDown className="w-4 h-4 text-gray-400" />
                            </div>
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between mb-1.5">
                            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Description <span className="text-gray-400 font-normal">(optional)</span></label>
                            <span className="text-xs text-gray-400">{description.length}/140</span>
                          </div>
                          <input 
                            type="text" 
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="e.g. Website design milestone 1"
                            maxLength={140}
                            required
                            className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#1E293B] px-4 py-2.5 text-gray-900 dark:text-white outline-none focus:ring-2 ring-blue-500/20 placeholder:text-gray-400"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Customer <span className="text-gray-400 font-normal">(optional)</span></label>
                          <div className="relative">
                            <input 
                              type="text" 
                              placeholder="Enter name, email or wallet address"
                              className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#1E293B] px-4 py-2.5 text-gray-900 dark:text-white outline-none focus:ring-2 ring-blue-500/20 placeholder:text-gray-400"
                            />
                            <User className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Payment Link Expiry</label>
                          <div className="flex items-center justify-between rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#1E293B] px-4 py-2.5 cursor-pointer">
                            <span className="text-gray-900 dark:text-white text-sm">30 days</span>
                            <div className="flex items-center gap-2 text-gray-400">
                              <Calendar className="w-4 h-4" />
                              <ChevronDown className="w-4 h-4" />
                            </div>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Metadata <span className="text-gray-400 font-normal">(optional)</span></label>
                          <input 
                            type="text" 
                            placeholder="Add order ID, project ID, or any reference"
                            className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#1E293B] px-4 py-2.5 text-gray-900 dark:text-white outline-none focus:ring-2 ring-blue-500/20 placeholder:text-gray-400 text-sm"
                          />
                        </div>
                      </div>

                      <div className="p-8 bg-gray-50/50 dark:bg-[#111827] space-y-6">
                        <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4">Settlement & Privacy</h3>
                        
                        <div className="rounded-xl border border-gray-200 dark:border-gray-700 p-4 bg-white dark:bg-[#1E293B] flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full border border-gray-200 dark:border-gray-600 flex items-center justify-center bg-gray-50 dark:bg-[#0F172A]">
                              <span className="text-xs font-bold text-gray-700 dark:text-gray-300">S</span>
                            </div>
                            <div>
                              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-0.5">Settlement Rail</p>
                              <p className="text-sm font-bold text-gray-900 dark:text-white">Stellar - XLM</p>
                            </div>
                          </div>
                          <span className="px-2 py-1 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 text-[10px] font-bold rounded">Active</span>
                        </div>

                        <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1E293B] overflow-hidden">
                          <div className="p-4 flex items-start justify-between">
                            <div className="pr-6">
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="text-sm font-bold text-gray-900 dark:text-white">Private Settlement</h4>
                                <span className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 text-[10px] font-bold text-gray-500 rounded">BETA</span>
                                <span className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 text-[10px] font-bold text-gray-500 rounded">TESTNET</span>
                              </div>
                              <p className="text-xs text-gray-500 leading-relaxed mt-1.5">
                                Default checkout preview with hash-memo privacy + PoolManager commitments.
                              </p>
                            </div>
                            <button 
                              type="button"
                              onClick={() => setPrivateSettlement(!privateSettlement)}
                              className={`shrink-0 w-10 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${privateSettlement ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-700'}`}
                            >
                              <div className={`bg-white w-4 h-4 rounded-full shadow-sm transform transition-transform ${privateSettlement ? 'translate-x-4' : 'translate-x-0'}`} />
                            </button>
                          </div>
                          
                          <div className="px-4 py-2.5 bg-blue-50/50 dark:bg-blue-900/10 border-t border-gray-100 dark:border-gray-800 flex items-center gap-2">
                            <Shield className="w-3.5 h-3.5 text-blue-500" />
                            <p className="text-xs text-blue-600 dark:text-blue-400">Test commitments in Secure Vault. Not audited.</p>
                          </div>
                        </div>

                        <div className="pt-2">
                          <p className="text-xs text-gray-500 mb-3 font-medium">Settles to global pool - attributed to your workspace via memo</p>
                          <div className="rounded-xl border border-gray-200 dark:border-gray-700 p-4 bg-white dark:bg-[#1E293B] flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                                <Wallet className="w-4 h-4" />
                              </div>
                              <div>
                                <p className="text-sm font-bold text-gray-900 dark:text-white">Live Vault</p>
                                <p className="text-[10px] text-gray-500 uppercase tracking-wider">Available Balance</p>
                              </div>
                            </div>
                            <div className="text-right">
                              {isLoadingLive ? (
                                <div className="h-4 w-16 bg-gray-200 dark:bg-gray-700 animate-pulse rounded mb-1 inline-block" />
                              ) : (
                                <p className="text-sm font-bold text-gray-900 dark:text-white">{balance} <span className="font-normal text-gray-500 text-xs">XLM</span></p>
                              )}
                              <p className="text-[10px] text-gray-400 uppercase tracking-wider mt-0.5">On-chain (Settled)</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-gray-100 dark:border-gray-800 p-8 bg-white dark:bg-[#111827]">
                      <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-1">Payment Methods</h3>
                      <p className="text-xs text-gray-500 mb-4">Select how your customers can pay</p>
                      
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <div 
                          onClick={() => setActiveMethod("wallet")}
                          className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all ${activeMethod === "wallet" ? "border-blue-600 bg-blue-50/50 dark:bg-blue-900/10" : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"}`}
                        >
                          {activeMethod === "wallet" && <div className="absolute top-3 right-3 w-4 h-4 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold">✓</div>}
                          <Wallet className={`w-5 h-5 mb-2 ${activeMethod === "wallet" ? "text-blue-600" : "text-gray-400"}`} />
                          <p className="text-sm font-bold text-gray-900 dark:text-white">Wallet</p>
                          <p className="text-[10px] text-gray-500">USDC on Stellar</p>
                        </div>
                        <div 
                          onClick={() => setActiveMethod("qr")}
                          className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all ${activeMethod === "qr" ? "border-blue-600 bg-blue-50/50 dark:bg-blue-900/10" : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"}`}
                        >
                          {activeMethod === "qr" && <div className="absolute top-3 right-3 w-4 h-4 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold">✓</div>}
                          <QrCode className={`w-5 h-5 mb-2 ${activeMethod === "qr" ? "text-blue-600" : "text-gray-400"}`} />
                          <p className="text-sm font-bold text-gray-900 dark:text-white">QR Code</p>
                          <p className="text-[10px] text-gray-500">Instant payment</p>
                        </div>
                        <div 
                          onClick={() => setActiveMethod("onramp")}
                          className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all ${activeMethod === "onramp" ? "border-blue-600 bg-blue-50/50 dark:bg-blue-900/10" : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"}`}
                        >
                          {activeMethod === "onramp" && <div className="absolute top-3 right-3 w-4 h-4 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold">✓</div>}
                          <Building2 className={`w-5 h-5 mb-2 ${activeMethod === "onramp" ? "text-blue-600" : "text-gray-400"}`} />
                          <p className="text-sm font-bold text-gray-900 dark:text-white">On-Ramp</p>
                          <p className="text-[10px] text-gray-500">MoneyGram partner</p>
                        </div>
                        <div className="relative p-4 rounded-xl border-2 border-dashed border-gray-200 dark:border-gray-700 opacity-50 cursor-not-allowed">
                          <CreditCard className="w-5 h-5 mb-2 text-gray-400" />
                          <p className="text-sm font-bold text-gray-900 dark:text-white">Card</p>
                          <p className="text-[10px] text-gray-500">Coming soon</p>
                        </div>
                      </div>

                      <div className="mt-8 flex justify-end">
                        <button 
                          type="submit"
                          disabled={isGenerating}
                          className="px-8 py-2.5 bg-black dark:bg-white text-white dark:text-black font-bold rounded-lg shadow-md hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center gap-2"
                        >
                          {isGenerating ? "Connecting to Supabase..." : "Create Live Payment Link"}
                        </button>
                      </div>
                    </div>
                  </div>
                </form>

                {generatedLink && (
                  <div className="p-6 bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-900/50 rounded-xl animate-in fade-in slide-in-from-bottom-4 mb-8">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/50 flex items-center justify-center">
                        <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-green-700 dark:text-green-400">Database Entry Created</h3>
                        <p className="text-sm text-green-600 dark:text-green-500">Link saved to Supabase. Checkout page is live.</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row items-center gap-3">
                      <input value={generatedLink} readOnly className="flex-1 w-full bg-white dark:bg-black/40 border border-green-200 dark:border-green-900/50 rounded-lg p-3 font-mono text-sm text-foreground outline-none" />
                      <button onClick={copyLink} className="w-full sm:w-auto px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg transition-colors">
                        Copy Link
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Sidebar: Analytics */}
            <div className="w-full xl:w-[380px] bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-800 rounded-2xl p-8 flex flex-col gap-8 shrink-0 h-fit shadow-sm sticky top-8">
              {/* Treasury Vault Mini */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white">Treasury Vault</h3>
                  <span className="text-xs font-semibold text-blue-600 cursor-pointer hover:underline">View all</span>
                </div>
                {isLoadingLive ? (
                  <div className="h-8 w-24 bg-gray-200 dark:bg-gray-700 animate-pulse rounded mb-1" />
                ) : (
                  <p className="text-2xl font-black text-gray-900 dark:text-white tracking-tight mb-1">
                    {balance} <span className="text-sm font-normal text-gray-500">XLM</span>
                  </p>
                )}
                <p className="text-xs text-gray-400 mb-6 flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Live on Stellar Testnet</p>
                
                <button className="w-full py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#1E293B] transition-colors">
                  Withdraw / Redeem
                </button>
              </div>

              <hr className="border-gray-100 dark:border-gray-800" />

              {/* Transactions List */}
              <div className="flex-1">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4">Live Transactions</h3>
                
                <div className="space-y-5">
                  {isLoadingLive ? (
                    <div className="space-y-4">
                      {[1,2,3].map(i => (
                        <div key={i} className="flex gap-3 animate-pulse">
                          <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 shrink-0" />
                          <div className="flex-1 space-y-2">
                            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full" />
                            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : transactions.length > 0 ? (
                    transactions.map((tx: any) => (
                      <div key={tx.id} className="flex gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${tx.isIncoming ? 'bg-green-50 border-green-100 text-green-600 dark:bg-green-900/20 dark:border-green-800' : 'bg-gray-50 border-gray-100 text-gray-500 dark:bg-[#1E293B] dark:border-gray-700'}`}>
                          {tx.isIncoming ? <CheckCircle2 className="w-3.5 h-3.5" /> : <LinkIcon className="w-3.5 h-3.5" />}
                        </div>
                        <div className="flex-1 overflow-hidden">
                          <div className="flex justify-between items-start mb-0.5">
                            <p className="text-sm font-bold text-gray-900 dark:text-white truncate pr-2">
                              {tx.isIncoming ? 'Payment Received' : 'Payment Sent'}
                            </p>
                            <p className={`text-sm font-bold shrink-0 ${tx.isIncoming ? 'text-green-600 dark:text-green-400' : 'text-gray-900 dark:text-white'}`}>
                              {tx.isIncoming ? '+' : '-'}{parseFloat(tx.amount).toFixed(2)} {tx.asset}
                            </p>
                          </div>
                          <div className="flex justify-between items-center">
                            <p className="text-[10px] text-gray-400 uppercase tracking-wider">{new Date(tx.created_at).toLocaleDateString()}</p>
                            <span className="text-[10px] font-bold text-green-600 dark:text-green-500">Settled</span>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500 text-center py-4">No recent transactions found.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: POINT OF SALE */}
        {activeTab === "pos" && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-black text-gray-900 dark:text-white">Point of Sale</h2>
              <p className="text-gray-500 mt-2">Hardware-free instant checkout. Ask customer to scan.</p>
            </div>

            <div className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-800 rounded-3xl p-8 shadow-2xl max-w-md w-full flex flex-col items-center">
              
              <div className="w-full mb-8">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block text-center">Enter Amount (XLM)</label>
                <input 
                  type="number"
                  value={posAmount}
                  onChange={(e) => setPosAmount(e.target.value)}
                  className="w-full text-5xl font-black text-center text-gray-900 dark:text-white bg-transparent outline-none placeholder:text-gray-300 dark:placeholder:text-gray-700 border-b-2 border-gray-100 dark:border-gray-800 pb-2 focus:border-blue-500 transition-colors"
                  placeholder="0.00"
                />
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6 relative">
                {posAmount === "0" || posAmount === "" ? (
                  <div className="w-[240px] h-[240px] bg-gray-50 dark:bg-gray-100 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-200">
                    <p className="text-sm font-bold text-gray-400">Enter amount to generate QR</p>
                  </div>
                ) : (
                  <div className="animate-in zoom-in duration-300">
                    <QRCodeSVG value={posUri} size={240} />
                  </div>
                )}
              </div>

              <input 
                type="text"
                value={posMemo}
                onChange={(e) => setPosMemo(e.target.value)}
                className="w-full text-center text-sm font-medium text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-[#1E293B] rounded-lg py-3 px-4 outline-none border border-transparent focus:border-blue-500 transition-colors"
                placeholder="Add a note (e.g. Coffee)"
              />
              
              <div className="mt-8 flex items-center gap-2 text-xs font-bold text-green-600 bg-green-50 dark:bg-green-900/20 px-4 py-2 rounded-full">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Listening for payment...
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SUBSCRIPTIONS */}
        {activeTab === "subscriptions" && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Recurring Billing</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Automated USDC/XLM collection with smart retries and customer notifications.</p>
              </div>
              <button className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-md transition-colors">
                Create New Plan
              </button>
            </div>

            <div className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-100 dark:border-gray-800 grid grid-cols-4 gap-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                <div>Plan Name</div>
                <div>Amount</div>
                <div>Billing Cycle</div>
                <div className="text-right">Active Subscribers</div>
              </div>
              
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                <div className="p-6 grid grid-cols-4 gap-4 items-center hover:bg-gray-50 dark:hover:bg-[#1E293B] transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
                      <RotateCcw className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 dark:text-white">Pro Membership</p>
                      <p className="text-xs text-gray-500 mt-0.5">ID: plan_xyz123</p>
                    </div>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white">50.00 USDC</p>
                  </div>
                  <div>
                    <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs font-bold rounded">Monthly</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900 dark:text-white text-lg">124</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}
