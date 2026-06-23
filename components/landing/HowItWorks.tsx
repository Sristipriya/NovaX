'use client';
import { Building2, Settings2, Rocket } from 'lucide-react';

const steps = [
  {
    n: '01',
    icon: <Building2 size={28} />,
    title: 'Create your org & workspace',
    desc: 'Sign up, name your organization, pick the Freelancer workspace, and connect your Stellar wallet. Takes under two minutes.',
    tags: ['Organization', 'Workspace', 'Stellar wallet'],
  },
  {
    n: '02',
    icon: <Settings2 size={28} />,
    title: 'Install and configure modules',
    desc: 'Enable Invoices, Escrow, Payout Split, and Analytics. Define your settlement asset (USDC, XLM) and home currency for FX reporting.',
    tags: ['Invoices', 'Escrow', 'Payout splits', 'FX'],
  },
  {
    n: '03',
    icon: <Rocket size={28} />,
    title: 'Run financial flows on Stellar',
    desc: 'Create smart invoices, fund milestone escrow, split payouts to collaborators, and export tax reports — all routed through NovaX.',
    tags: ['Smart invoices', 'Milestone release', 'CSV export'],
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28 bg-navy-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-xl mb-16">
          <p className="text-xs font-semibold text-violet-400 uppercase tracking-widest mb-3">How it works</p>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
            From signup to settlement.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-12 left-[calc(33.33%+1.5rem)] right-[calc(33.33%+1.5rem)] h-px bg-gradient-to-r from-cyan-500/30 via-violet-500/30 to-cyan-500/30" />

          {steps.map((s, i) => (
            <div key={s.n} className="relative">
              <div className="rounded-2xl border border-white/8 bg-navy-800/60 p-7 h-full backdrop-blur-sm hover:border-cyan-500/20 transition-all duration-300">
                {/* Step number */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm ${
                    i === 0 ? 'bg-cyan-500/15 text-cyan-400' :
                    i === 1 ? 'bg-violet-500/15 text-violet-400' :
                    'bg-teal-500/15 text-teal-400'
                  }`}>
                    {s.n}
                  </div>
                  <div className={`p-2 rounded-xl ${
                    i === 0 ? 'bg-cyan-500/10 text-cyan-400' :
                    i === 1 ? 'bg-violet-500/10 text-violet-400' :
                    'bg-teal-500/10 text-teal-400'
                  }`}>
                    {s.icon}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{s.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed mb-5">{s.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {s.tags.map(t => (
                    <span key={t} className="px-2.5 py-1 rounded-full bg-white/5 border border-white/8 text-white/40 text-xs">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
