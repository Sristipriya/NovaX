'use client';
import { useEffect, useState, useCallback } from 'react';
import { useApp } from '@/lib/context/app-context';
import { Topbar } from '@/components/app/Topbar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatCard } from '@/components/ui/StatCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { PageLoader } from '@/components/ui/Spinner';
import { getAnalyticsSummary, getInvoices } from '@/lib/services/invoice-service';
import { exportToCSV, formatCurrency, formatDate, generateInvoiceId } from '@/lib/utils/format';
import type { AnalyticsSummary, Invoice } from '@/lib/types/domain';
import { Download, BarChart3, TrendingUp, Users, Clock } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, AreaChart, Area
} from 'recharts';

const COLORS = ['#06b6d4', '#8b5cf6', '#2dd4bf', '#f59e0b', '#ec4899'];

export default function AnalyticsPage() {
  const { currentOrg, isLoading } = useApp();
  const [summary, setSummary] = useState<AnalyticsSummary | null>(null);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!currentOrg) return;
    setLoading(true);
    const [s, inv] = await Promise.all([getAnalyticsSummary(currentOrg.id), getInvoices(currentOrg.id)]);
    setSummary(s); setInvoices(inv);
    setLoading(false);
  }, [currentOrg]);

  useEffect(() => { if (!isLoading) load(); }, [isLoading, load]);

  const handleExportCSV = () => {
    const rows = invoices.map(inv => ({
      id: generateInvoiceId(inv.id),
      title: inv.title,
      client: inv.client?.name ?? '',
      asset: inv.asset,
      amount: inv.amount,
      home_currency: inv.home_currency ?? '',
      amount_home_currency: inv.amount_home_currency ?? '',
      status: inv.status,
      due_date: formatDate(inv.due_date),
      created_at: formatDate(inv.created_at),
    }));
    exportToCSV(rows, `novax-invoices-${new Date().toISOString().slice(0,10)}.csv`);
  };

  const handleExportTaxReport = () => {
    const paid = invoices.filter(i => i.status === 'paid');
    const rows = paid.map(inv => ({
      invoice_id: generateInvoiceId(inv.id),
      description: inv.title,
      client: inv.client?.name ?? '',
      asset: inv.asset,
      amount_crypto: inv.amount,
      home_currency: inv.home_currency ?? '',
      amount_local: inv.amount_home_currency ?? '',
      date_paid: formatDate(inv.updated_at),
    }));
    exportToCSV(rows, `novax-tax-report-${new Date().getFullYear()}.csv`);
  };

  if (isLoading || loading) return <PageLoader />;

  const hasData = (summary?.revenue_over_time?.length ?? 0) > 0;

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <Topbar title="Analytics" />
      <main className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Export buttons */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-white/50">Revenue and payment analytics for your workspace.</p>
          <div className="flex gap-3">
            <Button variant="ghost" size="sm" leftIcon={<Download size={14} />} onClick={handleExportCSV}>
              Export CSV
            </Button>
            <Button variant="outline" size="sm" leftIcon={<Download size={14} />} onClick={handleExportTaxReport}>
              Tax report
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Total invoiced (30d)" value={formatCurrency(summary?.total_invoiced_30d ?? 0, 'USDC', { compact: true })}
            icon={<TrendingUp size={18} />} accent="cyan" />
          <StatCard label="Total collected (30d)" value={formatCurrency(summary?.total_paid_30d ?? 0, 'USDC', { compact: true })}
            icon={<BarChart3 size={18} />} accent="emerald" />
          <StatCard label="Top clients" value={String(summary?.revenue_by_client?.length ?? 0)}
            icon={<Users size={18} />} accent="violet" />
          <StatCard label="Avg. payment time" value={`${summary?.avg_payment_days ?? 0}d`}
            sub="from sent to paid" icon={<Clock size={18} />} accent="amber" />
        </div>

        {!hasData ? (
          <EmptyState icon={<BarChart3 size={32} />} title="No analytics data yet"
            description="Create and send invoices to start seeing analytics." className="py-20" />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Revenue over time */}
            <Card className="lg:col-span-2" padding="md">
              <h3 className="text-sm font-semibold text-white mb-5">Revenue over time (30d)</h3>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={summary!.revenue_over_time}>
                  <defs>
                    <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#0a1628', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: 'white', fontSize: 12 }} />
                  <Area type="monotone" dataKey="amount" stroke="#06b6d4" strokeWidth={2} fill="url(#areaGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </Card>

            {/* Revenue by asset */}
            <Card padding="md">
              <h3 className="text-sm font-semibold text-white mb-5">Revenue by asset</h3>
              {(summary?.revenue_by_asset?.length ?? 0) > 0 ? (
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={summary!.revenue_by_asset} dataKey="total" nameKey="asset" cx="50%" cy="50%" outerRadius={70} label={({ asset, percent }) => `${asset} ${(percent*100).toFixed(0)}%`}>
                      {summary!.revenue_by_asset.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: '#0a1628', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: 'white', fontSize: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
              ) : <EmptyState title="No data" className="py-8" />}
            </Card>

            {/* Revenue by client */}
            <Card className="lg:col-span-2" padding="md">
              <h3 className="text-sm font-semibold text-white mb-5">Revenue by client</h3>
              {(summary?.revenue_by_client?.length ?? 0) > 0 ? (
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={summary!.revenue_by_client.slice(0,5)} layout="vertical">
                    <XAxis type="number" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis type="category" dataKey="client_name" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11 }} axisLine={false} tickLine={false} width={100} />
                    <Tooltip contentStyle={{ background: '#0a1628', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: 'white', fontSize: 12 }} />
                    <Bar dataKey="total" fill="#8b5cf6" radius={[0,6,6,0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : <EmptyState title="No client data" className="py-8" />}
            </Card>

            {/* Top clients table */}
            <Card padding="md">
              <h3 className="text-sm font-semibold text-white mb-4">Top clients</h3>
              <div className="space-y-3">
                {(summary?.revenue_by_client ?? []).slice(0,3).map((c, i) => (
                  <div key={c.client_id} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                      style={{ background: COLORS[i] + '25', color: COLORS[i] }}>
                      {i+1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">{c.client_name}</p>
                    </div>
                    <p className="text-sm font-semibold text-white">{formatCurrency(c.total, c.currency, { compact: true })}</p>
                  </div>
                ))}
                {(summary?.revenue_by_client?.length ?? 0) === 0 && <EmptyState title="No data" className="py-4" />}
              </div>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}
