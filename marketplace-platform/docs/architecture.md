# System Architecture & Philosophy
**LGS Internal Marketplace SaaS**

This document details the architectural selection, domain layout, and operational parameters for the Fameswap-inspired digital asset marketplace platform.

---

## 1. Domain Layout & Separation

To ensure maximum performance, clean developer workflows, and security isolating client code from server secrets:

*   **Frontend Client:** Host target is **`market.light-gears.de`**
*   **Backend Server API:** Host target is **`api-market.light-gears.de`**

### Why Separate Client & API?
1.  **Independent Scalability:** The React static bundle can be served instantly via low-latency content delivery networks (Plesk + Nginx static caching), minimizing server load.
2.  **Isolated Safety Matrix:** Secret API keys (Stripe secrets, PostgreSQL credentials, database pool connections) reside strictly inside the backend node runtime and are never readable by browser inspect tools.
3.  **Cross-Origin API Isolation (CORS):** The API server at `api-market.light-gears.de` can enforce strict CORS pre-flights allowing only `market.light-gears.de` origin queries, blocking unauthorized cross-site scripting agents.

---

## 2. Zero-Escrow Business Strategy

### Why is Escrow Excluded Completely?
*   **Complications Elimination:** Custom escrow handling (such as holding buyer funds, orchestrating identity custody, managing multi-tier platform-held transactions) triggers massive banking compliance mandates and high audit insurance liabilities.
*   **Immediate Payout Speed:** In peer-to-peer Private Transactions, buyers wire payouts directly to sellers. The platform facilitates vetting checks and contact matching without taking transaction-level cuts.
*   **Low Cost Operations:** Because escrow fees are avoided, sellers retrieve 100% of their negotiated direct deal payouts.

### Platform Business Model (SaaS Billing)
Our business model is built exclusively on upfront SaaS listing services handled securely via Stripe:
1.  **Featured Boosts ($19.00 / list):** Pins listed channels at the top rows of search pages.
2.  **Premium Listing Package ($49.00 / list):** Activates checked indicators (Verified Ownership & Reviewed Listing badges).
3.  **Seller Memberships ($99.00 / mo):** Bulk publishing suite for digital asset brokers or broker collectives.

---

## 3. Storage Design (Cloudflare R2 or AWS S3)

To ensure the web server container remains lightweight, ephemeral, and fast:

*   Social channel screenshots, audited demographics dashboards, and verification telemetry must **NEVER** be persisted directly inside the web container's local block volume.
*   **AWS S3 / Cloudflare R2** provides reliable, durable, and highly available object storage.
*   Using cloud buckets prevents container disk bloat, enabling fast server redeployments or container re-instantiations without data loss.

---

## 4. Operational Terms Wording Rules

To protect Light Gears from financial holding liability, the UI must strictly enforce standard vocabularies:

| Standard Vocabulary (ALLOWED) | Escrow Liability (FORBIDDEN) |
| :--- | :--- |
| **Contact Seller** / **Submit Inquiry** | *Buy Now* / *Purchase Channel* |
| **Direct Deals** / **Private Transaction** | *Guaranteed escrow transfer* / *Hold money* |
| **Verified Ownership** / **Reviewed Listing** | *Guaranteed asset* / *Certified funds* |
| **Premium Listing** / **Featured Boost** | *Paid Account Escrow Protection* |
