export type InvoiceStatus = 'draft' | 'sent' | 'funded' | 'partially_paid' | 'paid' | 'disputed';
export type MilestoneStatus = 'pending' | 'completed' | 'released' | 'disputed';
export type PaymentStatus = 'pending' | 'confirmed' | 'failed';
export type WorkspaceType = 'freelancer' | 'aid' | 'marketplace';
export type OrgMemberRole = 'owner' | 'member';

export interface Profile {
  id: string; full_name: string | null; avatar_url: string | null;
  created_at: string; updated_at: string;
}
export interface Organization {
  id: string; owner_id: string | null; name: string;
  country: string | null; home_currency: string | null; created_at: string;
}
export interface OrganizationMember {
  id: string; org_id: string; user_id: string; role: OrgMemberRole; created_at: string;
}
export interface WorkspaceConfig {
  preferred_asset?: string;
  home_currency?: string;
  modules_enabled?: string[];
}
export interface Workspace {
  id: string; org_id: string; type: WorkspaceType;
  config: WorkspaceConfig; created_at: string;
}
export interface Client {
  id: string; org_id: string; name: string;
  email: string | null; stellar_address: string | null; created_at: string;
}
export interface Invoice {
  id: string; org_id: string; workspace_id: string; client_id: string | null;
  title: string; description: string | null; asset: string; amount: number;
  home_currency: string | null; amount_home_currency: number | null;
  status: InvoiceStatus; due_date: string | null;
  payout_split_template_id: string | null;
  created_at: string; updated_at: string;
  client?: Client; milestones?: InvoiceMilestone[];
}
export interface InvoiceMilestone {
  id: string; invoice_id: string; label: string;
  percentage: number | null; amount: number | null;
  status: MilestoneStatus; due_date: string | null;
  created_at: string; updated_at: string;
}
export interface Payment {
  id: string; invoice_id: string; milestone_id: string | null;
  amount: number; asset: string | null; stellar_tx_hash: string | null;
  status: PaymentStatus; created_at: string;
}
export interface PayoutSplitTemplate {
  id: string; org_id: string; name: string; created_at: string;
  items?: PayoutSplitTemplateItem[];
}
export interface PayoutSplitTemplateItem {
  id: string; template_id: string; label: string;
  wallet_address: string; percentage: number; created_at: string;
}
export interface AIAssistantLog {
  id: string; org_id: string; user_id: string | null;
  context: Record<string, unknown>; prompt: string; response: string; created_at: string;
}
export interface CreateInvoiceInput {
  client_id: string | null; title: string; description?: string;
  asset: string; amount: number; due_date?: string;
  milestones?: CreateMilestoneInput[];
  payout_split_template_id?: string;
}
export interface CreateMilestoneInput {
  label: string; percentage?: number; amount?: number; due_date?: string;
}
export interface CreateClientInput {
  name: string; email?: string; stellar_address?: string;
}
export interface CreateOrgInput {
  name: string; country?: string; home_currency?: string;
}
export interface CreateWorkspaceInput {
  type: WorkspaceType; config: WorkspaceConfig;
}
export interface CreatePayoutSplitTemplateInput {
  name: string;
  items: Array<{ label: string; wallet_address: string; percentage: number }>;
}
export interface RevenueByClient {
  client_id: string; client_name: string; total: number; currency: string;
}
export interface RevenueByAsset { asset: string; total: number; }
export interface AnalyticsSummary {
  total_invoiced_30d: number; total_paid_30d: number;
  outstanding_count: number; upcoming_milestones_count: number;
  avg_payment_days: number;
  revenue_by_client: RevenueByClient[];
  revenue_by_asset: RevenueByAsset[];
  revenue_over_time: Array<{ date: string; amount: number }>;
}
