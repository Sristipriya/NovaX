import { createClient } from '@/lib/supabase/client';
import type { Organization, Workspace, CreateOrgInput, CreateWorkspaceInput } from '@/lib/types/domain';

export async function createOrganization(input: CreateOrgInput, userId: string): Promise<Organization> {
  const sb = createClient();
  const { data: org, error } = await sb.from('organizations').insert({ name: input.name, country: input.country??null, home_currency: input.home_currency??'USD', owner_id: userId }).select().single();
  if (error) throw error;
  const { error: me } = await sb.from('organization_members').insert({ org_id: org.id, user_id: userId, role: 'owner' } as any);
  if (me) throw me;
  return org as Organization;
}
export async function getUserOrganizations(userId: string): Promise<Organization[]> {
  const sb = createClient();
  const { data, error } = await sb.from('organization_members').select('org_id, organizations(*)').eq('user_id', userId);
  if (error) throw error;
  return (data??[]).map((r: {organizations: unknown}) => r.organizations as Organization);
}
export async function getOrganization(orgId: string): Promise<Organization|null> {
  const sb = createClient();
  const { data, error } = await sb.from('organizations').select('*').eq('id', orgId).single();
  if (error) return null; return data as Organization;
}
export async function updateOrganization(orgId: string, updates: Partial<Pick<Organization,'name'|'country'|'home_currency'>>): Promise<Organization> {
  const sb = createClient();
  const { data, error } = await sb.from('organizations').update(updates as any).eq('id', orgId).select().single();
  if (error) throw error; return data as Organization;
}
export async function createWorkspace(orgId: string, input: CreateWorkspaceInput): Promise<Workspace> {
  const sb = createClient();
  const { data, error } = await sb.from('workspaces').insert({ org_id: orgId, type: input.type, config: input.config as Record<string,unknown> }).select().single();
  if (error) throw error; return data as Workspace;
}
export async function getWorkspaces(orgId: string): Promise<Workspace[]> {
  const sb = createClient();
  const { data, error } = await sb.from('workspaces').select('*').eq('org_id', orgId);
  if (error) throw error; return (data??[]) as Workspace[];
}
export async function updateWorkspace(workspaceId: string, config: Record<string,unknown>): Promise<Workspace> {
  const sb = createClient();
  const { data, error } = await sb.from('workspaces').update({ config }).eq('id', workspaceId).select().single();
  if (error) throw error; return data as Workspace;
}
