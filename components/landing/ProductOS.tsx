'use client';
import { Layers, Globe, Bot, BarChart3, Puzzle } from 'lucide-react';

const features = [
  {
    icon: <Layers size={22} />,
    title: 'Kernel & modules',
    desc: 'The NovaX kernel routes between financial modules — invoices, escrow, payout splits, and more. Install only what your org needs.',
    accent: 'cyan',
  },
  {
    icon: <Puzzle size={22} />,
    title: 'Workspaces, not just features',
    desc: 'Opinionated bundles of modules per vertical. Freelancer workspace ships now. Aid/NGO and Marketplace workspaces are next.',
    accent: 'violet',
  },
  {
    icon: <Globe size={22} />,
    title: 'Stellar-native rails',
    desc: 'Every settlement flows through Stellar assets and anchors. Ultra-fast, near-zero fees, global reach — USDC, USDT, and local stablecoins.',
    accent: 'teal',
  },
  {
    icon: <Bot size={22} />,
    title: 'AI Flow Architect',
    desc: 'Describe a financial workflow in plain English. NovaX converts it into a module graph and executes it — no code required.',
    accent: 'violet',
  },
  {
    icon: <BarChart3 size={22} />,
    title: 'Analytics & reporting surface',
    desc: 'Unified view over all flows: invoices, escrows, payouts, and anchor transactions. Export CSV for tax season in one click.',
    accent: 'cyan',
  },
];

const accentMap: Record<string, { border: string; icon: string; glow: string }> = {
  cyan:   { border: 'hover:border-cyan-500/40',   icon: 'bg-cyan-500/15 text-cyan-400',   glow: 'group-hover:shadow-glow-cyan' },
  violet: { border: 'hover:border-violet-500/40', icon: 'bg-violet-500/15 text-violet-400', glow: 'group-hover:shadow-glow-violet' },
  teal:   { border: 'hover:border-teal-500/40',   icon: 'bg-teal-500/15 text-teal-400',   glow: '' },
};

export function ProductOS() {
  return (
    <section id="product" className="py-28 bg-navy-950">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-semibold text-cyan-400 uppercase tracking-widest mb-3">The OS</p>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4">
            Not a tool. An operating system.
          </h2>
          <p className="text-white/50 text-lg leading-relaxed">
            NovaX gives your organization a programmable financial kernel — modular, composable,
            and settled on Stellar&apos;s global rails.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => {
            const a = accentMap[f.accent];
            return (
              <div key={f.title}
                className={`group relative rounded-2xl border border-white/8 bg-navy-800/50 p-6 backdrop-blur-sm transition-all duration-300 ${a.border} ${a.glow} hover:-translate-y-0.5`}>
                <div className={`inline-flex p-2.5 rounded-xl mb-4 ${a.icon}`}>{f.icon}</div>
                <h3 className="text-base font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}

          {/* Span card */}
          <div className="md:col-span-2 lg:col-span-1 rounded-2xl border border-white/8 bg-gradient-to-br from-cyan-500/8 via-navy-800/50 to-violet-500/8 p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-3">Coming soon</p>
              <h3 className="text-base font-semibold text-white mb-2">Visual flow designer</h3>
              <p className="text-sm text-white/50 leading-relaxed">
                Drag-and-drop module graphs. Connect invoice → escrow → payout split → anchor in minutes.
              </p>
            </div>
            <div className="mt-6 flex gap-2">
              <span className="px-2.5 py-1 rounded-full bg-white/5 text-white/30 text-xs">Soroban</span>
              <span className="px-2.5 py-1 rounded-full bg-white/5 text-white/30 text-xs">SEP-24</span>
              <span className="px-2.5 py-1 rounded-full bg-white/5 text-white/30 text-xs">AI</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
