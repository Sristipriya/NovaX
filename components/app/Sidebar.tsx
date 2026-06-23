'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils/cn';
import {
  LayoutDashboard, FileText, Shield, SplitSquareHorizontal,
  BarChart3, Bot, Settings, ChevronRight
} from 'lucide-react';

const nav = [
  { href: '/app',          label: 'Overview',           icon: LayoutDashboard,        exact: true },
  { href: '/app/invoices', label: 'Invoices',            icon: FileText },
  { href: '/app/escrow',   label: 'Escrow & Milestones', icon: Shield },
  { href: '/app/payouts',  label: 'Payout Splits',       icon: SplitSquareHorizontal },
  { href: '/app/analytics',label: 'Analytics',           icon: BarChart3 },
  { href: '/app/assistant',label: 'AI Ops Assistant',    icon: Bot },
  { href: '/app/settings', label: 'Settings',            icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col w-60 shrink-0 border-r border-white/8 bg-navy-900/60 backdrop-blur-sm">
      {/* Logo */}
      <div className="h-16 flex items-center px-5 border-b border-white/8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center shadow-glow-cyan">
            <span className="text-navy-950 font-black text-xs">N</span>
          </div>
          <span className="text-white font-bold text-base tracking-tight">NovaX</span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {nav.map(({ href, label, icon: Icon, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href);
          return (
            <Link key={href} href={href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group',
                active
                  ? 'bg-cyan-500/12 text-cyan-400 border border-cyan-500/20'
                  : 'text-white/50 hover:text-white/80 hover:bg-white/5'
              )}
            >
              <Icon size={16} className={active ? 'text-cyan-400' : 'text-white/40 group-hover:text-white/60'} />
              <span className="flex-1">{label}</span>
              {active && <ChevronRight size={12} className="text-cyan-400/60" />}
            </Link>
          );
        })}
      </nav>

      {/* Workspace badge */}
      <div className="px-4 py-4 border-t border-white/8">
        <div className="rounded-xl bg-cyan-500/8 border border-cyan-500/15 px-3 py-2.5">
          <p className="text-xs text-white/30 mb-0.5">Active workspace</p>
          <p className="text-xs font-semibold text-cyan-400">Freelancer</p>
        </div>
      </div>
    </aside>
  );
}
