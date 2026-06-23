import Link from 'next/link';

const links = {
  Product: [
    { label: 'Overview', href: '#product' },
    { label: 'How it works', href: '#how-it-works' },
    { label: 'Workspaces', href: '#workspaces' },
  ],
  Workspaces: [
    { label: 'Freelancer', href: '/app' },
    { label: 'Aid & NGO', href: '#' },
    { label: 'Marketplace', href: '#' },
  ],
  Resources: [
    { label: 'Docs', href: '/docs' },
    { label: 'GitHub', href: '#' },
    { label: 'Twitter / X', href: '#' },
  ],
  Legal: [
    { label: 'Terms', href: '#' },
    { label: 'Privacy', href: '#' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-white/8">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center">
                <span className="text-navy-950 font-black text-xs">N</span>
              </div>
              <span className="text-white font-bold text-lg">NovaX</span>
            </div>
            <p className="text-xs text-white/30 leading-relaxed">
              Financial OS built on Stellar.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <p className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-4">{group}</p>
              <ul className="space-y-2.5">
                {items.map(item => (
                  <li key={item.label}>
                    <Link href={item.href}
                      className="text-sm text-white/50 hover:text-white transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-white/8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/25">© {new Date().getFullYear()} NovaX · Financial OS built on Stellar.</p>
          <p className="text-xs text-white/20">Built with Next.js · Supabase · Stellar</p>
        </div>
      </div>
    </footer>
  );
}
