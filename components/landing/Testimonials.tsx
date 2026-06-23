'use client';

const testimonials = [
  {
    quote: 'From invoice to payout in one flow. NovaX replaced three separate tools we were using for cross-border client work.',
    name: 'Priya Mehta',
    role: 'Founder, Meridian Design Studio',
    avatar: 'PM',
    accent: 'cyan',
  },
  {
    quote: 'Our freelancers get paid faster, and we finally understand our cross-border flows. The milestone escrow feature alone is worth it.',
    name: 'Carlos Reyes',
    role: 'Engineering Lead, Nomad Labs',
    avatar: 'CR',
    accent: 'violet',
  },
  {
    quote: 'I used to spend hours reconciling invoices and FX conversions. NovaX does it automatically and exports a clean CSV for my accountant.',
    name: 'Aisha Okonkwo',
    role: 'Independent Consultant',
    avatar: 'AO',
    accent: 'teal',
  },
  {
    quote: 'The payout split templates are a game-changer for our agency. We define splits once and apply them to every project.',
    name: 'James Thornton',
    role: 'Creative Director, Thornton & Co.',
    avatar: 'JT',
    accent: 'cyan',
  },
  {
    quote: 'Finally a financial tool that understands how global freelance work actually operates. Stellar-native means no more wire transfer delays.',
    name: 'Yuki Tanaka',
    role: 'Full-stack Developer',
    avatar: 'YT',
    accent: 'violet',
  },
];

const avatarAccent: Record<string, string> = {
  cyan:   'bg-cyan-500/20 text-cyan-400',
  violet: 'bg-violet-500/20 text-violet-400',
  teal:   'bg-teal-500/20 text-teal-400',
};

export function Testimonials() {
  return (
    <section className="py-28 bg-navy-900/40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-xl mb-14">
          <p className="text-xs font-semibold text-violet-400 uppercase tracking-widest mb-3">Social proof</p>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
            Trusted by global operators.
          </h2>
        </div>

        {/* Scrollable row */}
        <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide -mx-6 px-6">
          {testimonials.map(t => (
            <div key={t.name}
              className="flex-none w-80 snap-start rounded-2xl border border-white/8 bg-navy-800/60 p-6 backdrop-blur-sm">
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({length:5}).map((_,i) => (
                  <svg key={i} className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm text-white/70 leading-relaxed mb-5">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold ${avatarAccent[t.accent]}`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-white/40">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
