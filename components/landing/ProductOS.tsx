'use client';
import { Layers, Globe, Bot, BarChart3, Puzzle } from 'lucide-react';

import { motion } from 'framer-motion';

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

const containerVar = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};
const itemVar = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export function ProductOS() {
  return (
    <section id="product" className="py-32 bg-navy-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/10 via-navy-950 to-navy-950 pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6 }}
          className="max-w-2xl mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-4 border border-cyan-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            The OS
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
            Not a tool. <span className="text-white/40">An operating system.</span>
          </h2>
          <p className="text-white/60 text-lg md:text-xl font-light leading-relaxed">
            NovaX gives your organization a programmable financial kernel — modular, composable,
            and settled on Stellar&apos;s global rails.
          </p>
        </motion.div>

        {/* Feature grid */}
        <motion.div 
          variants={containerVar} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((f) => {
            const a = accentMap[f.accent];
            return (
              <motion.div variants={itemVar} key={f.title}
                className={`group relative rounded-3xl border border-glass bg-glass-panel p-8 backdrop-blur-md transition-all duration-300 ${a.border} ${a.glow} hover:-translate-y-1 hover:bg-white/5`}>
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-300 pointer-events-none" />
                <div className={`inline-flex p-3 rounded-2xl mb-6 shadow-glass ${a.icon}`}>{f.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{f.title}</h3>
                <p className="text-base text-white/60 leading-relaxed font-light">{f.desc}</p>
              </motion.div>
            );
          })}

          {/* Span card */}
          <motion.div variants={itemVar} className="md:col-span-2 lg:col-span-1 rounded-3xl border border-glass bg-gradient-to-br from-cyan-500/10 via-glass-panel to-violet-500/10 p-8 backdrop-blur-md flex flex-col justify-between group hover:-translate-y-1 transition-transform duration-300 shadow-glass">
            <div>
              <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">Coming soon</p>
              <h3 className="text-xl font-bold text-white mb-3">Visual flow designer</h3>
              <p className="text-base text-white/60 leading-relaxed font-light">
                Drag-and-drop module graphs. Connect invoice → escrow → payout split → anchor in minutes.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              <span className="px-3 py-1.5 rounded-lg bg-white/5 text-white/50 text-xs font-medium border border-white/5">Soroban</span>
              <span className="px-3 py-1.5 rounded-lg bg-white/5 text-white/50 text-xs font-medium border border-white/5">SEP-24</span>
              <span className="px-3 py-1.5 rounded-lg bg-white/5 text-white/50 text-xs font-medium border border-white/5">AI</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
