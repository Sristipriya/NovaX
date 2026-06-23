'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/context/app-context';
import { Topbar } from '@/components/app/Topbar';
import { StatCard } from '@/components/ui/StatCard';
import { Card } from '@/components/ui/Card';
import { InvoiceStatusBadge, MilestoneStatusBadge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { PageLoader } from '@/components/ui/Spinner';
import { getAnalyticsSummary, getInvoices } from '@/lib/services/invoice-service';
import { formatCurrency, formatDate, generateInvoiceId } from '@/lib/utils/format';
import type { AnalyticsSummary, Invoice } from '@/lib/types/domain';
import { DollarSign, FileText, Clock, TrendingUp, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function OverviewPage() {
  const { currentOrg, currentWorkspace, isLoading } = useApp();
  const router = useRouter();
  const [summary, setSummary] = useState<AnalyticsSummary | null>(null);
  const [recentInvoices, setRecentInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isLoading) return;
    if (!currentOrg) { router.push('/app/onboarding'); return; }
    Promise.all([
      getAnalyticsSummary(currentOrg.id),
      getInvoices(currentOrg.id),
    ]).then(([s, inv]) => {
      setSummary(s);
      setRecentInvoices(inv.slice(0, 5));
    }).finally(() => setLoading(false));
  }, [currentOrg, isLoading, router]);

  if (isLoading || loading) return <PageLoader />;

  const asset = (currentWorkspace?.config as { preferred_asset?: string })?.preferred_asset ?? 'USDC';

  // Upcoming milestones
  const upcomingMs = recentInvoices.flatMap(inv =>
    (inv.milestones ?? []).filter(m => m.status === 'pending' || m.status === 'completed')
      .map(m => ({ ...m, invoice: inv }))
  ).slice(0, 4);

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <Topbar title="Overview" />
      <main className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Invoiced (30d)" value={formatCurrency(summary?.total_invoiced_30d ?? 0, asset, { compact: true })}
            icon={<DollarSign size={18} />} accent="cyan" />
          <StatCard label="Collected (30d)" value={formatCurrency(summary?.total_paid_30d ?? 0, asset, { compact: true })}
            icon={<TrendingUp size={18} />} accent="emerald" />
          <StatCard label="Outstanding" value={String(summary?.outstanding_count ?? 0)}
            sub="invoices" icon={<FileText size={18} />} accent="amber" />
          <StatCard label="Upcoming milestones" value={String(summary?.upcoming_milestones_count ?? 0)}
            sub="this week" icon={<Clock size={18} />} accent="violet" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue chart */}
          <Card className="lg:col-span-2" padding="md">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-sm font-semibold text-white">Revenue over time</h3>
                <p className="text-xs text-white/40 mt-0.5">Last 30 days</p>
              </div>
            </div>
            {(summary?.revenue_over_time?.length ?? 0) > 0 ? (
              <ResponsiveContainer width="100%" height={180}>
                <AreaChart data={summary!.revenue_over_time}>
                  <defs>
                    <linearGradient id="cyanGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#0a1628', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: 'white', fontSize: 12 }} />
                  <Area type="monotone" dataKey="amount" stroke="#06b6d4" strokeWidth={2} fill="url(#cyanGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <EmptyState title="No revenue data yet" description="Create and send invoices to see your revenue chart." className="py-10" />
            )}
          </Card>

          {/* Upcoming milestones */}
          <Card padding="md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-white">Upcoming milestones</h3>
              <Link href="/app/escrow" className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1">
                View all <ArrowRight size={11} />
              </Link>
            </div>
            {upcomingMs.length > 0 ? (
              <div className="space-y-3">
                {upcomingMs.map(m => (
                  <div key={m.id} className="flex items-start gap-3 p-3 rounded-xl bg-white/3 border border-white/5">
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-white truncate">{m.label}</p>
                      <p className="text-xs text-white/40 mt-0.5">{(m as { invoice: Invoice }).invoice.title}</p>
                      {m.due_date && <p className="text-xs text-white/30 mt-0.5">{formatDate(m.due_date)}</p>}
                    </div>
                    <MilestoneStatusBadge status={m.status} />
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState title="No upcoming milestones" className="py-8" />
            )}
          </Card>
        </div>

        {/* Recent invoices */}
        <Card padding="none">
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/8">
            <h3 className="text-sm font-semibold text-white">Recent invoices</h3>
            <Link href="/app/invoices" className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1">
              View all <ArrowRight size={11} />
            </Link>
          </div>
          {recentInvoices.length > 0 ? (
            <div className="divide-y divide-white/5">
              {recentInvoices.map(inv => (
                <Link key={inv.id} href={`/app/invoices/${inv.id}`}
                  className="flex items-center gap-4 px-6 py-4 hover:bg-white/3 transition-colors">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{inv.title}</p>
                    <p className="text-xs text-white/40 mt-0.5">{inv.client?.name ?? 'No client'} · {generateInvoiceId(inv.id)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-white">{formatCurrency(inv.amount, inv.asset)}</p>
                    <p className="text-xs text-white/40 mt-0.5">{formatDate(inv.due_date)}</p>
                  </div>
                  <InvoiceStatusBadge status={inv.status} />
                </Link>
              ))}
            </div>
          ) : (
            <EmptyState title="No invoices yet" description="Create your first invoice to get started."
              action={<Link href="/app/invoices" className="px-4 py-2 bg-cyan-500 text-navy-950 font-semibold rounded-xl text-sm">Create invoice</Link>}
              className="py-12" />
          )}
        </Card>
      </main>
    </div>
  );
}
