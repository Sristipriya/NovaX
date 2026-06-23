'use client';
import Link from 'next/link';
import { Briefcase, Heart, ShoppingBag, ArrowRight, Lock } from 'lucide-react';

const workspaces = [
  {
    icon: <Briefcase size={24} />,
    tag: 'Available now',
    title: 'Freelancer workspace',
    desc: 'The complete financial OS for internet-native freelancers and small agencies working with global clients.',
    modules: ['Smart invoices', 'Milestone escrow', 'Payout splits', 'FX reporting', 'AI Ops Assistant'],
    cta: { label: 'Explore in app', href: '/app', disabled: false },
    accent: 'cyan',
    available: true,
  },
  {
    icon: <Heart size={24} />,
    tag: 'Coming soon',
    title: 'Aid & NGO workspace',
    desc: 'Transparent, auditable aid disbursements. Batch payouts to beneficiaries via Stellar anchors and mobile money.',
    modules: ['Batch disbursements', 'Beneficiary registry', 'Audit trail', 'Anchor on-ramps'],
    cta: { label: 'Join waitlist', href: '#', disabled: true },
    accent: 'violet',
    available: false,
  },
  {
    icon: <ShoppingBag size={24} />,
    tag: 'Coming soon',
    title: 'Marketplace workspace',
    desc: 'Escrow-backed marketplace payments. Seller protection, buyer guarantees, and instant cross-border settlement.',
    modules: ['Marketplace escrow', 'Seller payouts', 'Dispute resolution', 'Multi-currency'],
    cta: { label: 'Join waitlist', href: '#', disabled: true },
    accent: 'teal',
    available: false,
  },
];

const accentBorder: Record<string, string> = {
  cyan:   'border-cyan-500/30 bg-gradient-to-br from-cyan-500/5 to-transparent',
  violet: 'border-violet-500/20 bg-gradient-to-br from-violet-500/5 to-transparent',
  teal:   'border-teal-500/20 bg-gradient-to-br from-teal-500/5 to-transparent',
};
const accentIcon: Record<string, string> = {
  cyan:   'bg-cyan-500/15 text-cyan-400',
  violet: 'bg-violet-500/15 text-violet-400',
  teal:   'bg-teal-500/15 text-teal-400',
};
const accentTag: Record<string, string> = {
  cyan:   'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
  violet: 'bg-violet-500/10 text-violet-400/70 border-violet-500/20',
  teal:   'bg-teal-500/10 text-teal-400/70 border-teal-500/20',
};

export function Workspaces() {
  return (
    <section id="workspaces" className="py-28 bg-navy-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-xl mb-16">
          <p className="text-xs font-semibold text-teal-400 uppercase tracking-widest mb-3">Workspaces</p>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4">
            One OS, many verticals.
          </h2>
          <p className="text-white/50 text-lg">
            Each workspace is an opinionated bundle of modules built for a specific financial use case.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {workspaces.map(ws => (
            <div key={ws.title}
              className={`rounded-2xl border p-7 flex flex-col h-full backdrop-blur-sm ${
                ws.available ? accentBorder[ws.accent] + ' bg-navy-800/60' : 'border-white/8 bg-navy-800/30 opacity-80'
              }`}>
              <div className="flex items-start justify-between mb-5">
                <div className={`p-2.5 rounded-xl ${accentIcon[ws.accent]}`}>{ws.icon}</div>
                <span className={`px-2.5 py-1 rounded-full border text-xs font-medium ${accentTag[ws.accent]}`}>
                  {ws.tag}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{ws.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed mb-5 flex-1">{ws.desc}</p>
              <ul className="space-y-1.5 mb-6">
                {ws.modules.map(m => (
                  <li key={m} className="flex items-center gap-2 text-xs text-white/50">
                    <span className="w-1 h-1 rounded-full bg-white/30" />{m}
                  </li>
                ))}
              </ul>
              {ws.available ? (
                <Link href={ws.cta.href}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-navy-950 font-semibold rounded-xl text-sm transition-all shadow-glow-cyan">
                  {ws.cta.label} <ArrowRight size={14} />
                </Link>
              ) : (
                <button disabled
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/10 text-white/30 rounded-xl text-sm cursor-not-allowed">
                  <Lock size={13} /> {ws.cta.label}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
