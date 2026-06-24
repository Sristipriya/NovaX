import { createClient } from '@/lib/supabase/client';
import type { PayoutSplitTemplate, CreatePayoutSplitTemplateInput } from '@/lib/types/domain';

export async function getPayoutSplitTemplates(orgId: string): Promise<PayoutSplitTemplate[]> {
  const sb = createClient();
  const { data, error } = await sb.from('payout_split_templates').select('*, payout_split_template_items(*)').eq('org_id', orgId).order('created_at', { ascending: false });
  if (error) throw error;
  return ((data as any[])??[]).map((r: any) => ({ ...r, items: r.payout_split_template_items })) as PayoutSplitTemplate[];
}
export async function createPayoutSplitTemplate(orgId: string, input: CreatePayoutSplitTemplateInput): Promise<PayoutSplitTemplate> {
  const sb = createClient();
  const { data: t, error } = await sb.from('payout_split_templates').insert({ org_id: orgId, name: input.name }).select().single();
  if (error) throw error;
  if (input.items.length) { const { error: ie } = await sb.from('payout_split_template_items').insert(input.items.map(i => ({ template_id: t.id, ...i })) as any); if (ie) throw ie; }
  return { ...(t as any), items: input.items.map((i,idx) => ({ ...i, id: String(idx), template_id: (t as any).id, created_at: (t as any).created_at })) } as PayoutSplitTemplate;
}
export async function updatePayoutSplitTemplate(templateId: string, name: string, items: Array<{label:string;wallet_address:string;percentage:number}>): Promise<void> {
  const sb = createClient();
  await sb.from('payout_split_templates').update({ name }).eq('id', templateId);
  await sb.from('payout_split_template_items').delete().eq('template_id', templateId);
  if (items.length) await sb.from('payout_split_template_items').insert(items.map(i => ({ template_id: templateId, ...i })) as any);
}
export async function deletePayoutSplitTemplate(templateId: string): Promise<void> {
  const sb = createClient();
  const { error } = await sb.from('payout_split_templates').delete().eq('id', templateId);
  if (error) throw error;
}
