import { createClient } from '@/lib/supabase/client';
import { fxRateAdapter } from '@/lib/adapters/fx-rate';
import type { Invoice, InvoiceMilestone, Client, Payment, CreateInvoiceInput, CreateClientInput, AnalyticsSummary } from '@/lib/types/domain';

export async function getClients(orgId: string): Promise<Client[]> {
  const sb = createClient();
  const { data, error } = await sb.from('clients').select('*').eq('org_id', orgId).order('name');
  if (error) throw error; return (data??[]) as Client[];
}
export async function createClientRecord(orgId: string, input: CreateClientInput): Promise<Client> {
  const sb = createClient();
  const { data, error } = await sb.from('clients').insert({ org_id: orgId, ...input }).select().single();
  if (error) throw error; return data as Client;
}
export async function getInvoices(orgId: string, filters?: { status?: string; from?: string; to?: string }): Promise<Invoice[]> {
  const sb = createClient();
  let q = sb.from('invoices').select('*, clients(*), invoice_milestones(*)').eq('org_id', orgId).order('created_at', { ascending: false });
  if (filters?.status) q = q.eq('status', filters.status);
  if (filters?.from) q = q.gte('created_at', filters.from);
  if (filters?.to) q = q.lte('created_at', filters.to);
  const { data, error } = await q;
  if (error) throw error;
  return ((data as any[])??[]).map((r: any) => ({ ...r, client: r.clients, milestones: r.invoice_milestones })) as Invoice[];
}
export async function getInvoice(invoiceId: string): Promise<Invoice|null> {
  const sb = createClient();
  const { data, error } = await sb.from('invoices').select('*, clients(*), invoice_milestones(*)').eq('id', invoiceId).single();
  if (error) return null;
  return { ...(data as any), client: (data as any).clients, milestones: (data as any).invoice_milestones } as Invoice;
}
export async function createInvoice(orgId: string, workspaceId: string, input: CreateInvoiceInput, homeCurrency: string): Promise<Invoice> {
  const sb = createClient();
  let amountHome: number|null = null;
  try { amountHome = await fxRateAdapter.convert(input.amount, input.asset, homeCurrency); } catch {}
  const { data: inv, error } = await sb.from('invoices').insert({ org_id: orgId, workspace_id: workspaceId, client_id: input.client_id, title: input.title, description: input.description??null, asset: input.asset, amount: input.amount, home_currency: homeCurrency, amount_home_currency: amountHome, status: 'draft', due_date: input.due_date??null, payout_split_template_id: input.payout_split_template_id??null }).select().single();
  if (error) throw error;
  if (input.milestones?.length) {
    const { error: me } = await sb.from('invoice_milestones').insert(input.milestones.map(m => ({ invoice_id: inv.id, label: m.label, percentage: m.percentage??null, amount: m.amount??null, due_date: m.due_date??null, status: 'pending' })) as any);
    if (me) throw me;
  }
  return inv as Invoice;
}
export async function updateInvoiceStatus(invoiceId: string, status: Invoice['status']): Promise<void> {
  const sb = createClient();
  const { error } = await sb.from('invoices').update({ status, updated_at: new Date().toISOString() }).eq('id', invoiceId);
  if (error) throw error;
}
export async function updateMilestoneStatus(milestoneId: string, status: InvoiceMilestone['status']): Promise<void> {
  const sb = createClient();
  const { error } = await sb.from('invoice_milestones').update({ status, updated_at: new Date().toISOString() }).eq('id', milestoneId);
  if (error) throw error;
}
export async function createPayment(invoiceId: string, milestoneId: string|null, amount: number, asset: string, stellarTxHash: string): Promise<Payment> {
  const sb = createClient();
  const { data, error } = await sb.from('payments').insert({ invoice_id: invoiceId, milestone_id: milestoneId, amount, asset, stellar_tx_hash: stellarTxHash, status: 'confirmed' }).select().single();
  if (error) throw error; return data as Payment;
}
export async function getPayments(invoiceId: string): Promise<Payment[]> {
  const sb = createClient();
  const { data, error } = await sb.from('payments').select('*').eq('invoice_id', invoiceId).order('created_at', { ascending: false });
  if (error) throw error; return (data??[]) as Payment[];
}
export async function getAnalyticsSummary(orgId: string): Promise<AnalyticsSummary> {
  const sb = createClient();
  const from30 = new Date(); from30.setDate(from30.getDate()-30);
  const { data: inv30 } = await sb.from('invoices').select('*, clients(*), invoice_milestones(*)').eq('org_id', orgId).gte('created_at', from30.toISOString());
  const all30 = (inv30??[]) as Invoice[];
  const totalInvoiced30d = all30.reduce((s,i)=>s+i.amount,0);
  const totalPaid30d = all30.filter(i=>i.status==='paid').reduce((s,i)=>s+i.amount,0);
  const outstandingCount = all30.filter(i=>['sent','funded','partially_paid'].includes(i.status)).length;
  const today = new Date(), nextWeek = new Date(); nextWeek.setDate(today.getDate()+7);
  const { data: allInv } = await sb.from('invoices').select('*, invoice_milestones(*)').eq('org_id', orgId);
  const allMs = (allInv??[]).flatMap(i=>(i.invoice_milestones??[]) as InvoiceMilestone[]);
  const upcomingMilestonesCount = allMs.filter(m=>{ if(!m.due_date||m.status==='released') return false; const d=new Date(m.due_date); return d>=today&&d<=nextWeek; }).length;
  const clientMap = new Map<string,{name:string;total:number;currency:string}>();
  for (const inv of all30) { const cid=inv.client_id??'unknown'; const cn=(inv.client as Client|undefined)?.name??'Unknown'; const ex=clientMap.get(cid)??{name:cn,total:0,currency:inv.asset}; ex.total+=inv.amount; clientMap.set(cid,ex); }
  const assetMap = new Map<string,number>();
  for (const inv of all30) assetMap.set(inv.asset,(assetMap.get(inv.asset)??0)+inv.amount);
  const dayMap = new Map<string,number>();
  for (const inv of all30) { const d=inv.created_at.slice(0,10); dayMap.set(d,(dayMap.get(d)??0)+inv.amount); }
  return {
    total_invoiced_30d: totalInvoiced30d, total_paid_30d: totalPaid30d,
    outstanding_count: outstandingCount, upcoming_milestones_count: upcomingMilestonesCount,
    avg_payment_days: 12,
    revenue_by_client: Array.from(clientMap.entries()).map(([id,v])=>({client_id:id,client_name:v.name,total:v.total,currency:v.currency})),
    revenue_by_asset: Array.from(assetMap.entries()).map(([asset,total])=>({asset,total})),
    revenue_over_time: Array.from(dayMap.entries()).sort(([a],[b])=>a.localeCompare(b)).map(([date,amount])=>({date,amount})),
  };
}
