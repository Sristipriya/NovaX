-- ============================================================
-- NovaX v1 — Supabase Schema + RLS Policies
-- Run this in your Supabase SQL editor
-- ============================================================

create extension if not exists "uuid-ossp";

-- 1. profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 2. organizations
create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id) on delete set null,
  name text not null,
  country text,
  home_currency text default 'USD',
  created_at timestamptz default now()
);

-- 3. organization_members
create table if not exists public.organization_members (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.organizations(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  role text not null default 'member',
  created_at timestamptz default now(),
  unique(org_id, user_id)
);

-- 4. workspaces
create table if not exists public.workspaces (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.organizations(id) on delete cascade,
  type text not null default 'freelancer',
  config jsonb default '{}',
  created_at timestamptz default now()
);

-- 5. clients
create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.organizations(id) on delete cascade,
  name text not null,
  email text,
  stellar_address text,
  created_at timestamptz default now()
);

-- 6. payout_split_templates
create table if not exists public.payout_split_templates (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.organizations(id) on delete cascade,
  name text not null,
  created_at timestamptz default now()
);

-- 7. payout_split_template_items
create table if not exists public.payout_split_template_items (
  id uuid primary key default gen_random_uuid(),
  template_id uuid references public.payout_split_templates(id) on delete cascade,
  label text not null,
  wallet_address text not null,
  percentage numeric not null check (percentage >= 0 and percentage <= 100),
  created_at timestamptz default now()
);

