# EscrowX — Token Escrow dApp on MultiversX

## What This Project Is About

EscrowX is a decentralized peer-to-peer token escrow application running on the MultiversX blockchain (devnet). The idea is straightforward: two people want to swap tokens, but neither trusts the other to go first. A smart contract sits in the middle, holding both sides' assets until the deal goes through. No middleman, no trust required — the blockchain enforces the rules.

---

## Current State of the Project

### What's Already Built and Working

| Area | Status | Details |
|------|--------|---------|
| **Project scaffold** | Done | Next.js 16 + TailwindCSS 4, running on HTTPS via `--experimental-https` |
| **Wallet connection** | Done | Uses `@multiversx/sdk-dapp` v5 with `initApp` + `ProviderFactory`. Supports browser extension and cross-window web wallet login |
| **Landing page** (`/`) | Done | Hero section with feature cards (Create Offer, Trustless Exchange, Instant Release) |
| **Connect page** (`/connect`) | Done | Two login methods: DeFi Wallet extension and Web Wallet |
| **Dashboard page** (`/dashboard`) | Skeleton only | Shows the connected address and a basic layout, but all data is hardcoded (balance = 0, no real offers) |
| **Navbar** | Done | Shows connected address, disconnect button, dashboard link |
| **Smart contract** | Not started | No Rust contract exists yet |

### What's Not Done Yet

The core escrow functionality is entirely missing. The dashboard is just a shell — there's no smart contract deployed, no way to create offers, and no real blockchain data being displayed.

---

## What Needs To Be Done Next

Here's a practical breakdown of the remaining work, organized in the order it makes sense to build things.

### Phase 1: Smart Contract (Rust)

This is the backbone of the entire application. Without the contract, the frontend has nothing to talk to.

**Contract endpoints needed:**

| Endpoint | What It Does |
|----------|--------------|
| `create_offer` | The seller locks their tokens in the contract and specifies what they want in return (token type, amount). This creates an escrow offer with a unique ID. |
| `accept_offer` | The buyer sends the requested tokens to accept an existing offer. The contract checks everything matches, then releases both sides' tokens to the correct wallets atomically. |
| `cancel_offer` | The original seller can cancel their own offer (as long as nobody has accepted it yet). The locked tokens get sent back to the seller. |
| `get_offer` | A view function that returns the details of a specific offer by its ID (who created it, what tokens are locked, what they want in return, current status). |
| `get_all_offers` | A view function that returns all active offers. Needed for the marketplace/browse page. |

**Storage the contract needs to keep track of:**
- Offer ID (auto-incrementing counter)
- Offer creator address
- Token identifier + amount being offered
- Token identifier + amount wanted in return
- Offer status (active / completed / cancelled)

**Key design decision:** The contract should use MultiversX's ESDT (eStandard Digital Token) system for token handling. All token transfers happen through the built-in `ESDTTransfer` mechanism, not through custom logic.

### Phase 2: Deploy the Contract to Devnet

Once the Rust contract compiles and passes local tests:
1. Build the WASM binary using `mxpy`
2. Deploy to MultiversX devnet
3. Save the deployed contract address somewhere the frontend can reference it (environment variable or config file)

### Phase 3: Connect the Frontend to the Real Contract

Right now the dashboard shows fake zeros. This phase makes everything real.

**Things to build:**

1. **Query the blockchain for real account data**
   - Show the user's actual EGLD balance (the `useGetAccount` hook from sdk-dapp already provides this)
   - Show the user's ESDT token balances by querying the MultiversX API

2. **Create Offer form**
   - A modal or new page where the user picks a token they own, enters the amount they want to offer, then picks what token and amount they want in return
   - On submit, this sends a `create_offer` transaction to the smart contract with the tokens attached

3. **Browse / Marketplace page**
   - Lists all active escrow offers from the smart contract
   - Shows offer details (who created it, what's offered, what's wanted)
   - Each offer has an "Accept" button that triggers `accept_offer`

4. **My Offers section**
   - Filters the offer list to show only offers created by the connected wallet
   - Adds a "Cancel" button for the user's own active offers

5. **Transaction feedback**
   - After sending any transaction (create, accept, cancel), show a pending state while the transaction confirms
   - Once confirmed, refresh the relevant data
   - Handle errors gracefully (insufficient balance, offer already taken, etc.)

### Phase 4: Polish and Real-World Readiness

