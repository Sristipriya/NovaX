'use client';
import { useEffect, useState, useCallback } from 'react';
import { useApp } from '@/lib/context/app-context';
import { Topbar } from '@/components/app/Topbar';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { EmptyState } from '@/components/ui/EmptyState';
import { PageLoader } from '@/components/ui/Spinner';
import { getPayoutSplitTemplates, createPayoutSplitTemplate, deletePayoutSplitTemplate } from '@/lib/services/payout-service';
import type { PayoutSplitTemplate } from '@/lib/types/domain';
import { Plus, Trash2, SplitSquareHorizontal, AlertCircle, Edit2 } from 'lucide-react';

interface ItemRow { label: string; wallet_address: string; percentage: string; }

export default function PayoutsPage() {
  const { currentOrg, isLoading } = useApp();
  const [templates, setTemplates] = useState<PayoutSplitTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [previewTemplate, setPreviewTemplate] = useState<PayoutSplitTemplate | null>(null);
  const [previewAmount, setPreviewAmount] = useState('1000');
  const [previewAsset, setPreviewAsset] = useState('USDC');

  // Form
  const [name, setName] = useState('');
  const [items, setItems] = useState<ItemRow[]>([{ label: '', wallet_address: '', percentage: '' }]);
  const [creating, setCreating] = useState(false);
  const [formError, setFormError] = useState('');

  const load = useCallback(async () => {
    if (!currentOrg) return;
    setLoading(true);
    const t = await getPayoutSplitTemplates(currentOrg.id);
    setTemplates(t);
    setLoading(false);
  }, [currentOrg]);

  useEffect(() => { if (!isLoading) load(); }, [isLoading, load]);

  const totalPct = items.reduce((s, i) => s + (parseFloat(i.percentage) || 0), 0);
  const pctValid = Math.abs(totalPct - 100) < 0.01;

  const addItem = () => setItems(it => [...it, { label: '', wallet_address: '', percentage: '' }]);
  const removeItem = (i: number) => setItems(it => it.filter((_, idx) => idx !== i));
  const updateItem = (i: number, field: keyof ItemRow, val: string) =>
    setItems(it => it.map((item, idx) => idx === i ? { ...item, [field]: val } : item));

  const handleCreate = async () => {
    if (!currentOrg) return;
    if (!name.trim()) { setFormError('Template name is required.'); return; }
    if (!pctValid) { setFormError(`Percentages must sum to 100% (currently ${totalPct.toFixed(1)}%).`); return; }
    const validItems = items.filter(i => i.label && i.wallet_address && i.percentage);
    if (validItems.length === 0) { setFormError('Add at least one recipient.'); return; }
    setCreating(true); setFormError('');
    try {
      await createPayoutSplitTemplate(currentOrg.id, {
        name,
        items: validItems.map(i => ({ label: i.label, wallet_address: i.wallet_address, percentage: parseFloat(i.percentage) })),
      });
      setShowCreate(false);
      setName(''); setItems([{ label: '', wallet_address: '', percentage: '' }]);
      load();
    } catch (e: unknown) {
      setFormError(e instanceof Error ? e.message : 'Failed to create template');
    } finally { setCreating(false); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this template?')) return;
    await deletePayoutSplitTemplate(id);
    load();
  };

  if (isLoading || loading) return <PageLoader />;

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <Topbar title="Payout Splits" />
      <main className="flex-1 overflow-y-auto p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-white/50">Define reusable payout split templates for your collaborators.</p>
          </div>
          <Button onClick={() => setShowCreate(true)} leftIcon={<Plus size={15} />}>New template</Button>
        </div>

        {templates.length === 0 ? (
          <EmptyState icon={<SplitSquareHorizontal size={32} />} title="No payout templates yet"
            description="Create a template to define how payments are split between collaborators."
            action={<Button onClick={() => setShowCreate(true)} leftIcon={<Plus size={15} />}>New template</Button>}
            className="py-20" />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {templates.map(t => (
              <Card key={t.id} padding="md">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-base font-semibold text-white">{t.name}</h3>
                    <p className="text-xs text-white/40 mt-0.5">{(t.items ?? []).length} recipients</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setPreviewTemplate(t)}
                      className="p-1.5 rounded-lg text-white/40 hover:text-cyan-400 hover:bg-cyan-500/10 transition-colors">
                      <Edit2 size={14} />
                    </button>
                    <button onClick={() => handleDelete(t.id)}
                      className="p-1.5 rounded-lg text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                {/* Recipients */}
                <div className="space-y-2">
                  {(t.items ?? []).map(item => (
                    <div key={item.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/3 border border-white/5">
                      <div className="w-7 h-7 rounded-full bg-cyan-500/15 flex items-center justify-center text-xs font-bold text-cyan-400">
                        {item.label.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white">{item.label}</p>
                        <p className="text-xs font-mono text-white/30 truncate">{item.wallet_address}</p>
                      </div>
                      <span className="text-sm font-bold text-cyan-400">{item.percentage}%</span>
                    </div>
                  ))}
                </div>

                <button onClick={() => setPreviewTemplate(t)}
                  className="mt-4 w-full py-2 rounded-xl border border-white/8 text-xs text-white/40 hover:text-white/70 hover:border-white/20 transition-colors">
                  Preview split
                </button>
              </Card>
            ))}
          </div>
        )}
      </main>

      {/* Create modal */}
      <Modal open={showCreate} onClose={() => setShowCreate(false)} title="New payout split template" size="lg">
        <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
          <Input label="Template name" placeholder="Agency split (60/30/10)" value={name} onChange={e => setName(e.target.value)} />

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-white/40 uppercase tracking-wider">Recipients</p>
              <button onClick={addItem} className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1"><Plus size={12} /> Add recipient</button>
            </div>
            {items.map((item, i) => (
              <div key={i} className="grid grid-cols-7 gap-2 items-end">
                <div className="col-span-2"><Input label="Label" placeholder="Founder" value={item.label} onChange={e => updateItem(i, 'label', e.target.value)} /></div>
                <div className="col-span-3"><Input label="Wallet / identifier" placeholder="G..." value={item.wallet_address} onChange={e => updateItem(i, 'wallet_address', e.target.value)} /></div>
                <div className="col-span-1"><Input label="%" type="number" placeholder="50" value={item.percentage} onChange={e => updateItem(i, 'percentage', e.target.value)} /></div>
                <button onClick={() => removeItem(i)} className="mb-0.5 p-2 text-red-400 hover:text-red-300"><Trash2 size={14} /></button>
              </div>
            ))}

            {/* Total indicator */}
            <div className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium ${
              pctValid ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
              'bg-amber-500/10 text-amber-400 border border-amber-500/20'
            }`}>
              {!pctValid && <AlertCircle size={13} />}
              Total: {totalPct.toFixed(1)}% {pctValid ? '✓ Valid' : `(must equal 100%)`}
            </div>
          </div>

          {formError && <div className="rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-400">{formError}</div>}
          <div className="flex gap-3 pt-2">
            <Button variant="ghost" className="flex-1" onClick={() => setShowCreate(false)}>Cancel</Button>
            <Button className="flex-1" loading={creating} onClick={handleCreate}>Create template</Button>
          </div>
        </div>
      </Modal>

      {/* Preview modal */}
      <Modal open={!!previewTemplate} onClose={() => setPreviewTemplate(null)} title={`Preview: ${previewTemplate?.name}`} size="md">
        {previewTemplate && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Input label="Amount" type="number" value={previewAmount} onChange={e => setPreviewAmount(e.target.value)} />
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-white/70">Asset</label>
                <select value={previewAsset} onChange={e => setPreviewAsset(e.target.value)}
                  className="bg-navy-700/60 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none">
                  {['USDC','USDT','XLM'].map(a => <option key={a}>{a}</option>)}
                </select>
              </div>
            </div>
            <div className="space-y-2">
              {(previewTemplate.items ?? []).map(item => {
                const amt = (parseFloat(previewAmount) || 0) * item.percentage / 100;
                return (
                  <div key={item.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/3 border border-white/5">
                    <div className="w-7 h-7 rounded-full bg-cyan-500/15 flex items-center justify-center text-xs font-bold text-cyan-400">
                      {item.label.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white">{item.label}</p>
                      <p className="text-xs font-mono text-white/30 truncate">{item.wallet_address}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-white">{amt.toFixed(2)} {previewAsset}</p>
                      <p className="text-xs text-white/40">{item.percentage}%</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="rounded-xl bg-navy-700/60 border border-white/8 px-4 py-3 flex justify-between">
              <span className="text-sm text-white/50">Total</span>
              <span className="text-sm font-bold text-white">{parseFloat(previewAmount).toFixed(2)} {previewAsset}</span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
