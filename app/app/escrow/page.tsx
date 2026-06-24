'use client';
import { useEffect, useState, useCallback } from 'react';
import { useApp } from '@/lib/context/app-context';
import { Topbar } from '@/components/app/Topbar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { InvoiceStatusBadge, MilestoneStatusBadge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { PageLoader } from '@/components/ui/Spinner';
import { getInvoices, updateInvoiceStatus, updateMilestoneStatus, createPayment } from '@/lib/services/invoice-service';
import { stellarEscrowAdapter } from '@/lib/adapters/stellar-escrow';
import { formatCurrency, formatDate, generateInvoiceId, generateMockStellarTxHash } from '@/lib/utils/format';
import type { Invoice } from '@/lib/types/domain';
import { Shield, ChevronDown, ChevronUp } from 'lucide-react';

export default function EscrowPage() {
  const { currentOrg, isLoading } = useApp();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!currentOrg) return;
    setLoading(true);
    const all = await getInvoices(currentOrg.id);
    // Show invoices that have milestones OR are funded/partially_paid
    setInvoices(all.filter(inv =>
      (inv.milestones && inv.milestones.length > 0) ||
      ['funded', 'partially_paid', 'paid'].includes(inv.status)
    ));
    setLoading(false);
  }, [currentOrg]);

  useEffect(() => { if (!isLoading) load(); }, [isLoading, load]);

  const handleMarkComplete = async (milestoneId: string) => {
    setActionLoading(milestoneId);
    await updateMilestoneStatus(milestoneId, 'completed');
    await load();
    setActionLoading(null);
  };

  const handleRelease = async (invoice: Invoice, milestoneId: string, amount: number) => {
    setActionLoading(milestoneId);
    // TODO: integrate real Soroban release_milestone call here
    await stellarEscrowAdapter.createEscrow(invoice.id, invoice.asset, invoice.amount);
    await updateMilestoneStatus(milestoneId, 'released');
    const txHash = generateMockStellarTxHash();
    await createPayment(invoice.id, milestoneId, amount, invoice.asset, txHash);
    // Check if all milestones released
    const allReleased = (invoice.milestones ?? []).every(m => m.id === milestoneId || m.status === 'released');
    if (allReleased) await updateInvoiceStatus(invoice.id, 'paid');
    await load();
    setActionLoading(null);
  };

  const handleDispute = async (invoiceId: string) => {
    setActionLoading(invoiceId);
    await updateInvoiceStatus(invoiceId, 'disputed');
    await load();
    setActionLoading(null);
  };

  if (isLoading || loading) return <PageLoader />;

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <Topbar title="Escrow & Milestones" />
      <main className="flex-1 overflow-y-auto p-6 space-y-4">
        {/* Info banner */}
        <div className="rounded-xl bg-violet-500/8 border border-violet-500/20 px-5 py-4 flex items-start gap-3">
          <Shield size={18} className="text-violet-400 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-violet-400">Stellar escrow</p>
            <p className="text-xs text-white/40 mt-0.5">
              Funds are held in a Soroban smart contract on Stellar testnet. Release milestones as work is completed.
              {/* TODO: integrate real Soroban escrow contract here */}
            </p>
          </div>
        </div>

        {invoices.length === 0 ? (
          <EmptyState icon={<Shield size={32} />} title="No escrow invoices yet"
            description="Invoices with milestones or funded status will appear here."
            className="py-20" />
        ) : (
          <div className="space-y-4">
            {invoices.map(inv => {
              const milestones = inv.milestones ?? [];
              const released = milestones.filter(m => m.status === 'released').length;
              const isOpen = expanded === inv.id;
              const progress = milestones.length > 0 ? (released / milestones.length) * 100 : 0;

              return (
                <Card key={inv.id} padding="none">
                  {/* Invoice header */}
                  <button
                    className="w-full flex items-center gap-4 px-6 py-5 hover:bg-white/3 transition-colors text-left"
                    onClick={() => setExpanded(isOpen ? null : inv.id)}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <p className="text-sm font-semibold text-white">{inv.title}</p>
                        <InvoiceStatusBadge status={inv.status} />
                      </div>
                      <p className="text-xs text-white/40">
                        {inv.client?.name ?? 'No client'} · {generateInvoiceId(inv.id)} · {formatCurrency(inv.amount, inv.asset)}
                      </p>
                    </div>

                    {/* Progress */}
                    {milestones.length > 0 && (
                      <div className="hidden sm:flex flex-col items-end gap-1.5 min-w-[120px]">
                        <p className="text-xs text-white/40">{released}/{milestones.length} milestones</p>
                        <div className="w-28 h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-cyan-500 to-teal-400 rounded-full transition-all"
                            style={{ width: `${progress}%` }} />
                        </div>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      {!['disputed','paid'].includes(inv.status) && (
                        <button
                          onClick={e => { e.stopPropagation(); handleDispute(inv.id); }}
                          className="text-xs px-2.5 py-1 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                        >
                          Dispute
                        </button>
                      )}
                      {isOpen ? <ChevronUp size={16} className="text-white/30" /> : <ChevronDown size={16} className="text-white/30" />}
                    </div>
                  </button>

                  {/* Milestones expanded */}
                  {isOpen && milestones.length > 0 && (
                    <div className="border-t border-white/8 divide-y divide-white/5">
                      {milestones.map(m => {
                        const mAmount = m.amount ?? (inv.amount * (m.percentage ?? 0) / 100);
                        return (
                          <div key={m.id} className="flex items-center gap-4 px-6 py-4">
                            {/* Status dot */}
                            <div className={`w-2 h-2 rounded-full shrink-0 ${
                              m.status === 'released' ? 'bg-emerald-400' :
                              m.status === 'completed' ? 'bg-cyan-400' :
                              m.status === 'disputed' ? 'bg-red-400' : 'bg-white/20'
                            }`} />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-white">{m.label}</p>
                              <p className="text-xs text-white/40 mt-0.5">
                                {mAmount > 0 ? formatCurrency(mAmount, inv.asset) : ''}
                                {m.due_date ? ` · due ${formatDate(m.due_date)}` : ''}
                              </p>
                            </div>
                            <MilestoneStatusBadge status={m.status} />
                            <div className="flex gap-2">
                              {m.status === 'pending' && inv.status === 'funded' && (
                                <Button size="sm" variant="ghost"
                                  loading={actionLoading === m.id}
                                  onClick={() => handleMarkComplete(m.id)}>
                                  Mark complete
                                </Button>
                              )}
                              {m.status === 'completed' && inv.status === 'funded' && (
                                <Button size="sm" variant="secondary"
                                  loading={actionLoading === m.id}
                                  onClick={() => handleRelease(inv, m.id, mAmount)}>
                                  Release funds
                                </Button>
                              )}
                              {m.status === 'pending' && (
                                <button
                                  onClick={() => { setActionLoading(m.id); updateMilestoneStatus(m.id, 'disputed').then(load).finally(() => setActionLoading(null)); }}
                                  className="text-xs px-2.5 py-1 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors">
                                  Dispute
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {isOpen && milestones.length === 0 && (
                    <div className="border-t border-white/8 px-6 py-5">
                      <p className="text-sm text-white/30">No milestones defined for this invoice.</p>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
