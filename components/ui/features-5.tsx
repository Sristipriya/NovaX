import { Activity, ShieldCheck, GitBranch, Zap, CheckCircle2, Circle, ChevronDown, MoreHorizontal, ArrowUpDown, Globe } from 'lucide-react';

export function Features() {
  return (
    <section className="py-16 md:py-32 bg-[#020817] text-white font-sans border-t border-white/10">
      <div className="mx-auto max-w-xl md:max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-5 lg:gap-24">
          
          {/* Left Column */}
          <div className="lg:col-span-2">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
              Built for On-Chain<br/>Settlements
            </h2>
            <p className="text-gray-400 mb-10 text-lg leading-relaxed font-normal">
              NovaX replaces fragmented software with a unified financial protocol. Install or swap core transaction modules seamlessly.
            </p>

            <div className="space-y-0 border-t border-white/10">
              {[
                { icon: <ShieldCheck className="w-5 h-5 text-cyan-400" />, label: "Automated Escrow Vaults" },
                { icon: <Zap className="w-5 h-5 text-violet-400" />, label: "Instant Global Clearing" },
                { icon: <GitBranch className="w-5 h-5 text-teal-400" />, label: "Dynamic Payout Splits" },
                { icon: <Globe className="w-5 h-5 text-gray-300" />, label: "Smart KYB/KYC Compliance" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 py-5 border-b border-white/10">
                  {item.icon}
                  <span className="text-gray-200 font-medium">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Network Activity Dashboard Mockup */}
          <div className="lg:col-span-3">
            <div className="rounded-xl border border-white/10 bg-[#040914] p-6 shadow-2xl overflow-hidden relative">
              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-1 text-white">Network Activity</h3>
                <p className="text-sm text-gray-400">Real-time Soroban smart contract settlements.</p>
              </div>

              <div className="flex items-center justify-between mb-4 gap-4">
                <input 
                  type="text" 
                  placeholder="Filter transaction hashes..." 
                  className="bg-transparent border border-white/10 rounded-md px-3 py-2 text-sm w-full max-w-sm focus:outline-none focus:ring-1 focus:ring-white/20 text-gray-300 placeholder:text-gray-600"
                />
                <button className="flex items-center gap-2 border border-white/10 rounded-md px-3 py-2 text-sm text-gray-300 hover:bg-white/5 transition-colors font-medium">
                  Columns <ChevronDown className="w-4 h-4" />
                </button>
              </div>

              <div className="border border-white/10 rounded-md overflow-hidden text-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-gray-400 bg-transparent">
                      <th className="py-3 px-4 w-12 font-medium"><CheckCircle2 className="w-4 h-4" /></th>
                      <th className="py-3 px-4 font-medium">Module</th>
                      <th className="py-3 px-4 font-medium flex items-center gap-2 cursor-pointer">Wallet <ArrowUpDown className="w-3 h-3" /></th>
                      <th className="py-3 px-4 font-medium text-right">Volume</th>
                      <th className="py-3 px-4 w-12 font-medium"></th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-300">
                    {[
                      { module: "Escrow", wallet: "GCB7...2X9A", amount: "$2,500.00 USDC", checked: false },
                      { module: "Settle", wallet: "GDF4...9M1L", amount: "$1,750.00 USDC", checked: false },
                      { module: "Routing", wallet: "GAH9...3B4Z", amount: "$750.00 USDC", checked: true, highlight: true },
                      { module: "Compliance", wallet: "GBO2...8C1K", amount: "< 0.0001 XLM", checked: false },
                    ].map((row, i) => (
                      <tr key={i} className={`border-b border-white/10 last:border-0 hover:bg-white/[0.04] transition-colors ${row.highlight ? 'bg-white/10' : ''}`}>
                        <td className="py-3 px-4">
                          {row.checked ? <CheckCircle2 className="w-4 h-4 text-cyan-400" /> : <Circle className="w-4 h-4 text-gray-600" />}
                        </td>
                        <td className="py-3 px-4">{row.module}</td>
                        <td className="py-3 px-4 font-mono text-xs">{row.wallet}</td>
                        <td className="py-3 px-4 text-right font-medium">{row.amount}</td>
                        <td className="py-3 px-4 text-right">
                          <MoreHorizontal className="w-4 h-4 text-gray-400 cursor-pointer hover:text-white inline-block" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex items-center justify-between mt-4">
                <div className="text-sm text-gray-400">
                  1 of 4 transaction(s) selected.
                </div>
                <div className="flex gap-2">
                  <button className="border border-white/10 rounded-md px-3 py-1.5 text-sm text-gray-400 hover:bg-white/5 transition-colors disabled:opacity-50">Previous</button>
                  <button className="border border-white/10 rounded-md px-3 py-1.5 text-sm text-gray-400 hover:bg-white/5 transition-colors">Next</button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
