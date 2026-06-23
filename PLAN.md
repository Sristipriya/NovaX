# NovaX — Build Plan

## Overview

This document outlines the step-by-step implementation plan for NovaX v1.

---

## Phase 1 — Project Foundation

- [x] `README.md` — project overview, setup instructions, mocked integrations table
- [x] `PLAN.md` — this file
- [x] `package.json` — Next.js 14, TypeScript, Tailwind, Framer Motion, Supabase JS
- [x] `tailwind.config.ts` — custom design tokens (colors, fonts, spacing)
- [x] `tsconfig.json` — strict TypeScript config
- [x] `.env.example` — environment variable template
- [x] `docs/supabase-schema.sql` — full Postgres schema + RLS policies

---

## Phase 2 — Design System & Shared Components

- [x] `lib/supabase/client.ts` — browser Supabase client
- [x] `lib/supabase/server.ts` — server-side Supabase client
- [x] `lib/supabase/types.ts` — generated/manual DB types
- [x] `lib/adapters/stellar-payment.ts` — StellarPaymentAdapter interface + mock
- [x] `lib/adapters/stellar-escrow.ts` — StellarEscrowAdapter interface + mock
- [x] `lib/adapters/fx-rate.ts` — FXRateAdapter interface + mock
- [x] `lib/adapters/ai-assistant.ts` — AIAssistantAdapter interface + mock rules engine
- [x] `lib/adapters/anchor.ts` — AnchorAdapter interface + mock
- [x] `lib/types/domain.ts` — TypeScript interfaces: Invoice, Client, Milestone, etc.
- [x] `lib/services/invoice-service.ts` — invoice CRUD via Supabase
- [x] `lib/services/org-service.ts` — org + workspace CRUD
- [x] `components/ui/` — Button, Card, Badge, Input, Modal, Sidebar, etc.

---

## Phase 3 — Landing Page

- [x] `app/page.tsx` — root landing page
- [x] `components/landing/Hero.tsx`
- [x] `components/landing/ProductOS.tsx`
- [x] `components/landing/HowItWorks.tsx`
- [x] `components/landing/Workspaces.tsx`
- [x] `components/landing/Testimonials.tsx`
- [x] `components/landing/Mission.tsx`
- [x] `components/landing/Footer.tsx`
- [x] `components/landing/Navbar.tsx`

---

## Phase 4 — Auth Flow

- [x] `app/auth/sign-in/page.tsx`
- [x] `app/auth/sign-up/page.tsx`
- [x] `app/auth/forgot-password/page.tsx`
- [x] `app/auth/callback/route.ts` — Supabase auth callback handler
- [x] `middleware.ts` — protect `/app` routes, redirect unauthenticated users
- [x] `components/auth/AuthForm.tsx` — shared auth form component

---

## Phase 5 — App Shell & Onboarding

- [x] `app/app/layout.tsx` — app shell layout with sidebar + topbar
- [x] `app/app/onboarding/page.tsx` — 3-step onboarding wizard
- [x] `components/app/Sidebar.tsx`
- [x] `components/app/Topbar.tsx`
- [x] `components/app/OnboardingWizard.tsx`

---

## Phase 6 — Freelancer Workspace Pages

- [x] `app/app/page.tsx` — Overview dashboard
- [x] `app/app/invoices/page.tsx` — Invoice list + create
- [x] `app/app/invoices/[id]/page.tsx` — Invoice detail
- [x] `app/app/escrow/page.tsx` — Escrow & milestones
- [x] `app/app/payouts/page.tsx` — Payout split templates
- [x] `app/app/analytics/page.tsx` — Analytics + CSV export
- [x] `app/app/assistant/page.tsx` — AI Ops Assistant
- [x] `app/app/settings/page.tsx` — Settings tabs

---

## Phase 7 — Wire-up & Polish

- [x] Ensure all navigation links work
- [x] Verify Supabase RLS is respected in all queries
- [x] Add loading states and error boundaries
- [x] Confirm all CTAs trigger real UI behavior
- [x] Final review of TODOs for Stellar + AI integration points

---

## Architecture Decisions

### Supabase Auth
Using Supabase email+password auth with server-side session management via `@supabase/ssr`. Middleware protects all `/app` routes.

### Stellar Adapters
All Stellar interactions are behind TypeScript interfaces in `lib/adapters/`. Mock implementations return realistic demo data. Real implementations would replace mocks without changing calling code.

### Data Flow
- Server Components fetch data via server-side Supabase client.
- Client Components use the browser Supabase client for mutations.
- RLS ensures users only see data for their own organizations.

### Modular Workspace Architecture
Workspaces are stored in the `workspaces` table with a `type` field and `config` JSONB. Adding a new workspace type (e.g., Aid/NGO) requires:
1. Adding a new workspace type constant.
2. Creating workspace-specific pages under `/app/[workspace-type]/`.
3. Registering the workspace in the onboarding flow.
