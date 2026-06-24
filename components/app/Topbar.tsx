'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/context/app-context';
import { ChevronDown, LogOut, Settings, User, Bell } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { useWallet } from '@/lib/context/wallet-context';

export function Topbar({ title }: { title?: string }) {
  const { currentOrg, currentWorkspace, profile, signOut } = useApp();
  const { address, balance, connect, disconnect } = useWallet();
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
  };

  const initials = profile?.full_name
    ? profile.full_name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : '?';

  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-white/8 bg-navy-900/40 backdrop-blur-sm shrink-0">
      {/* Left: page title */}
      <div className="flex items-center gap-3">
        {title && <h1 className="text-base font-semibold text-white">{title}</h1>}
        {currentWorkspace && (
          <span className="hidden sm:inline-flex px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-medium">
            {currentWorkspace.type.charAt(0).toUpperCase() + currentWorkspace.type.slice(1)} workspace
          </span>
        )}
      </div>

      {/* Right: org + wallet + user */}
      <div className="flex items-center gap-3">
        
        {/* Wallet connection */}
        {address && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
            <span className="text-xs font-medium text-cyan-400">
              {balance ? `${parseFloat(balance).toFixed(2)} XLM` : '0 XLM'}
            </span>
            <div className="w-px h-3 bg-cyan-500/30 mx-1" />
            <span className="text-xs text-cyan-300/70" title={address}>
              {address.slice(0, 4)}...{address.slice(-4)}
            </span>
          </div>
        )}

        {/* Org name */}
        {currentOrg && (
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/8">
            <span className="text-xs text-white/50">{currentOrg.name}</span>
          </div>
        )}

        {/* Notifications placeholder */}
        <button className="p-2 rounded-lg text-white/40 hover:text-white/70 hover:bg-white/5 transition-colors">
          <Bell size={16} />
        </button>

        {/* User menu */}
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-white/5 transition-colors"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-cyan-500 to-violet-500 flex items-center justify-center text-xs font-bold text-navy-950">
              {initials}
            </div>
            <ChevronDown size={14} className={cn('text-white/40 transition-transform', menuOpen && 'rotate-180')} />
          </button>

          {menuOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
              <div className="absolute right-0 top-full mt-2 w-48 rounded-xl border border-white/10 bg-navy-800 shadow-2xl z-20 overflow-hidden">
                <div className="px-4 py-3 border-b border-white/8">
                  <p className="text-sm font-medium text-white truncate">{profile?.full_name ?? 'User'}</p>
                  <p className="text-xs text-white/40 truncate">{currentOrg?.name}</p>
                </div>
                <div className="py-1">
                  <button onClick={() => { setMenuOpen(false); router.push('/app/settings'); }}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors">
                    <Settings size={14} /> Settings
                  </button>
                  <button onClick={() => { setMenuOpen(false); router.push('/app/settings'); }}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors">
                    <User size={14} /> Profile
                  </button>
                  <div className="border-t border-white/8 mt-1 pt-1">
                    <button onClick={handleSignOut}
                      className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-colors">
                      <LogOut size={14} /> Sign out
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
