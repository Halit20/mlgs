# PostgreSQL & Prisma Database Plan
**LGS Internal Marketplace SaaS**

This document plans the persistence engine and details why central data stores must never reside on the frontend browser.

---

## 1. Why PostgreSQL?

Our Fameswap-inspired platform selects **PostgreSQL** as its core database engine for several structural reasons:

1.  **Relational Quality for Billing:** Financial operations (Stripe checkout logs, payment receipts, premium upgrades) require transactional integrity (ACID checks) to prevent double-charging or incomplete boost attributions.
2.  **Flexible JSON Fields for Audience Demographics:** While listings are highly structured, social media analytics (such as count distributions by age, gender, and geography) can vary by platform. PostgreSQL's advanced JSONB type handles unstructured telemetry queries beautifully.
3.  **Audit Logs & Safety Preservation:** PostgreSQL is highly performant under concurrent write surges, keeping administrative registries and reported listings records cleanly organized.

---

## 2. Server-side State Protection: Why Frontend Storage is Restricted

A critical security directive of our marketplace design is: **Core user records, transaction figures, and privilege flags must NEVER be persisted or trusted inside frontend localStorage/sessionStorage.**

### Critical Vulnerabilities of Frontend Storage:
*   **Easy Manipulations:** Client browser memories can be readily modified using Web DevTools. If the frontend trusts a `role: 'admin'` claim stored locally, malicious buyers can elevate their permissions to unlock premium tools.
*   **Cross-Site Scripting (XSS) Reading:** Standard browser storage (like localstorage) is readable by active JavaScript processes. If the user's password hash or sensitive transaction details were written there, third-party malicious scripts could parse them.

### Safe Implementation Blueprint:
*   **Encrypted JWT Tokens:** The frontend only keeps a signed, lightweight JSON Web Token (JWT) indicating the user ID.
*   **HTTPS Only Cookies (Recommended):** In the next step, our Express server will transition to HTTP-Only, secure cookies that cannot be parsed by JavaScript, blocking XSS leaks completely.
*   **Immutable Server Validations:** Every API route (e.g., creating a listing, requesting a boost, reviewing audit log blocks) must check session state directly inside PostgreSQL via Prisma inside the backend API request. The client never supplies permissions on trust.

---

## 3. Schema Indexes Strategy for V1

Our Prisma schema builds specific indexes to keep search speeds fast:
*   `Listing.platform` & `Listing.status`: Speeds up Browse page queries when filtering active Instagram pages.
*   `User.email`: Standard indexing for instantaneous login checks.
