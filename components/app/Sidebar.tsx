'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils/cn';
import {
  LayoutDashboard, FileText, Shield, SplitSquareHorizontal,
  BarChart3, Bot, Settings, ChevronRight, GitBranch, ShieldCheck, FileCheck
} from 'lucide-react';

import { motion } from 'framer-motion';

const nav = [
  { href: '/app',          label: 'Command Center',      icon: LayoutDashboard, exact: true },
  { href: '/app/workflows',label: 'Workflows',           icon: GitBranch },
  { href: '/app/escrow',   label: 'Active Deals',        icon: ShieldCheck },
  { href: '/app/compliance',label:'Compliance (KYB)',    icon: FileCheck },
  { href: '/app/payouts',  label: 'Payout Splits',       icon: SplitSquareHorizontal },
  { href: '/app/analytics',label: 'Analytics',           icon: BarChart3 },
  { href: '/app/assistant',label: 'AI Ops Assistant',    icon: Bot },
  { href: '/app/settings', label: 'Settings',            icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col w-64 shrink-0 border-r border-glass bg-navy-950/80 backdrop-blur-xl relative">
      <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-cyan-500/20 to-transparent" />
      {/* Logo */}
      <div className="h-20 flex items-center px-6 border-b border-glass">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center shadow-glow-cyan group-hover:shadow-glow-violet transition-shadow duration-300">
            <span className="text-navy-950 font-black text-sm">N</span>
          </div>
          <span className="text-white font-bold text-lg tracking-tight font-display">NovaX</span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        <p className="px-3 text-xs font-semibold text-white/30 uppercase tracking-widest mb-3">Workspace</p>
        {nav.map(({ href, label, icon: Icon, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href);
          return (
            <Link key={href} href={href}
              className={cn(
                'relative flex items-center gap-3 px-3 py-3 rounded-2xl text-sm transition-colors duration-200 group',
                active ? 'text-white font-medium' : 'text-white/50 hover:text-white/90 hover:bg-white/5 font-light'
              )}
            >
              {active && (
                <motion.div
                  layoutId="active-nav"
                  className="absolute inset-0 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl shadow-glow-cyan"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <Icon size={18} className={cn('relative z-10 transition-colors', active ? 'text-cyan-400' : 'text-white/40 group-hover:text-white/70')} />
              <span className="relative z-10 flex-1">{label}</span>
              {active && <ChevronRight size={14} className="relative z-10 text-cyan-400/80" />}
            </Link>
          );
        })}
      </nav>

      {/* Workspace badge */}
      <div className="p-5 border-t border-glass">
        <div className="rounded-2xl bg-glass-panel border border-glass p-4 backdrop-blur-md shadow-glass">
          <p className="text-xs text-white/40 mb-1 font-light">Active workspace</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-glow-cyan animate-pulse" />
            <p className="text-sm font-semibold text-white font-display">Freelancer</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
