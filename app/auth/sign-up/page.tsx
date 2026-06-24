'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/button';
import { Eye, EyeOff, Mail, Lock, User } from 'lucide-react';


export default function SignUpPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) { setError('Password must be at least 8 characters.'); return; }
    setLoading(true);
    setError('');
    const sb = createClient();
    const { error: err } = await sb.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });
    if (err) { setError(err.message); setLoading(false); return; }
    
    // Create and fund testnet account via Friendbot
    try {
      const { Keypair } = await import('@stellar/stellar-sdk');
      const pair = Keypair.random();
      const publicKey = pair.publicKey();
      const secret = pair.secret();
      localStorage.setItem('connected_wallet_address', publicKey);
      localStorage.setItem('wallet_secret', secret);
      
      // Fund via friendbot for 10,000 XLM
      await fetch(`https://friendbot.stellar.org/?addr=${encodeURIComponent(publicKey)}`);
    } catch (e) {
      console.warn('Failed to fund via friendbot', e);
    }

    // Auto sign-in after signup
    const { error: signInErr } = await sb.auth.signInWithPassword({ email, password });
    if (signInErr) { setSuccess(true); setLoading(false); return; }
    router.push('/app/onboarding');
    router.refresh();
  };

  if (success) {
    return (
      <div className="min-h-screen bg-navy-950 flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 rounded-2xl bg-cyan-500/15 flex items-center justify-center mx-auto mb-6">
            <Mail size={28} className="text-cyan-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">Check your email</h2>
          <p className="text-white/50 text-sm">We sent a confirmation link to <strong className="text-white">{email}</strong>. Click it to activate your account.</p>
          <Link href="/auth/sign-in" className="mt-6 inline-block text-cyan-400 hover:text-cyan-300 text-sm">Back to sign in</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-cyan-500/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-violet-500/6 rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center shadow-glow-cyan">
              <span className="text-navy-950 font-black text-sm">N</span>
            </div>
            <span className="text-white font-bold text-xl">NovaX</span>
          </Link>
          <h1 className="mt-6 text-2xl font-bold text-white">Create your account</h1>
          <p className="mt-1.5 text-sm text-white/50">Start your financial OS on Stellar</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-navy-800/60 backdrop-blur-sm p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input label="Full name" type="text" placeholder="Jane Smith" value={fullName}
              onChange={e => setFullName(e.target.value)} required leftAddon={<User size={15} />} />
            <Input label="Email" type="email" placeholder="you@example.com" value={email}
              onChange={e => setEmail(e.target.value)} required leftAddon={<Mail size={15} />} />
            <Input label="Password" type={showPw ? 'text' : 'password'} placeholder="Min. 8 characters"
              value={password} onChange={e => setPassword(e.target.value)} required
              leftAddon={<Lock size={15} />}
              rightAddon={
                <button type="button" onClick={() => setShowPw(!showPw)} className="pointer-events-auto">
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              }
            />
            {error && (
              <div className="rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-400">{error}</div>
            )}
            <Button type="submit" loading={loading} className="w-full" size="lg">Create account</Button>
          </form>
        </div>

        <p className="text-center mt-6 text-sm text-white/40">
          Already have an account?{' '}
          <Link href="/auth/sign-in" className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
