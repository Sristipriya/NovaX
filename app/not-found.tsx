import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center p-4">
      <div className="text-center">
        <div className="inline-flex items-center gap-2.5 mb-8">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center">
            <span className="text-navy-950 font-black text-sm">N</span>
          </div>
          <span className="text-white font-bold text-xl">NovaX</span>
        </div>
        <h1 className="text-6xl font-black text-white mb-4">404</h1>
        <p className="text-white/50 text-lg mb-8">This page doesn&apos;t exist in the NovaX OS.</p>
        <Link href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-navy-950 font-bold rounded-xl transition-all shadow-glow-cyan">
          Back to home
        </Link>
      </div>
    </div>
  );
}
