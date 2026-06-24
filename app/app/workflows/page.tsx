'use client';
import { useEffect, useState, useCallback } from 'react';
import { useApp } from '@/lib/context/app-context';
import { Topbar } from '@/components/app/Topbar';
import { Button } from '@/components/ui/button';
import { Input, Select, Textarea } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Card } from '@/components/ui/card';
import { InvoiceStatusBadge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { PageLoader } from '@/components/ui/Spinner';
import { Table, Thead, Th, Tbody, Tr, Td } from '@/components/ui/Table';
import { getInvoices, getClients, createInvoice, createClientRecord, updateInvoiceStatus } from '@/lib/services/invoice-service';
import { formatCurrency, formatDate, generateInvoiceId, isOverdue } from '@/lib/utils/format';
import type { Invoice, Client } from '@/lib/types/domain';
import { Plus, Search, Filter, Trash2, X, FileText, GitBranch } from 'lucide-react';
import Link from 'next/link';
import { useWallet } from '@/lib/context/wallet-context';

const STATUSES = ['all','draft','sent','funded','partially_paid','paid','disputed'];
const ASSETS = ['USDC','USDT','XLM'];

interface MilestoneRow { label: string; percentage: string; amount: string; due_date: string; }

export default function WorkflowsPage() {
  const { currentOrg, currentWorkspace, isLoading } = useApp();
  const { refreshBalance } = useWallet();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [showCreate, setShowCreate] = useState(false);

  // Form state
  const [form, setForm] = useState({ clientId: '', newClientName: '', newClientEmail: '', title: '', description: '', asset: 'USDC', amount: '', dueDate: '', requireKYC: false });
  const [milestones, setMilestones] = useState<MilestoneRow[]>([]);
  const [creating, setCreating] = useState(false);
  const [formError, setFormError] = useState('');

  const [step, setStep] = useState(1);

  const load = useCallback(async () => {
    if (!currentOrg) return;
    setLoading(true);
    const [inv, cls] = await Promise.all([getInvoices(currentOrg.id), getClients(currentOrg.id)]);
    setInvoices(inv); setClients(cls);
    setLoading(false);
  }, [currentOrg]);

  useEffect(() => { if (!isLoading) load(); }, [isLoading, load]);

  const filtered = invoices.filter(inv => {
    if (statusFilter !== 'all' && inv.status !== statusFilter) return false;
    if (search && !inv.title.toLowerCase().includes(search.toLowerCase()) && !inv.client?.name?.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const addMilestone = () => setMilestones(ms => [...ms, { label: '', percentage: '', amount: '', due_date: '' }]);
  const removeMilestone = (i: number) => setMilestones(ms => ms.filter((_, idx) => idx !== i));
  const updateMilestone = (i: number, field: keyof MilestoneRow, val: string) =>
    setMilestones(ms => ms.map((m, idx) => idx === i ? { ...m, [field]: val } : m));

  const handleCreate = async () => {
    if (!currentOrg || !currentWorkspace) return;
    if (!form.title.trim() || !form.amount) { setFormError('Title and amount are required.'); return; }
    setCreating(true); setFormError('');
    try {
      let clientId = form.clientId || null;
      if (!clientId && form.newClientName.trim()) {
        const c = await createClientRecord(currentOrg.id, { name: form.newClientName, email: form.newClientEmail || undefined });
        clientId = c.id;
      }
      const homeCurrency = currentOrg.home_currency ?? 'USD';
      await createInvoice(currentOrg.id, currentWorkspace.id, {
        client_id: clientId,
        title: form.title,
        description: form.description || undefined,
        asset: form.asset,
        amount: parseFloat(form.amount),
        due_date: form.dueDate || undefined,
        milestones: milestones.filter(m => m.label).map(m => ({
          label: m.label,
          percentage: m.percentage ? parseFloat(m.percentage) : undefined,
          amount: m.amount ? parseFloat(m.amount) : undefined,
          due_date: m.due_date || undefined,
        })),
      }, homeCurrency);
      setShowCreate(false);
      setStep(1);
      setForm({ clientId: '', newClientName: '', newClientEmail: '', title: '', description: '', asset: 'USDC', amount: '', dueDate: '', requireKYC: false });
      setMilestones([]);
      load();
    } catch (e: unknown) {
      setFormError(e instanceof Error ? e.message : 'Failed to create workflow');
    } finally { setCreating(false); }
  };

  if (isLoading || loading) return <PageLoader />;

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <Topbar title="Workflows" />
      <main className="flex-1 overflow-y-auto p-6 space-y-5">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search workflows…"
              className="w-full pl-9 pr-4 py-2.5 bg-navy-800/60 border border-white/10 rounded-xl text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-500/40" />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-white/30" />
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
              className="bg-navy-800/60 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/40">
              {STATUSES.map(s => <option key={s} value={s}>{s === 'all' ? 'All statuses' : s.replace('_',' ')}</option>)}
            </select>
          </div>
          <Button onClick={() => setShowCreate(true)} leftIcon={<Plus size={15} />}>New workflow</Button>
        </div>

        {/* Table */}
        <Card padding="none">
          {filtered.length > 0 ? (
            <Table>
              <Thead>
                <Th>Workflow Name</Th><Th>Counterparty</Th><Th>Value</Th><Th>Status</Th><Th>Deadline</Th><Th>Actions</Th>
              </Thead>
              <Tbody>
                {filtered.map(inv => (
                  <Tr key={inv.id} onClick={() => {}} className={isOverdue(inv.due_date) && inv.status !== 'paid' ? 'bg-red-500/3' : ''}>
                    <Td>
                      <Link href={`/app/workflows/${inv.id}`} className="hover:text-cyan-400 transition-colors">
                        <p className="font-medium text-white">{inv.title}</p>
                        <p className="text-xs text-white/40 font-mono">{generateInvoiceId(inv.id)}</p>
                      </Link>
                    </Td>
                    <Td><span className="text-white/70">{inv.client?.name ?? <span className="text-white/30 italic">No counterparty</span>}</span></Td>
                    <Td>
                      <p className="font-semibold text-white">{formatCurrency(inv.amount, inv.asset)}</p>
                      {inv.amount_home_currency && <p className="text-xs text-white/30">≈ {inv.amount_home_currency.toLocaleString()} {inv.home_currency}</p>}
                    </Td>
                    <Td><InvoiceStatusBadge status={inv.status} /></Td>
                    <Td><span className={isOverdue(inv.due_date) && inv.status !== 'paid' ? 'text-red-400' : 'text-white/60'}>{formatDate(inv.due_date)}</span></Td>
                    <Td>
                      <div className="flex gap-2">
                        {inv.status === 'draft' && (
                          <button onClick={() => updateInvoiceStatus(inv.id, 'sent').then(load)}
                            className="text-xs px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 transition-colors">Launch Workflow</button>
                        )}
                        {inv.status === 'sent' && (
                          <button onClick={() => updateInvoiceStatus(inv.id, 'funded').then(load)}
                            className="text-xs px-2.5 py-1 rounded-lg bg-violet-500/10 text-violet-400 hover:bg-violet-500/20 transition-colors">Mark funded</button>
                        )}
                        {inv.status === 'funded' && (
                          <button onClick={async () => {
                            const pubKey = localStorage.getItem('connected_wallet_address');
                            if (!pubKey) return alert('Wallet not connected');
                            setLoading(true);
                            try {
                              const { simulateEscrowRelease } = await import('@/lib/services/escrow-service');
                              await simulateEscrowRelease(pubKey, inv.amount.toString());
                              await updateInvoiceStatus(inv.id, 'paid');
                              await load();
                              await refreshBalance();
                              alert('Success! Escrow funds have been released via Stellar testnet to your wallet.');
                            } catch (e: any) {
                              alert(e.message || 'Escrow release failed');
                            } finally {
                              setLoading(false);
                            }
                          }}
                            className="text-xs px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-colors shadow-glow-emerald font-semibold">Release Funds</button>
                        )}
                      </div>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          ) : (
            <EmptyState icon={<GitBranch size={32} />} title="No workflows found"
              description={statusFilter !== 'all' ? 'Try changing the status filter.' : 'Create your first workflow to get started.'}
              action={<Button onClick={() => setShowCreate(true)} leftIcon={<Plus size={15} />}>New workflow</Button>}
              className="py-16" />
          )}
        </Card>
      </main>

      {/* Create workflow modal */}
      <Modal open={showCreate} onClose={() => { setShowCreate(false); setStep(1); }} title="Create New Workflow" size="lg">
        <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
          
          {/* Step Indicator */}
          <div className="flex items-center gap-2 mb-6">
            <div className={`h-1 flex-1 rounded-full ${step >= 1 ? 'bg-cyan-500 shadow-glow-cyan' : 'bg-white/10'}`} />
            <div className={`h-1 flex-1 rounded-full ${step >= 2 ? 'bg-cyan-500 shadow-glow-cyan' : 'bg-white/10'}`} />
            <div className={`h-1 flex-1 rounded-full ${step >= 3 ? 'bg-cyan-500 shadow-glow-cyan' : 'bg-white/10'}`} />
          </div>

          {step === 1 && (
            <div className="space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-white">Step 1: Counterparty & Compliance</h3>
                <p className="text-xs text-white/50">Who are you transacting with and what compliance checks are required?</p>
              </div>
              <div className="space-y-3">
                <p className="text-xs font-semibold text-white/40 uppercase tracking-wider">Client / Counterparty</p>
                {clients.length > 0 && (
                  <Select label="Existing client" value={form.clientId} onChange={e => setForm(f => ({ ...f, clientId: e.target.value }))}>
                    <option value="">Select client…</option>
                    {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </Select>
                )}
                {!form.clientId && (
                  <div className="grid grid-cols-2 gap-3">
                    <Input label="New client name" placeholder="Acme Corp" value={form.newClientName} onChange={e => setForm(f => ({ ...f, newClientName: e.target.value }))} />
                    <Input label="Client email" type="email" placeholder="client@example.com" value={form.newClientEmail} onChange={e => setForm(f => ({ ...f, newClientEmail: e.target.value }))} />
                  </div>
                )}
              </div>
              <div className="space-y-3 pt-4 border-t border-white/5">
                <p className="text-xs font-semibold text-white/40 uppercase tracking-wider">Compliance Settings</p>
                <label className="flex items-center gap-3 p-3 rounded-xl border border-white/10 bg-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                  <input type="checkbox" checked={form.requireKYC} onChange={e => setForm(f => ({ ...f, requireKYC: e.target.checked }))} className="rounded border-white/20 bg-transparent text-cyan-500 focus:ring-cyan-500/20" />
                  <div>
                    <p className="text-sm font-medium text-white">Require KYC / KYB Verification</p>
                    <p className="text-xs text-white/40">Client must complete identity verification before escrow funding.</p>
                  </div>
                </label>
              </div>
              <div className="flex justify-end pt-4">
                <Button onClick={() => setStep(2)}>Next: Scope & Value &rarr;</Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-white">Step 2: Workflow Scope</h3>
                <p className="text-xs text-white/50">Define the value, asset, and general terms of this pipeline.</p>
              </div>
              <Input label="Workflow Title" placeholder="Website redesign — Phase 1" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
              <Textarea label="Scope of Work (optional)" placeholder="Description of deliverables..." rows={2} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
              <div className="grid grid-cols-3 gap-3">
                <Select label="Asset" value={form.asset} onChange={e => setForm(f => ({ ...f, asset: e.target.value }))}>
                  {ASSETS.map(a => <option key={a} value={a}>{a}</option>)}
                </Select>
                <Input label="Total Amount" type="number" placeholder="1000" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} />
                <Input label="Final Deadline" type="date" value={form.dueDate} onChange={e => setForm(f => ({ ...f, dueDate: e.target.value }))} />
              </div>
              <div className="flex justify-between pt-4">
                <Button variant="ghost" onClick={() => setStep(1)}>&larr; Back</Button>
                <Button onClick={() => setStep(3)}>Next: Escrow Milestones &rarr;</Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-white">Step 3: Escrow Milestones</h3>
                <p className="text-xs text-white/50">Define how the funds will be released from the smart contract.</p>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-white/40 uppercase tracking-wider">Milestone Breakdown (optional)</p>
                  <button onClick={addMilestone} className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1"><Plus size={12} /> Add milestone</button>
                </div>
                {milestones.length === 0 && (
                  <div className="p-4 rounded-xl border border-dashed border-white/20 text-center">
                    <p className="text-sm text-white/50">No milestones defined. Funds will be released in full upon completion.</p>
                  </div>
                )}
                {milestones.map((m, i) => (
                  <div key={i} className="grid grid-cols-4 gap-2 items-end p-3 rounded-xl bg-white/3 border border-white/8">
                    <Input label="Label" placeholder="Design phase" value={m.label} onChange={e => updateMilestone(i, 'label', e.target.value)} />
                    <Input label="%" type="number" placeholder="50" value={m.percentage} onChange={e => updateMilestone(i, 'percentage', e.target.value)} />
                    <Input label="Amount" type="number" placeholder="500" value={m.amount} onChange={e => updateMilestone(i, 'amount', e.target.value)} />
                    <div className="flex items-end gap-2">
                      <Input label="Due date" type="date" value={m.due_date} onChange={e => updateMilestone(i, 'due_date', e.target.value)} />
                      <button onClick={() => removeMilestone(i)} className="mb-0.5 p-2 text-red-400 hover:text-red-300"><Trash2 size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>

              {/* On-chain note */}
              <div className="rounded-xl bg-violet-500/8 border border-violet-500/20 px-4 py-3 mt-6">
                <p className="text-xs text-violet-400 font-medium mb-1">Programmable Settlement</p>
                <p className="text-xs text-white/40">This workflow maps to a Soroban Escrow and Compliance entry on Stellar testnet. Once funded by the counterparty, payments will be routed securely through the NovaX pipeline.</p>
              </div>

              {formError && <div className="rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-400">{formError}</div>}

              <div className="flex justify-between pt-4">
                <Button variant="ghost" onClick={() => setStep(2)}>&larr; Back</Button>
                <Button loading={creating} onClick={handleCreate} className="shadow-glow-cyan bg-cyan-500 hover:bg-cyan-400 text-navy-950 font-bold">Launch Workflow</Button>
              </div>
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
}
