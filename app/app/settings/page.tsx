'use client';
import { useEffect, useState, useCallback } from 'react';
import { useApp } from '@/lib/context/app-context';
import { Topbar } from '@/components/app/Topbar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input, Select } from '@/components/ui/Input';
import { Tabs } from '@/components/ui/Tabs';
import { PageLoader } from '@/components/ui/Spinner';
import { updateOrganization } from '@/lib/services/org-service';
import { anchorAdapter } from '@/lib/adapters/anchor';
import type { AnchorInfo } from '@/lib/adapters/anchor';
import { Building2, Plug, Layers, Check, Lock, ExternalLink, AlertCircle } from 'lucide-react';

const CURRENCIES = ['USD','INR','EUR','GBP','AUD','CAD','SGD','NGN','BRL','PHP'];
const COUNTRIES  = ['United States','India','United Kingdom','Germany','Canada','Australia','Singapore','Nigeria','Brazil','Philippines','Other'];
const ASSETS     = ['USDC','USDT','XLM'];

export default function SettingsPage() {
  const { currentOrg, currentWorkspace, isLoading, refreshOrgs } = useApp();
  const [tab, setTab] = useState('org');
  const [anchors, setAnchors] = useState<AnchorInfo[]>([]);

  // Org form
  const [orgName, setOrgName] = useState('');
  const [country, setCountry] = useState('');
  const [homeCurrency, setHomeCurrency] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState('');

  const init = useCallback(() => {
    if (currentOrg) {
      setOrgName(currentOrg.name);
      setCountry(currentOrg.country ?? '');
      setHomeCurrency(currentOrg.home_currency ?? 'USD');
    }
  }, [currentOrg]);

  useEffect(() => { init(); }, [init]);

  useEffect(() => {
    anchorAdapter.getAnchorInfo().then(setAnchors);
  }, []);

  const handleSaveOrg = async () => {
    if (!currentOrg) return;
    setSaving(true); setSaveError(''); setSaved(false);
    try {
      await updateOrganization(currentOrg.id, { name: orgName, country, home_currency: homeCurrency });
      await refreshOrgs();
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (e: unknown) {
      setSaveError(e instanceof Error ? e.message : 'Failed to save');
    } finally { setSaving(false); }
  };

  if (isLoading) return <PageLoader />;

  const wsConfig = currentWorkspace?.config as { preferred_asset?: string; home_currency?: string } | undefined;

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <Topbar title="Settings" />
      <main className="flex-1 overflow-y-auto p-6 space-y-6">
        <Tabs
          tabs={[
            { id: 'org',          label: 'Organization',   icon: <Building2 size={14} /> },
            { id: 'wallet',       label: 'Wallet & Keys',  icon: <Lock size={14} /> },
            { id: 'integrations', label: 'Integrations',   icon: <Plug size={14} /> },
            { id: 'workspaces',   label: 'Workspaces',     icon: <Layers size={14} /> },
          ]}
          active={tab}
          onChange={setTab}
          className="w-fit"
        />

        {/* ---- Organization tab ---- */}
        {tab === 'org' && (
          <div className="max-w-xl space-y-5">
            <Card padding="md">
              <h3 className="text-base font-semibold text-white mb-5">Organization details</h3>
              <div className="space-y-4">
                <Input label="Organization name" value={orgName} onChange={e => setOrgName(e.target.value)} />
                <Select label="Country" value={country} onChange={e => setCountry(e.target.value)}>
                  <option value="">Select country…</option>
                  {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                </Select>
                <Select label="Home currency" value={homeCurrency} onChange={e => setHomeCurrency(e.target.value)}>
                  {CURRENCIES.map(c => <option key={c} value={c}>{c}</option>)}
                </Select>
              </div>

              {saveError && (
                <div className="mt-4 rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-400">{saveError}</div>
              )}

              <div className="mt-5 flex items-center gap-3">
                <Button onClick={handleSaveOrg} loading={saving} leftIcon={saved ? <Check size={14} /> : undefined}>
                  {saved ? 'Saved!' : 'Save changes'}
                </Button>
                <button onClick={init} className="text-sm text-white/40 hover:text-white transition-colors">Reset</button>
              </div>
            </Card>

            {/* Workspace info (read-only) */}
            <Card padding="md">
              <h3 className="text-base font-semibold text-white mb-4">Active workspace</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-sm text-white/50">Type</span>
                  <span className="text-sm font-medium text-cyan-400 capitalize">{currentWorkspace?.type ?? '—'}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-sm text-white/50">Settlement asset</span>
                  <span className="text-sm font-medium text-white">{wsConfig?.preferred_asset ?? '—'}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm text-white/50">Home currency</span>
                  <span className="text-sm font-medium text-white">{wsConfig?.home_currency ?? homeCurrency}</span>
                </div>
              </div>
              <p className="mt-4 text-xs text-white/30">To change workspace settings, contact support or re-run onboarding.</p>
            </Card>
          </div>
        )}

        {/* ---- Integrations tab ---- */}
        {tab === 'integrations' && (
          <div className="max-w-2xl space-y-4">
            <p className="text-sm text-white/50">Connect NovaX to external services. All integrations are conceptual in v1.</p>

            {/* Stellar settlement */}
            <Card padding="md">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-cyan-500/15 text-cyan-400 mt-0.5">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/></svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Stellar settlement</p>
                    <p className="text-xs text-white/40 mt-1 max-w-sm">Route all invoice payments and escrow releases through Stellar assets (USDC, XLM). Soroban smart contracts handle escrow logic.</p>
                    <p className="text-xs text-cyan-400/60 mt-2 font-mono">TODO: integrate real Soroban contract call here</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-medium whitespace-nowrap">Coming soon</span>
              </div>
            </Card>

            {/* Anchors */}
            {anchors.map(anchor => (
              <Card key={anchor.name} padding="md">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-violet-500/15 text-violet-400 mt-0.5">
                      <ExternalLink size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{anchor.name}</p>
                      <p className="text-xs text-white/40 mt-1">{anchor.home_domain}</p>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {anchor.supported_assets.map(a => (
                          <span key={a} className="px-2 py-0.5 rounded-full bg-white/5 text-white/40 text-xs">{a}</span>
                        ))}
                        {anchor.supported_currencies.map(c => (
                          <span key={c} className="px-2 py-0.5 rounded-full bg-white/5 text-white/30 text-xs">{c}</span>
                        ))}
                      </div>
                      <p className="text-xs text-violet-400/60 mt-2 font-mono">TODO: integrate real SEP-24 anchor via Stellar Ramps</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-medium whitespace-nowrap">Coming soon</span>
                </div>
              </Card>
            ))}

            {/* Compliance */}
            <Card padding="md">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-400 mt-0.5">
                    <AlertCircle size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Compliance & tax tools</p>
                    <p className="text-xs text-white/40 mt-1 max-w-sm">Connect to KYC/AML providers and tax reporting tools. Export structured data for your accountant.</p>
                    <p className="text-xs text-emerald-400/60 mt-2 font-mono">TODO: integrate compliance provider API</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-medium whitespace-nowrap">Coming soon</span>
              </div>
            </Card>
          </div>
        )}

        {/* ---- Workspaces tab ---- */}
        {tab === 'workspaces' && (
          <div className="max-w-xl space-y-4">
            <p className="text-sm text-white/50">Manage your installed workspaces and explore upcoming ones.</p>

            {/* Freelancer — active */}
            <Card padding="md" glow="cyan">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-cyan-500/15 text-cyan-400">
                  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-white">Freelancer workspace</p>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs">Active</span>
                  </div>
                  <p className="text-xs text-white/40 mt-0.5">Smart invoices, escrow, payout splits, analytics, AI assistant</p>
                </div>
                <Check size={16} className="text-emerald-400" />
              </div>
            </Card>

            {/* Coming soon workspaces */}
            {[
              { icon: '❤️', label: 'Aid & NGO workspace', desc: 'Batch disbursements, beneficiary registry, audit trail' },
              { icon: '🛍️', label: 'Marketplace workspace', desc: 'Escrow-backed marketplace payments, seller payouts' },
            ].map(ws => (
              <div key={ws.label} className="rounded-2xl border border-white/8 bg-navy-800/30 p-5 opacity-60">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-white/5 text-white/30">
                    <Lock size={18} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-white/60">{ws.label}</p>
                      <span className="px-2 py-0.5 rounded-full bg-white/5 text-white/30 text-xs">Coming soon</span>
                    </div>
                    <p className="text-xs text-white/30 mt-0.5">{ws.desc}</p>
                  </div>
                  <button disabled className="px-3 py-1.5 rounded-lg border border-white/10 text-xs text-white/20 cursor-not-allowed">
                    Enable
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
        {/* ---- Wallet & Security tab ---- */}
        {tab === 'wallet' && (
          <div className="max-w-xl space-y-5">
            <Card padding="md">
              <h3 className="text-base font-semibold text-white mb-1">Wallet & Security</h3>
              <p className="text-sm text-white/40 mb-6">Manage your intrinsic Stellar wallet credentials.</p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-1.5">Public Address</label>
                  <div className="flex items-center gap-2">
                    <input 
                      readOnly
                      value={typeof window !== 'undefined' ? localStorage.getItem('connected_wallet_address') || 'Not found' : ''}
                      className="w-full bg-navy-800/60 border border-white/10 rounded-xl px-3 py-2 text-sm text-white/70 font-mono focus:outline-none"
                    />
                  </div>
                  <p className="text-xs text-white/30 mt-1.5">Your public address is used to receive payments.</p>
                </div>

                <div className="pt-4 border-t border-white/8">
                  <label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-1.5">Recovery Key (Secret)</label>
                  <div className="flex items-center gap-2">
                    <input 
                      type="password"
                      readOnly
                      value={typeof window !== 'undefined' ? localStorage.getItem('wallet_secret') || 'Not found' : ''}
                      className="w-full bg-navy-800/60 border border-red-500/20 rounded-xl px-3 py-2 text-sm text-red-400 font-mono focus:outline-none"
                      onFocus={(e) => { e.target.type = 'text'; }}
                      onBlur={(e) => { e.target.type = 'password'; }}
                    />
                  </div>
                  <p className="text-xs text-red-400/60 mt-1.5">Never share your recovery key. Click to reveal. Anyone with this key can access your funds.</p>
                </div>
              </div>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}
