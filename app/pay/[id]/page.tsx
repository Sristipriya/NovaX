import React from 'react'
import { createClient } from '@/lib/supabase/server'
import { QRCodeSVG } from 'qrcode.react'
import { Shield, Lock, Wallet, AlertTriangle } from 'lucide-react'
import { notFound } from 'next/navigation'

export default async function PublicCheckoutPage({ params }: { params: { id: string } }) {
  const supabase = createClient()
  
  // Fetch the link data from Supabase
  const { data: link, error } = await supabase
    .from('payment_links')
    .select('*')
    .eq('link_id', params.id)
    .single()

  if (error || !link) {
    notFound()
  }

  // Generate the SEP-0007 URI
  const memoType = link.private_settlement ? 'hash' : 'text'
  const memo = link.private_settlement ? 'hidden_for_privacy' : encodeURIComponent(link.description || 'Invoice')
  const sep7Uri = `web+stellar:pay?destination=${link.wallet_address}&amount=${link.amount}&memo=${memo}&memo_type=${memoType}`

  return (
    <div className="min-h-screen bg-[#F7F9FC] dark:bg-[#0B1120] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white dark:bg-[#111827] rounded-3xl shadow-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
        
        {/* Header */}
        <div className="bg-blue-600 p-8 text-center text-white">
          <div className="w-12 h-12 bg-white/20 rounded-xl mx-auto flex items-center justify-center mb-4 backdrop-blur-sm">
            <Wallet className="w-6 h-6 text-white" />
          </div>
          <p className="text-sm font-semibold text-blue-100 uppercase tracking-widest mb-1">Pay NovaX Invoice</p>
          <h1 className="text-4xl font-black tracking-tighter">
            {link.amount} <span className="text-xl text-blue-200">XLM</span>
          </h1>
        </div>

        {/* Details */}
        <div className="p-8">
          <div className="bg-gray-50 dark:bg-[#1E293B] rounded-2xl p-5 mb-8 border border-gray-100 dark:border-gray-800">
            <p className="text-xs text-gray-500 mb-1">Description</p>
            <p className="text-sm font-bold text-gray-900 dark:text-white mb-4">{link.description || "No description provided"}</p>
            
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700 flex items-center gap-2">
              {link.private_settlement ? (
                <><Lock className="w-4 h-4 text-blue-500" /><span className="text-xs font-bold text-gray-700 dark:text-gray-300">Private Settlement Active</span></>
              ) : (
                <><Shield className="w-4 h-4 text-green-500" /><span className="text-xs font-bold text-gray-700 dark:text-gray-300">Public Memo</span></>
              )}
            </div>
          </div>

          {/* QR Code */}
          <div className="flex flex-col items-center justify-center mb-8">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 mb-4 inline-block">
              <QRCodeSVG value={sep7Uri} size={200} />
            </div>
            <p className="text-xs text-center text-gray-500 font-bold uppercase tracking-wider">Scan with Lobstr or xBull</p>
          </div>

          <a 
            href={sep7Uri}
            className="block w-full py-4 text-center bg-black dark:bg-white text-white dark:text-black font-bold rounded-2xl shadow-lg hover:opacity-90 transition-opacity"
          >
            Pay with Wallet
          </a>
          
          <p className="text-center text-[10px] text-gray-400 mt-4 flex items-center justify-center gap-1">
            <AlertTriangle className="w-3 h-3" /> Powered by NovaX on Stellar Testnet
          </p>
        </div>
      </div>
    </div>
  )
}
