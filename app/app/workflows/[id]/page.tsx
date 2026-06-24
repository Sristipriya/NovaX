'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useApp } from '@/lib/context/app-context';
import { Topbar } from '@/components/app/Topbar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { InvoiceStatusBadge, MilestoneStatusBadge } from '@/components/ui/Badge';
import { PageLoader } from '@/components/ui/Spinner';
import { getInvoice, updateInvoiceStatus, updateMilestoneStatus, createPayment, getPayments } from '@/lib/services/invoice-service';
import { stellarEscrowAdapter } from '@/lib/adapters/stellar-escrow';
import { formatCurrency, formatDate, generateInvoiceId, generateMockStellarTxHash } from '@/lib/utils/format';
import type { Invoice, Payment } from '@/lib/types/domain';
import { ArrowLeft, ExternalLink, Copy, Check } from 'lucide-react';
import Link from 'next/link';

export default function InvoiceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { currentOrg } = useApp();
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const load = async () => {
    const [inv, pays] = await Promise.all([getInvoice(id), getPayments(id)]);
    setInvoice(inv); setPayments(pays); setLoading(false);
  };

  useEffect(() => { load(); }, [id]);

  const handleStatusChange = async (status: Invoice['status']) => {
    if (!invoice) return;
    try {
      setActionLoading(status);
      await updateInvoiceStatus(invoice.id, status);
      if (status === 'funded') {
        // Mocking the Soroban escrow lockup since it's not compiled locally
        const escrow = await stellarEscrowAdapter.createEscrow(invoice.id, invoice.asset, invoice.amount);
        await stellarEscrowAdapter.fundEscrow(escrow.escrow_address, invoice.amount);
        const txHash = generateMockStellarTxHash();
        await createPayment(invoice.id, null, invoice.amount, invoice.asset, txHash);
      }
      await load();
    } catch (err: any) {
      console.error(err);
      alert(`Error updating status: ${err.message || 'Unknown error'}`);
    } finally {
      setActionLoading(null);
    }
  };

  const handleReleaseMilestone = async (milestoneId: string, amount: number) => {
    if (!invoice) return;
    try {
      setActionLoading(milestoneId);
      // Mocking Soroban release call
      await updateMilestoneStatus(milestoneId, 'released');
      const txHash = generateMockStellarTxHash();
      await createPayment(invoice.id, milestoneId, amount, invoice.asset, txHash);
      await load();
    } catch (err: any) {
      console.error(err);
      alert(`Error releasing milestone: ${err.message || 'Unknown error'}`);
    } finally {
      setActionLoading(null);
    }
  };

  const copyId = () => { navigator.clipboard.writeText(generateInvoiceId(id)); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  if (loading) return <PageLoader />;
  if (!invoice) return <div className="flex-1 flex items-center justify-center text-white/40">Invoice not found.</div>;

  const milestones = invoice.milestones ?? [];
  const totalReleased = payments.reduce((s, p) => s + p.amount, 0);

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <Topbar title="Invoice detail" />
      <main className="flex-1 overflow-y-auto p-6 space-y-5">
        {/* Back */}
        <button onClick={() => router.back()} className="flex items-center gap-1.5 text-sm text-white/40 hover:text-white transition-colors">
          <ArrowLeft size={14} /> Back to invoices
        </button>

        {/* Header card */}
        <Card padding="md">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-xl font-bold text-white">{invoice.title}</h2>
                <InvoiceStatusBadge status={invoice.status} />
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-white/30">{generateInvoiceId(invoice.id)}</span>
                <button onClick={copyId} className="text-white/30 hover:text-white/60 transition-colors">
                  {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                </button>
              </div>
              {invoice.description && <p className="mt-3 text-sm text-white/50">{invoice.description}</p>}
            </div>
            <div className="text-right">
              <p className="text-3xl font-black text-white">{formatCurrency(invoice.amount, invoice.asset)}</p>
              {invoice.amount_home_currency && (
                <p className="text-sm text-white/40 mt-1">≈ {invoice.amount_home_currency.toLocaleString()} {invoice.home_currency}</p>
              )}
            </div>
          </div>

          <div className="mt-5 pt-5 border-t border-white/8 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div><p className="text-xs text-white/40">Client</p><p className="text-sm font-medium text-white mt-1">{invoice.client?.name ?? '—'}</p></div>
            <div><p className="text-xs text-white/40">Due date</p><p className="text-sm font-medium text-white mt-1">{formatDate(invoice.due_date)}</p></div>
            <div><p className="text-xs text-white/40">Asset</p><p className="text-sm font-medium text-white mt-1">{invoice.asset}</p></div>
            <div><p className="text-xs text-white/40">Released</p><p className="text-sm font-medium text-emerald-400 mt-1">{formatCurrency(totalReleased, invoice.asset)}</p></div>
          </div>

          {/* Actions */}
          <div className="mt-5 flex flex-wrap gap-3">
            {invoice.status === 'draft' && (
              <Button size="sm" loading={actionLoading === 'sent'} onClick={() => handleStatusChange('sent')}>Send invoice</Button>
            )}
            {invoice.status === 'sent' && (
              <Button size="sm" variant="secondary" loading={actionLoading === 'funded'} onClick={() => handleStatusChange('funded')}>Mark as funded</Button>
            )}
            {invoice.status === 'funded' && milestones.length === 0 && (
              <Button size="sm" variant="secondary" loading={actionLoading === 'paid'} onClick={() => handleStatusChange('paid')}>Mark as paid</Button>
            )}
            {!['disputed','paid'].includes(invoice.status) && (
              <Button size="sm" variant="destructive" loading={actionLoading === 'disputed'} onClick={() => handleStatusChange('disputed')}>Mark disputed</Button>
            )}
          </div>
        </Card>

        {/* Stellar note */}
        {invoice.status === 'funded' && (
          <div className="rounded-xl bg-violet-500/8 border border-violet-500/20 px-4 py-3 flex items-center gap-3">
            <div className="flex-1">
              <p className="text-xs font-semibold text-violet-400 mb-0.5">Stellar escrow active</p>
              <p className="text-xs text-white/40 font-mono">{payments[0]?.stellar_tx_hash?.slice(0,32)}…</p>
            </div>
            <ExternalLink size={14} className="text-violet-400/60" />
          </div>
        )}

        {/* Milestones */}
        {milestones.length > 0 && (
          <Card padding="none">
            <div className="px-6 py-4 border-b border-white/8">
              <h3 className="text-sm font-semibold text-white">Milestones</h3>
            </div>
            <div className="divide-y divide-white/5">
              {milestones.map(m => (
                <div key={m.id} className="flex items-center gap-4 px-6 py-4">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">{m.label}</p>
                    <p className="text-xs text-white/40 mt-0.5">
                      {m.amount ? formatCurrency(m.amount, invoice.asset) : m.percentage ? `${m.percentage}%` : ''}
                      {m.due_date && ` · due ${formatDate(m.due_date)}`}
                    </p>
                  </div>
                  <MilestoneStatusBadge status={m.status} />
                  {m.status === 'completed' && invoice.status === 'funded' && (
                    <Button size="sm" variant="secondary"
                      loading={actionLoading === m.id}
                      onClick={() => handleReleaseMilestone(m.id, m.amount ?? (invoice.amount * (m.percentage ?? 0) / 100))}>
                      Release funds
                    </Button>
                  )}
                  {m.status === 'pending' && invoice.status === 'funded' && (
                    <Button size="sm" variant="ghost"
                      loading={actionLoading === m.id}
                      onClick={async () => { setActionLoading(m.id); await updateMilestoneStatus(m.id, 'completed'); await load(); setActionLoading(null); }}>
                      Mark complete
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Payment history */}
        {payments.length > 0 && (
          <Card padding="none">
            <div className="px-6 py-4 border-b border-white/8">
              <h3 className="text-sm font-semibold text-white">Payment history</h3>
            </div>
            <div className="divide-y divide-white/5">
              {payments.map(p => (
                <div key={p.id} className="flex items-center gap-4 px-6 py-4">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">{formatCurrency(p.amount, p.asset ?? invoice.asset)}</p>
                    <p className="text-xs font-mono text-white/30 mt-0.5">{p.stellar_tx_hash?.slice(0,40)}…</p>
                  </div>
                  <span className="text-xs text-emerald-400 font-medium">{p.status}</span>
                  <span className="text-xs text-white/30">{formatDate(p.created_at)}</span>
                </div>
              ))}
            </div>
          </Card>
        )}
      </main>
    </div>
  );
}
