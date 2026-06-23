'use client';
import { useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Mail, ArrowLeft } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const sb = createClient();
    const { error: err } = await sb.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/app/settings`,
    });
    if (err) { setError(err.message); setLoading(false); return; }
    setSent(true);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-cyan-500/6 rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center">
              <span className="text-navy-950 font-black text-sm">N</span>
            </div>
            <span className="text-white font-bold text-xl">NovaX</span>
          </Link>
          <h1 className="mt-6 text-2xl font-bold text-white">Reset your password</h1>
          <p className="mt-1.5 text-sm text-white/50">We&apos;ll send you a reset link</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-navy-800/60 backdrop-blur-sm p-8">
          {sent ? (
            <div className="text-center py-4">
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/15 flex items-center justify-center mx-auto mb-4">
                <Mail size={24} className="text-cyan-400" />
              </div>
              <p className="text-white font-semibold mb-2">Check your inbox</p>
              <p className="text-sm text-white/50">We sent a reset link to <strong className="text-white">{email}</strong></p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <Input label="Email" type="email" placeholder="you@example.com" value={email}
                onChange={e => setEmail(e.target.value)} required leftAddon={<Mail size={15} />} />
              {error && <div className="rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-400">{error}</div>}
              <Button type="submit" loading={loading} className="w-full" size="lg">Send reset link</Button>
            </form>
          )}
        </div>

        <div className="text-center mt-6">
          <Link href="/auth/sign-in" className="inline-flex items-center gap-1.5 text-sm text-white/40 hover:text-white transition-colors">
            <ArrowLeft size={14} /> Back to sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