-- 8. invoices
create table if not exists public.invoices (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.organizations(id) on delete cascade,
  workspace_id uuid references public.workspaces(id) on delete cascade,
  client_id uuid references public.clients(id) on delete set null,
  title text not null,
  description text,
  asset text not null default 'USDC',
  amount numeric not null,
  home_currency text,
  amount_home_currency numeric,
  status text not null default 'draft',
  due_date date,
  payout_split_template_id uuid references public.payout_split_templates(id) on delete set null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 9. invoice_milestones
create table if not exists public.invoice_milestones (
  id uuid primary key default gen_random_uuid(),
  invoice_id uuid references public.invoices(id) on delete cascade,
  label text not null,
  percentage numeric,
  amount numeric,
  status text not null default 'pending',
  due_date date,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 10. payments
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  invoice_id uuid references public.invoices(id) on delete cascade,
  milestone_id uuid references public.invoice_milestones(id) on delete set null,
  amount numeric not null,
  asset text,
  stellar_tx_hash text,
  status text not null default 'pending',
  created_at timestamptz default now()
);

-- 11. ai_assistant_logs
create table if not exists public.ai_assistant_logs (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references public.organizations(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  context jsonb default '{}',
  prompt text not null,
  response text not null,
  created_at timestamptz default now()
);

-- updated_at trigger
create or replace function public.handle_updated_at()
returns trigger as $$
begin new.updated_at = now(); return new; end;
$$ language plpgsql;

create trigger on_profiles_updated before update on public.profiles for each row execute procedure public.handle_updated_at();
create trigger on_invoices_updated before update on public.invoices for each row execute procedure public.handle_updated_at();
create trigger on_milestones_updated before update on public.invoice_milestones for each row execute procedure public.handle_updated_at();

-- auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();

-- RLS
alter table public.profiles enable row level security;
alter table public.organizations enable row level security;
alter table public.organization_members enable row level security;
alter table public.workspaces enable row level security;
alter table public.clients enable row level security;
alter table public.payout_split_templates enable row level security;
alter table public.payout_split_template_items enable row level security;
alter table public.invoices enable row level security;
alter table public.invoice_milestones enable row level security;
alter table public.payments enable row level security;
alter table public.ai_assistant_logs enable row level security;

create or replace function public.is_org_member(org_id uuid)
returns boolean as $$
  select exists (
    select 1 from public.organization_members
    where organization_members.org_id = $1 and organization_members.user_id = auth.uid()
  );
$$ language sql security definer stable;

-- profiles
create policy "profiles: select own" on public.profiles for select using (id = auth.uid());
create policy "profiles: insert own" on public.profiles for insert with check (id = auth.uid());
create policy "profiles: update own" on public.profiles for update using (id = auth.uid());

-- organizations
create policy "orgs: member select" on public.organizations for select using (public.is_org_member(id) or owner_id = auth.uid());
create policy "orgs: owner insert" on public.organizations for insert with check (owner_id = auth.uid());
create policy "orgs: owner update" on public.organizations for update using (owner_id = auth.uid());
create policy "orgs: owner delete" on public.organizations for delete using (owner_id = auth.uid());

-- organization_members
create policy "org_members: member select" on public.organization_members for select using (public.is_org_member(org_id));
create policy "org_members: owner insert" on public.organization_members for insert with check (exists (select 1 from public.organizations where id = org_id and owner_id = auth.uid()));
create policy "org_members: owner delete" on public.organization_members for delete using (exists (select 1 from public.organizations where id = org_id and owner_id = auth.uid()));

-- workspaces
create policy "workspaces: member select" on public.workspaces for select using (public.is_org_member(org_id));
create policy "workspaces: member insert" on public.workspaces for insert with check (public.is_org_member(org_id));
create policy "workspaces: member update" on public.workspaces for update using (public.is_org_member(org_id));

-- clients
create policy "clients: member select" on public.clients for select using (public.is_org_member(org_id));
create policy "clients: member insert" on public.clients for insert with check (public.is_org_member(org_id));
create policy "clients: member update" on public.clients for update using (public.is_org_member(org_id));
create policy "clients: member delete" on public.clients for delete using (public.is_org_member(org_id));

-- payout_split_templates
create policy "split_templates: member select" on public.payout_split_templates for select using (public.is_org_member(org_id));
create policy "split_templates: member insert" on public.payout_split_templates for insert with check (public.is_org_member(org_id));
create policy "split_templates: member update" on public.payout_split_templates for update using (public.is_org_member(org_id));
create policy "split_templates: member delete" on public.payout_split_templates for delete using (public.is_org_member(org_id));

-- payout_split_template_items
create policy "split_items: member select" on public.payout_split_template_items for select using (exists (select 1 from public.payout_split_templates t where t.id = template_id and public.is_org_member(t.org_id)));
create policy "split_items: member insert" on public.payout_split_template_items for insert with check (exists (select 1 from public.payout_split_templates t where t.id = template_id and public.is_org_member(t.org_id)));
create policy "split_items: member update" on public.payout_split_template_items for update using (exists (select 1 from public.payout_split_templates t where t.id = template_id and public.is_org_member(t.org_id)));
create policy "split_items: member delete" on public.payout_split_template_items for delete using (exists (select 1 from public.payout_split_templates t where t.id = template_id and public.is_org_member(t.org_id)));

-- invoices
create policy "invoices: member select" on public.invoices for select using (public.is_org_member(org_id));
create policy "invoices: member insert" on public.invoices for insert with check (public.is_org_member(org_id));
create policy "invoices: member update" on public.invoices for update using (public.is_org_member(org_id));
create policy "invoices: member delete" on public.invoices for delete using (public.is_org_member(org_id));

-- invoice_milestones
create policy "milestones: member select" on public.invoice_milestones for select using (exists (select 1 from public.invoices i where i.id = invoice_id and public.is_org_member(i.org_id)));
create policy "milestones: member insert" on public.invoice_milestones for insert with check (exists (select 1 from public.invoices i where i.id = invoice_id and public.is_org_member(i.org_id)));
create policy "milestones: member update" on public.invoice_milestones for update using (exists (select 1 from public.invoices i where i.id = invoice_id and public.is_org_member(i.org_id)));

-- payments
create policy "payments: member select" on public.payments for select using (exists (select 1 from public.invoices i where i.id = invoice_id and public.is_org_member(i.org_id)));
create policy "payments: member insert" on public.payments for insert with check (exists (select 1 from public.invoices i where i.id = invoice_id and public.is_org_member(i.org_id)));

-- ai_assistant_logs
create policy "ai_logs: member select" on public.ai_assistant_logs for select using (public.is_org_member(org_id));
create policy "ai_logs: member insert" on public.ai_assistant_logs for insert with check (public.is_org_member(org_id));