- Add proper error handling everywhere (network failures, rejected transactions, wallet disconnections)
- Show transaction history using sdk-dapp's transaction tracking
- Add loading skeletons instead of blank screens while data loads
- Mobile responsiveness check (the current layout uses Tailwind responsive classes, but hasn't been thoroughly tested on small screens)
- Consider adding token icon/image display using the MultiversX token API

---

## Technical Architecture Overview

```
┌─────────────────────────────────────────────────┐
│                   Frontend                       │
│  Next.js 16 + TailwindCSS 4                     │
│                                                  │
│  ┌───────────┐  ┌────────────┐  ┌────────────┐  │
│  │ Landing   │  │ Connect    │  │ Dashboard  │  │
│  │ Page      │  │ Page       │  │ Page       │  │
│  └───────────┘  └────────────┘  └────────────┘  │
│                       │                │         │
│              ┌────────┴────────────────┘         │
│              │                                   │
│        ┌─────┴──────┐                            │
│        │ DappWrapper │  (sdk-dapp v5)             │
│        │ - initApp   │                            │
│        │ - Provider  │                            │
│        │   Factory   │                            │
│        └─────┬──────┘                            │
└──────────────┼───────────────────────────────────┘
               │
    ┌──────────┴──────────┐
    │  MultiversX Devnet  │
    │                     │
    │  ┌───────────────┐  │
    │  │ Token Escrow  │  │
    │  │ Smart Contract│  │
    │  │ (not yet      │  │
    │  │  deployed)    │  │
    │  └───────────────┘  │
    └─────────────────────┘
```

---

## File Map

| File | Purpose |
|------|---------|
| [layout.tsx](file:///c:/Users/ngunh/OneDrive/Máy%20tính/Risein/token-escrow-dapp/frontend/src/app/layout.tsx) | Root layout — wraps everything in `DappWrapper` + `Navbar` |
| [DappWrapper.tsx](file:///c:/Users/ngunh/OneDrive/Máy%20tính/Risein/token-escrow-dapp/frontend/src/components/DappWrapper.tsx) | Core wallet integration using sdk-dapp v5. Handles initialization, login, logout |
| [Navbar.tsx](file:///c:/Users/ngunh/OneDrive/Máy%20tính/Risein/token-escrow-dapp/frontend/src/components/Navbar.tsx) | Top navigation bar with wallet status and disconnect |
| [page.tsx](file:///c:/Users/ngunh/OneDrive/Máy%20tính/Risein/token-escrow-dapp/frontend/src/app/page.tsx) | Landing/home page with hero section and feature cards |
| [connect/page.tsx](file:///c:/Users/ngunh/OneDrive/Máy%20tính/Risein/token-escrow-dapp/frontend/src/app/connect/page.tsx) | Wallet connection page with extension and web wallet options |
| [dashboard/page.tsx](file:///c:/Users/ngunh/OneDrive/Máy%20tính/Risein/token-escrow-dapp/frontend/src/app/dashboard/page.tsx) | User dashboard — currently a skeleton, needs real contract integration |
| [next.config.ts](file:///c:/Users/ngunh/OneDrive/Máy%20tính/Risein/token-escrow-dapp/frontend/next.config.ts) | Next.js config with webpack polyfills and transpile settings |
| [package.json](file:///c:/Users/ngunh/OneDrive/Máy%20tính/Risein/token-escrow-dapp/frontend/package.json) | Dependencies and dev script (HTTPS enabled) |

---

## Key Dependencies

| Package | Version | What It Does |
|---------|---------|--------------|
| `@multiversx/sdk-dapp` | 5.6.22 | Main SDK for wallet interaction, account hooks, provider factory |
| `@multiversx/sdk-core` | 15.4.0 | Core types and transaction building (needed for contract calls) |
| `@multiversx/sdk-network-providers` | 2.9.3 | API/proxy provider for querying blockchain data |
| `next` | 16.2.1 | React framework |
| `react` | 19.2.4 | UI library |
| `tailwindcss` | 4.x | Styling |

---

## How to Run

```bash
cd token-escrow-dapp/frontend
npm install
npm run dev
```

The dev server starts with HTTPS on `https://localhost:3000` (or the next available port). The MultiversX DeFi Wallet browser extension requires HTTPS to function properly — this is why the dev script includes `--experimental-https`.

> [!IMPORTANT]
> The first time you run with `--experimental-https`, Next.js will download `mkcert` and generate a self-signed certificate. Your browser may show a security warning — just click through it. This is normal for local development.

---

## Recommended Next Step

The natural next step is **building and deploying the Rust smart contract**. Everything else depends on it. Here's what that involves:

1. Set up a Rust contract project using the MultiversX smart contract framework (`multiversx-sc`)
2. Write the escrow logic (create, accept, cancel offers)
3. Write integration tests
4. Build and deploy to devnet using `mxpy`
5. Store the contract address in the frontend config
6. Start building the frontend pages that interact with the contract

Would you like to start with the smart contract, or would you prefer to build out more frontend UI first (forms, marketplace layout) and connect it to the contract later?
