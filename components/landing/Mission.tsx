'use client';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function Mission() {
  return (
    <section className="py-28 bg-navy-950 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-glow-cyan opacity-30 pointer-events-none" />
      <div className="absolute inset-0 bg-glow-violet opacity-20 pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <p className="text-xs font-semibold text-cyan-400 uppercase tracking-widest mb-4">Our mission</p>
        <h2 className="text-4xl md:text-6xl font-black text-white leading-tight mb-8">
          Programmable finance
          <br />
          <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
            for every org on earth.
          </span>
        </h2>
        <p className="text-lg text-white/50 leading-relaxed max-w-2xl mx-auto mb-6">
          The global financial system is fragmented, slow, and expensive for anyone operating across borders.
          Stellar changes that — ultra-fast settlement, near-zero fees, and a growing network of anchors
          that bridge crypto rails to local currencies.
        </p>
        <p className="text-lg text-white/50 leading-relaxed max-w-2xl mx-auto mb-12">
          NovaX is the programmable layer on top. Any organization — a two-person agency, an NGO disbursing
          aid, a marketplace paying sellers — can design their own financial workflows and run them on
          Stellar&apos;s global rails. No code required.
        </p>
        <Link href="/auth/sign-up"
          className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-navy-950 font-bold rounded-xl transition-all shadow-glow-cyan text-base">
          Start building your financial OS
          <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </section>
  );
}
