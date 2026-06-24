<div align="center">

# NovaX — Enterprise Financial OS

**Smart invoices, instant POS checkouts, subscriptions, and escrow — all settled on Stellar.**

NovaX replaces traditional fragmented payment processors by offering a unified suite for B2B financial operations. Generate payment links, run hardware-free point-of-sale systems, and automate recurring billing, all powered by Stellar's high-speed, low-cost network with USDC and XLM.

[**Live demo →**](https://novax.site) &nbsp;·&nbsp; ![CI](https://github.com/your-username/novax/actions/workflows/ci.yml/badge.svg) &nbsp;·&nbsp; 

[**Latest Release →**](https://github.com/your-username/novax/releases/latest) ![V1.0.0](https://img.shields.io/github/v/release/your-username/novax?label=release&color=blueviolet)

[**MVP Video →**](https://youtu.be/placeholder)

[**User feedbacks →**](https://docs.google.com/spreadsheets/d/placeholder)

</div>

## Table of Contents

1. [Highlights](#highlights)
2. [Feature tour with screenshots](#feature-tour)
3. [Architecture](#architecture)
4. [Smart contracts (Soroban)](#smart-contracts-soroban)
5. [API reference](#api-reference)
6. [Getting started](#getting-started)
7. [Project structure](#project-structure)
8. [Security notes](#security-notes)
9. [User Onboarding & Improvements](#user-onboarding--improvements)
10. [Roadmap](#roadmap)

---

## Highlights

- **Multi-Wallet Support** — Connect seamlessly using Freighter, xBull, or Lobstr via the unified Stellar Wallets Kit.
- **Smart Payment Links (SEP-0007)** — Generate invoice links that open directly in your customer's wallet for instant 1-click checkout.
- **Hardware-Free Point of Sale** — Enter an amount and instantly generate a dynamic QR code for in-store purchases settled on-chain.
- **Automated Subscriptions** — Manage recurring billing cycles with real-time analytics.
- **Soroban Escrow** — Lock funds in a smart contract for milestone-based delivery, providing trustless assurance between clients and freelancers.
- **Live Treasury Sync** — Your dashboard polls the Stellar Horizon network to display incoming payments and balances in real-time.
- **Full Production MVP** — End-to-end Supabase integration, robust error handling, analytics tracking, and mobile-responsive UI.

---

## Feature tour

### 1 · Multi-Tool Dashboard
The nerve center of your financial operations. Switch effortlessly between Payment Links, Point of Sale, and Subscriptions.
*(Screenshot: Add dashboard.png here)*

### 2 · Payment Links
Create detailed invoices, select settlement assets (XLM/USDC), and share the link. NovaX saves the record securely in Supabase and generates a unique checkout page.
*(Screenshot: Add payment-links.png here)*

### 3 · Point of Sale (POS)
A beautifully simple, full-screen interface for retail environments. Enter an amount to instantly render a dynamic QR code listening for incoming on-chain payments.
*(Screenshot: Add pos.png here)*

### 4 · Live Treasury Vault
Watch your funds arrive in real-time. The Treasury integrates with the Stellar Horizon API to fetch live balances and parse transaction history automatically.
*(Screenshot: Add treasury.png here)*

### 5 · Real-time Analytics
Integrated user tracking and revenue analytics to monitor active subscriptions and business performance.
*(Screenshot: Add analytics.png here)*

---

## Architecture

```mermaid
graph TD
    classDef frontend fill:#1e1e1e,stroke:#3b82f6,stroke-width:2px,color:#fff,border-radius:8px;
    classDef backend fill:#1e1e1e,stroke:#8b5cf6,stroke-width:2px,color:#fff,border-radius:8px;
    classDef db fill:#1e1e1e,stroke:#10b981,stroke-width:2px,color:#fff,border-radius:8px;
    classDef blockchain fill:#1e1e1e,stroke:#f59e0b,stroke-width:2px,color:#fff,border-radius:8px;

    subgraph Client ["Client Side (Next.js 14 App Router)"]
        UI["React UI + Tailwind<br/>(Shadcn UI)"]
        WalletKit["Stellar Wallets Kit"]
    end

    subgraph Server ["Server Side (Next.js API)"]
        LinksAPI["Payment Links API"]
        SubAPI["Subscription API"]
    end

    subgraph Database ["Supabase Platform"]
        Auth["Supabase Auth"]
        PG["PostgreSQL Database"]
    end

    subgraph Stellar ["Stellar Network (Testnet)"]
        Horizon["Horizon API<br/>(Ledger & Balances)"]
        Soroban["Soroban Smart Contracts<br/>(Escrow)"]
    end

    UI <-->|REST| Server
    UI <-->|Sign| WalletKit
    Server <--> PG
    UI <--> Horizon
    WalletKit <--> Soroban

    class UI,WalletKit frontend;
    class LinksAPI,SubAPI backend;
    class Auth,PG db;
    class Horizon,Soroban blockchain;
```

---

## Smart contracts (Soroban)

NovaX utilizes Soroban smart contracts for milestone-based escrow logic.

### Escrow Contract
Located in `/contracts/novax_escrow/`.

| Function | Description |
|---|---|
| `initialize` | Set up the escrow with buyer, seller, and arbiter |
| `deposit` | Buyer locks XLM/USDC in the contract |
| `deliver` | Seller marks work as delivered |
| `release` | Buyer releases funds to the seller |
| `dispute` | Escalates to arbiter for resolution |

**Contract ID (Testnet):** `C...` *(Deploy and paste address here)*  
**Verified Transaction Hash:** `...` *(Paste invoke hash here)*  

---

## API reference

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/links` | Create a new payment link and store in Supabase |
| GET | `/api/links/[id]` | Fetch payment link details for public checkout |
| GET | `/api/user/balance` | Fetch connected wallet XLM/USDC balance |

---

## Getting started

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase Project
- Freighter Wallet extension

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/your-username/novax.git
cd novax

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env.local
# Add your Supabase URL and Anon Key to .env.local

# 4. Initialize Database
# Run the SQL migration located in supabase/migrations/20240624000000_payment_links.sql in your Supabase SQL Editor

# 5. Start development server
npm run dev
# Server runs at http://localhost:3000
```

---

## Project structure

```
novax/
├── app/
│   ├── api/            # Next.js Serverless API routes
│   ├── app/            # Authenticated App Shell & Dashboard
│   │   ├── payments/   # Payment Links, POS, Subscriptions
│   │   └── treasury/   # Live Horizon Balance & Transactions
│   ├── pay/            # Public Checkout Pages (SEP-0007)
│   └── globals.css     # Tailwind configuration
├── components/         # Reusable UI components (Shadcn)
├── lib/
│   ├── stellar/        # Horizon API Client & Wallet connections
│   └── supabase/       # Database clients
├── supabase/           # SQL Migrations
└── contracts/          # Soroban Rust Smart Contracts
```

---

## Security notes

- **Row Level Security (RLS):** All Supabase tables are secured with RLS to ensure merchants can only view and mutate their own payment links.
- **Server-Side Validation:** The `/api/links` endpoint strictly validates wallet addresses and payload structure before insertion.
- **Client-Side Signatures:** NovaX never touches private keys. All blockchain transactions are deferred to the user's secure wallet extension (Freighter/xBull) via SEP-0007 or Wallet Kit.

---

## User Onboarding & Improvements

Based on user feedback collected via our [Google Form](https://docs.google.com/spreadsheets/d/placeholder):

1. **Streamlined Wallet Connect:** Users found the initial connection confusing. We will add a one-click persistent connect.
2. **Fiat Denominations:** Adding real-time FX conversions so merchants can price in USD, but settle in USDC/XLM.
3. **Receipt Generation:** Automatically sending PDF receipts to customers upon Horizon payment verification.

*(List of 10+ verified testnet wallet addresses who have interacted with the platform can be found in the linked spreadsheet).*

---

## Roadmap

- [x] Multi-Wallet Connection
- [x] Live Horizon Balance & History Sync
- [x] Supabase End-to-End Persistence
- [x] Point of Sale UI
- [x] Soroban Escrow Architecture
- [ ] Mainnet Deployment
- [ ] SEP-24 Anchor Integration for Fiat Off-ramps
- [ ] Webhook support for Subscription lifecycle events

---

<div align="center">

Built on the Stellar Network · MIT License

</div>
