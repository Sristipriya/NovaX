export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: { id: string; full_name: string | null; avatar_url: string | null; created_at: string; updated_at: string; };
        Insert: { id: string; full_name?: string | null; avatar_url?: string | null; };
        Update: { full_name?: string | null; avatar_url?: string | null; updated_at?: string; };
      };
      organizations: {
        Row: { id: string; owner_id: string | null; name: string; country: string | null; home_currency: string | null; created_at: string; };
        Insert: { id?: string; owner_id?: string | null; name: string; country?: string | null; home_currency?: string | null; };
        Update: { name?: string; country?: string | null; home_currency?: string | null; };
      };
      organization_members: {
        Row: { id: string; org_id: string; user_id: string; role: string; created_at: string; };
        Insert: { id?: string; org_id: string; user_id: string; role?: string; };
        Update: { role?: string; };
      };
      workspaces: {
        Row: { id: string; org_id: string; type: string; config: Json; created_at: string; };
        Insert: { id?: string; org_id: string; type?: string; config?: Json; };
        Update: { type?: string; config?: Json; };
      };
      clients: {
        Row: { id: string; org_id: string; name: string; email: string | null; stellar_address: string | null; created_at: string; };
        Insert: { id?: string; org_id: string; name: string; email?: string | null; stellar_address?: string | null; };
        Update: { name?: string; email?: string | null; stellar_address?: string | null; };
      };
      payout_split_templates: {
        Row: { id: string; org_id: string; name: string; created_at: string; };
        Insert: { id?: string; org_id: string; name: string; };
        Update: { name?: string; };
      };
      payout_split_template_items: {
        Row: { id: string; template_id: string; label: string; wallet_address: string; percentage: number; created_at: string; };
        Insert: { id?: string; template_id: string; label: string; wallet_address: string; percentage: number; };
        Update: { label?: string; wallet_address?: string; percentage?: number; };
      };
      invoices: {
        Row: { id: string; org_id: string; workspace_id: string; client_id: string | null; title: string; description: string | null; asset: string; amount: number; home_currency: string | null; amount_home_currency: number | null; status: string; due_date: string | null; payout_split_template_id: string | null; created_at: string; updated_at: string; };
        Insert: { id?: string; org_id: string; workspace_id: string; client_id?: string | null; title: string; description?: string | null; asset?: string; amount: number; home_currency?: string | null; amount_home_currency?: number | null; status?: string; due_date?: string | null; payout_split_template_id?: string | null; };
        Update: { client_id?: string | null; title?: string; description?: string | null; asset?: string; amount?: number; home_currency?: string | null; amount_home_currency?: number | null; status?: string; due_date?: string | null; payout_split_template_id?: string | null; updated_at?: string; };
      };
      invoice_milestones: {
        Row: { id: string; invoice_id: string; label: string; percentage: number | null; amount: number | null; status: string; due_date: string | null; created_at: string; updated_at: string; };
        Insert: { id?: string; invoice_id: string; label: string; percentage?: number | null; amount?: number | null; status?: string; due_date?: string | null; };
        Update: { label?: string; percentage?: number | null; amount?: number | null; status?: string; due_date?: string | null; updated_at?: string; };
      };
      payments: {
        Row: { id: string; invoice_id: string; milestone_id: string | null; amount: number; asset: string | null; stellar_tx_hash: string | null; status: string; created_at: string; };
        Insert: { id?: string; invoice_id: string; milestone_id?: string | null; amount: number; asset?: string | null; stellar_tx_hash?: string | null; status?: string; };
        Update: { stellar_tx_hash?: string | null; status?: string; };
      };
      ai_assistant_logs: {
        Row: { id: string; org_id: string; user_id: string | null; context: Json; prompt: string; response: string; created_at: string; };
        Insert: { id?: string; org_id: string; user_id?: string | null; context?: Json; prompt: string; response: string; };
        Update: Record<string, never>;
      };
    };
    Views: Record<string, never>;
    Functions: { is_org_member: { Args: { org_id: string }; Returns: boolean; }; };
    Enums: Record<string, never>;
  };
}
