'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils/cn';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'Product', href: '#product' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Workspaces', href: '#workspaces' },
  { label: 'Docs', href: '/docs' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <header className={cn(
      'fixed top-0 inset-x-0 z-50 transition-all duration-300',
      scrolled ? 'bg-navy-950/90 backdrop-blur-md border-b border-white/8 shadow-lg' : 'bg-transparent'
    )}>
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center shadow-glow-cyan">
            <span className="text-navy-950 font-black text-xs">N</span>
          </div>
          <span className="text-white font-bold text-lg tracking-tight">NovaX</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <a key={l.label} href={l.href}
              className="px-3 py-1.5 text-sm text-white/60 hover:text-white rounded-lg hover:bg-white/5 transition-all">
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/auth/sign-in"
            className="text-sm text-white/60 hover:text-white transition-colors px-3 py-1.5">
            Sign in
          </Link>
          <Link href="/auth/sign-up"
            className="px-4 py-2 text-sm font-semibold bg-cyan-500 hover:bg-cyan-400 text-navy-950 rounded-xl transition-all shadow-glow-cyan">
            Get started
          </Link>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden p-2 text-white/60 hover:text-white" onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-navy-900/95 backdrop-blur-md border-b border-white/8 px-6 py-4 flex flex-col gap-2">
          {links.map(l => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)}
              className="py-2 text-sm text-white/70 hover:text-white transition-colors">
              {l.label}
            </a>
          ))}
          <div className="pt-3 border-t border-white/8 flex flex-col gap-2">
            <Link href="/auth/sign-in" className="py-2 text-sm text-white/60">Sign in</Link>
            <Link href="/auth/sign-up"
              className="py-2.5 text-sm font-semibold bg-cyan-500 text-navy-950 rounded-xl text-center">
              Get started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
