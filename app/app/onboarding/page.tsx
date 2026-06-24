'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/context/app-context';
import { createOrganization, createWorkspace } from '@/lib/services/org-service';
import { Button } from '@/components/ui/button';
import { Input, Select } from '@/components/ui/Input';
import { Check, Building2, Layers, Settings2, Briefcase, Lock } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const COUNTRIES = ['United States','India','United Kingdom','Germany','Canada','Australia','Singapore','Nigeria','Brazil','Philippines','Other'];
const CURRENCIES = ['USD','INR','EUR','GBP','AUD','CAD','SGD','NGN','BRL','PHP'];
const ASSETS = ['USDC','USDT','XLM'];

const STEPS = [
  { id: 1, label: 'Organization', icon: Building2 },
  { id: 2, label: 'Workspace',    icon: Layers },
  { id: 3, label: 'Configure',   icon: Settings2 },
];

export default function OnboardingPage() {
  const router = useRouter();
  const { user, refreshOrgs, setCurrentOrg, setCurrentWorkspace } = useApp();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Step 1
  const [orgName, setOrgName] = useState('');
  const [country, setCountry] = useState('United States');
  const [homeCurrency, setHomeCurrency] = useState('USD');

  // Step 2 — only freelancer selectable
  const [selectedWorkspace] = useState('freelancer');

  // Step 3
  const [preferredAsset, setPreferredAsset] = useState('USDC');

  const [showWelcome, setShowWelcome] = useState(false);

  const handleFinish = async () => {
    if (!user) return;
    setLoading(true);
    setError('');
    try {
      const org = await createOrganization({ name: orgName, country, home_currency: homeCurrency }, user.id);
      setCurrentOrg(org);
      const ws = await createWorkspace(org.id, {
        type: 'freelancer',
        config: { preferred_asset: preferredAsset, home_currency: homeCurrency, modules_enabled: ['invoices','escrow','payouts','analytics','assistant'] },
      });
      setCurrentWorkspace(ws);
      await refreshOrgs();
      setShowWelcome(true);
    } catch (e: any) {
      console.error('Onboarding Error:', e);
      setError(e?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  if (showWelcome) {
    return (
      <div className="min-h-screen bg-navy-950 flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/6 rounded-full blur-3xl pointer-events-none" />
        <div className="relative w-full max-w-lg text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center mx-auto mb-6 shadow-glow-cyan">
            <span className="text-navy-950 font-black text-2xl">N</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">Welcome to NovaX!</h1>
          <div className="rounded-2xl border border-white/10 bg-navy-800/60 p-6 text-left mb-8">
            <p className="text-sm text-white/80 leading-relaxed mb-4">
              Your workspace is ready! To get you started instantly, we have automatically generated a secure Stellar wallet for you and saved the keys to this device.
            </p>
            <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-xl p-4 mb-4">
              <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wide mb-1">Why did we fund your wallet with Testnet XLM?</h3>
              <p className="text-xs text-cyan-300/80 leading-relaxed">
                On the Stellar network, a wallet address does not actually exist on the blockchain until it receives a minimum reserve balance of XLM. By funding it automatically via Friendbot, your wallet is instantly activated and ready to send transactions or interact with Soroban smart contracts!
              </p>
            </div>
            <p className="text-xs text-white/40">
              * You can view your wallet address and backup your recovery key anytime in your <strong>Settings &rarr; Wallet & Keys</strong> tab.
            </p>
          </div>
          <Button size="lg" className="w-full" onClick={() => router.push('/app')}>Go to Dashboard</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-500/6 rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-lg">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2.5 mb-6">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center shadow-glow-cyan">
              <span className="text-navy-950 font-black text-sm">N</span>
            </div>
            <span className="text-white font-bold text-xl">NovaX</span>
          </div>
          <h1 className="text-2xl font-bold text-white">Set up your workspace</h1>
          <p className="mt-1.5 text-sm text-white/50">Takes about 2 minutes</p>
        </div>

        {/* Step indicators */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex items-center gap-2">
              <div className={cn(
                'flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all',
                step === s.id ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30' :
                step > s.id  ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' :
                               'bg-white/5 text-white/30 border border-white/10'
              )}>
                {step > s.id ? <Check size={11} /> : <s.icon size={11} />}
                {s.label}
              </div>
              {i < STEPS.length - 1 && <div className="w-6 h-px bg-white/10" />}
            </div>
          ))}
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-white/10 bg-navy-800/60 backdrop-blur-sm p-8">
          {/* Step 1 */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-bold text-white mb-1">Create your organization</h2>
                <p className="text-sm text-white/40">This is your company or freelance identity on NovaX.</p>
              </div>
              <Input label="Organization name" placeholder="Acme Studio" value={orgName}
                onChange={e => setOrgName(e.target.value)} />
              <Select label="Country" value={country} onChange={e => setCountry(e.target.value)}>
                {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
              </Select>
              <Select label="Home currency (for FX reporting)" value={homeCurrency} onChange={e => setHomeCurrency(e.target.value)}>
                {CURRENCIES.map(c => <option key={c} value={c}>{c}</option>)}
              </Select>
              <Button className="w-full" size="lg" onClick={() => setStep(2)} disabled={!orgName.trim()}>
                Continue
              </Button>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-bold text-white mb-1">Select your workspace</h2>
                <p className="text-sm text-white/40">Choose the workspace that fits your use case.</p>
              </div>
              {/* Freelancer — selectable */}
              <div className="rounded-xl border border-cyan-500/40 bg-cyan-500/8 p-4 cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-cyan-500/15 text-cyan-400"><Briefcase size={18} /></div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-white">Freelancer workspace</p>
                      <span className="px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-400 text-xs border border-cyan-500/30">Available</span>
                    </div>
                    <p className="text-xs text-white/50 mt-0.5">Smart invoices, escrow, payout splits, analytics</p>
                  </div>
                  <div className="w-4 h-4 rounded-full border-2 border-cyan-400 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-cyan-400" />
                  </div>
                </div>
              </div>
              {/* Coming soon workspaces */}
              {[{icon:'❤️',label:'Aid & NGO workspace',desc:'Batch disbursements, beneficiary registry'},{icon:'🛍️',label:'Marketplace workspace',desc:'Escrow-backed marketplace payments'}].map(w => (
                <div key={w.label} className="rounded-xl border border-white/8 bg-white/3 p-4 opacity-50 cursor-not-allowed">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-white/5 text-white/30"><Lock size={18} /></div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-white/50">{w.label}</p>
                        <span className="px-2 py-0.5 rounded-full bg-white/5 text-white/30 text-xs">Coming soon</span>
                      </div>
                      <p className="text-xs text-white/30 mt-0.5">{w.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
              <div className="flex gap-3">
                <Button variant="ghost" className="flex-1" onClick={() => setStep(1)}>Back</Button>
                <Button className="flex-1" size="lg" onClick={() => setStep(3)}>Continue</Button>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-bold text-white mb-1">Configure your workspace</h2>
                <p className="text-sm text-white/40">Set your preferred settlement asset and home currency.</p>
              </div>
              <Select label="Preferred settlement asset" value={preferredAsset} onChange={e => setPreferredAsset(e.target.value)}>
                {ASSETS.map(a => <option key={a} value={a}>{a} {a==='USDC'?'(recommended)':''}</option>)}
              </Select>
              <div className="rounded-xl bg-navy-700/60 border border-white/8 p-4">
                <p className="text-xs text-white/40 mb-2">Summary</p>
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between"><span className="text-white/50">Organization</span><span className="text-white font-medium">{orgName}</span></div>
                  <div className="flex justify-between"><span className="text-white/50">Country</span><span className="text-white font-medium">{country}</span></div>
                  <div className="flex justify-between"><span className="text-white/50">Home currency</span><span className="text-white font-medium">{homeCurrency}</span></div>
                  <div className="flex justify-between"><span className="text-white/50">Workspace</span><span className="text-cyan-400 font-medium">Freelancer</span></div>
                  <div className="flex justify-between"><span className="text-white/50">Settlement asset</span><span className="text-white font-medium">{preferredAsset}</span></div>
                </div>
              </div>
              {error && <div className="rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-400">{error}</div>}
              <div className="flex gap-3">
                <Button variant="ghost" className="flex-1" onClick={() => setStep(2)}>Back</Button>
                <Button className="flex-1" size="lg" loading={loading} onClick={handleFinish}>Launch workspace</Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
