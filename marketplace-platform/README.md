# Fameswap-Inspired SaaS Marketplace Platform
**LGS Internal Marketplace SaaS Baseline Structure**

A clean, modern, scalable monorepo architecture for our internal peer-to-peer social media asset and digital product marketplace platform. Created as the pristine Phase 1 structural foundation.

---

## 🏗️ Monorepo Structure

```
marketplace-platform/
  ├── frontend/                 # React + Vite + TypeScript Client (market.light-gears.de)
  │   └── src/
  │       ├── components/       # Common visual UI (Badges, etc.)
  │       ├── layouts/          # Page shells, navigation headers & footers
  │       ├── pages/            # Placeholder screens (Home, Browse, Dashboards, Admin...)
  │       ├── routes/           # Central route configurations
  │       ├── data/             # High-fidelity dummy data modeling listings/metrics
  │       ├── types/            # Strict TypeScript models matching domain types
  │       ├── config/           # Design tokens, color standards, layout guidelines
  │       ├── hooks/            # Local state persist hooks (useLocalStorage)
  │       ├── services/         # Client-side API request service gateways
  │       └── utils/            # Precision formatters (followers compression, money)
  │
  ├── backend/                  # Node.js + Express + TypeScript API (api-market.light-gears.de)
  │   ├── src/
  │   │   ├── modules/          # Domain-driven API modules (Auth, Listings, Payments...)
  │   │   ├── config/           # Database pools, Stripe, storing environment configs
  │   │   ├── middleware/       # Auth guards, role checks, rate limit protections
  │   │   ├── routes/           # Merged Express routing registry
  │   │   ├── services/         # Storage buckets, Prisma client setups
  │   │   └── utils/            # Operational registry logging helpers
  │   ├── prisma/               # PostgreSQL schema file
  │   └── .env.example          # Security environment templates
  │
  ├── docs/                     # Strategic systems layout documentation
  │   ├── architecture.md       # Domain split-architecture & zero-escrow disclaimers
  │   ├── database-plan.md      # PostgreSQL selections, JSON metadata, state security
  │   ├── security-plan.md      # JWT, HTTP-only cookies, password encryption, RBAC
  │   ├── deployment-plesk.md   # Domain and Nginx routing configs in Plesk
  │   └── roadmap.md            # Modular 8-Phase step-by-step implementation guide
```

---

## 💸 Zero-Escrow & SaaS Platform Model

To eliminate heavy custody liabilities and complex transaction taxes, the platform does **NOT** offer escrow, payout processing, or asset middleman holding. 

Sellers and buyers negotiate directly via **Direct Deals** and coordinate funds privately or through independent bank accounts. Light Gears monetization relies purely on modern flat subscription fees processed via Stripe:
*   **Featured Boosts ($19.00):** Prominent listing positions in the index.
*   **Premium Listing ($49.00):** Visual verify badges indicating verified ownership.
*   **Seller Memberships ($99.00/mo):** Multi-listing dashboard tools for brokers.

---

## 🔒 Security Guards

1.  **Strict State Isolation:** Sensitive user details, password hashes, and user roles are permanently guarded within PostgreSQL databases inside the backend runtime. The client-side browser is never treated as a trusted validator.
2.  **No Secret Exposures:** Keys, DB connections, and Stripe Webhooks are referenced via `.env` templates, matching Plesk settings safely.
3.  **Role Protections:** Users operate under strict `BUYER`, `SELLER`, and `ADMIN` role parameters governed by Express routing locks.
