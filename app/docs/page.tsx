import Link from 'next/link';

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center p-4">
      <div className="text-center max-w-lg">
        <div className="inline-flex items-center gap-2.5 mb-8">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center">
            <span className="text-navy-950 font-black text-sm">N</span>
          </div>
          <span className="text-white font-bold text-xl">NovaX</span>
        </div>
        <h1 className="text-3xl font-black text-white mb-4">Documentation</h1>
        <p className="text-white/50 mb-3">Full developer docs are coming soon. In the meantime, check the <code className="text-cyan-400 font-mono text-sm">README.md</code> and <code className="text-cyan-400 font-mono text-sm">docs/supabase-schema.sql</code> in the repository.</p>
        <p className="text-white/30 text-sm mb-8">Topics covered: Supabase setup, Stellar adapter interfaces, workspace architecture, RLS policies, and mocked integration points.</p>
        <div className="flex gap-3 justify-center">
          <Link href="/" className="px-5 py-2.5 border border-white/15 hover:border-white/30 text-white/60 hover:text-white rounded-xl transition-all text-sm">Home</Link>
          <Link href="/app" className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-navy-950 font-semibold rounded-xl transition-all text-sm">Launch app</Link>
        </div>
      </div>
    </div>
  );
}
