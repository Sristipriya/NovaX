# NovaX — Financial OS on Stellar

NovaX is a **Financial Operations Operating System** built on the Stellar network. It provides a kernel + module system that lets internet-native businesses run smart invoicing, milestone escrow, payout splits, FX reporting, and AI-assisted ops — all settled via Stellar assets.

## What is NovaX?

- **Kernel**: manages organizations, users, roles, installed modules, and routing.
- **Modules**: reusable financial primitives (invoicing, escrow, payout splits, analytics).
- **Workspaces**: opinionated bundles of modules per vertical. v1 ships the **Freelancer Workspace**.

## Tech Stack

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Supabase** — Auth (email+password) + Postgres DB with Row Level Security

## Getting Started

### 1. Clone the repo

```bash
git clone https://gitlab.com/nexus5610825/novax.git
cd novax
npm install
```

### 2. Configure Supabase

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

Get these values from your [Supabase project dashboard](https://app.supabase.com) → Settings → API.

### 3. Set up the database

Run the SQL in `docs/supabase-schema.sql` in your Supabase SQL editor. This creates all tables and RLS policies.

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
/app                  # Next.js App Router pages
  /auth               # Sign-in, sign-up, forgot-password
  /app                # Authenticated app shell
    /onboarding       # Org + workspace setup
    /invoices         # Invoice management
    /escrow           # Milestone escrow
    /payouts          # Payout split templates
    /analytics        # Revenue charts + CSV export
    /assistant        # AI Ops Assistant (mocked)
    /settings         # Org + workspace settings
/components           # Shared UI components
  /ui                 # Design system primitives
  /landing            # Landing page sections
  /app                # App shell components
/lib                  # Domain logic, Supabase client, adapters
  /adapters           # Stellar + FX adapter interfaces + mocks
  /supabase           # Supabase client + typed helpers
  /services           # Domain services (invoices, orgs, etc.)
/docs                 # SQL schema, architecture notes
```

## Mocked / Stubbed Integrations

The following are **intentionally mocked** in v1. Each has a clear adapter interface and TODO comments:

| Feature | Mock Location | TODO |
|---|---|---|
| Stellar payments | `lib/adapters/stellar-payment.ts` | Replace with real Soroban contract call |
| FX rates | `lib/adapters/fx-rate.ts` | Replace with real FX API (e.g., Stellar DEX or Coinbase) |
| Anchor on/off-ramp | `lib/adapters/anchor.ts` | Replace with SEP-6/SEP-24 anchor integration |

## Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server-side only) |
| `NVIDIA_API_KEY` | NVIDIA NIM API key for AI Assistant |

## Level 4 - Green Belt Submission Checklist

We have successfully upgraded NovaX for the Level 4 Green Belt submission:
- [x] **Production MVP**: Stable frontend, error handling, loading states, and responsive UI.
- [x] **NVIDIA NIM Integration**: The AI Assistant now uses `nvidia/nemotron-4-340b-instruct` via the NVIDIA API instead of Gemini.
- [x] **Smart Contract**: The Escrow Soroban Smart Contract has been written in Rust and is located in `/contracts/novax_escrow/`.
- [x] **Monitoring**: Integrated `@vercel/analytics` for user tracking and usage analytics.
- [x] **User Onboarding & Feedback**: Please use [this Google Form](https://forms.google.com/) (placeholder) to collect feedback from the 10 real users onboarded.

## License

MIT
