# Strategic Product Development Roadmap
**LGS Internal Marketplace SaaS**

This development sequence outlines how the LGS Internal Marketplace moves from this architectural directory baseline toward safe production deployment on Plesk.

---

## 📅 Roadmap Overview

```
Phase 1: Structure & Design (COMPLETED)
     └── Current turn: Monorepo skeleton, design tokens, placeholder pages
Phase 2: High-Fidelity Prototype
     └── Next Step: Fully interactive React client loaded with mock catalog
Phase 3: Node Express Server Integration
     └── Express controller pathing, basic mock APIs, rate limit configurations
Phase 4: PostgreSQL Database Setup
     └── Prisma schema setups, connection pools, indexes validations
Phase 5: Secure Session Authentication
     └── Argon2 hashing, secure JWT cookies, RBAC middlewares
Phase 6: Admin Audit & Abuse Handlers
     └── Vetting queue mechanics, log registries, flag abuse systems
Phase 7: SaaS Billing Gateways (Stripe)
     └── Pay for Featured Boosts, premium listings, webhook approvals
Phase 8: Production Rollout on Plesk
     └── Git triggers, Let’s Encrypt, Nginx SPA fallbacks
```

---

## 🛠️ Phases Deep Dive

### Phase 1: Structure & Design (This Step)
*   **Deliverables:** Clean monorepo folder division (`frontend/`, `backend/`, `docs/`, `package.json`), design tokens dictionary, type configurations, and basic page placeholder screens.
*   **Result:** A pristine, well-organized engineering foundation prepared for step-by-step feature additions without structural debt.

### Phase 2: High-Fidelity Prototype
*   **Deliverables:** Build functional, modular components. Implement interactive client routing. Let users click across pages, search channels, fake list posts, and draft mockup Direct Deals with real-time feedback.
*   **Result:** An aligned UI ready for backend API hydration.

### Phase 3: Express Backend API
*   **Deliverables:** Establish the Node.js Express server inside `/server.ts` or `backend`. Wire up the endpoints to serve listing catalogs, register users, and process messages using mock JSON databases.
*   **Result:** Frontend client successfully pulls from local server ports.

### Phase 4: PostgreSQL & Prisma Setup
*   **Deliverables:** Boot Postgres instance. Execute `prisma db push` to generate relational schema rows. Convert all controller mocks to execute SQL operations using Prisma Client models.
*   **Result:** Durable platform persistence. No loss of listings on server redeployments.

### Phase 5: Auth & RBAC Hardening
*   **Deliverables:** Integrate password encryption with Argon2. Establish secure HTTP-only cookies storing JWT payload credentials. Build route guards evaluating access roles prior to completing admin or seller actions.
*   **Result:** Shielded logins and protected dashboard panels.

### Phase 6: Admin Moderation & Abuse Checks
*   **Deliverables:** Build active moderation dashboard with access controls. Implement the abusive listing report flags and system audit logging files.
*   **Result:** Clean catalog content control.

### Phase 7: SaaS Billing Channels (Stripe)
*   **Deliverables:** Connect Stripe SDK. Implement Stripe Checkout session setups for payment plans (Featured Boosts and memberships). Build webhook endpoint routes to approve listing statuses automatically upon purchase receipts.
*   **Result:** Fully functional SaaS monetization mechanism.

### Phase 8: Production Release
*   **Deliverables:** Deploy static frontend bundle to `market.light-gears.de` and Node backend service to `api-market.light-gears.de` using Plesk controls. Configure Let's Encrypt certificates and set up Nginx reverse proxy directives.
*   **Result:** Live, revenue-generating SaaS application.
