# Security Architecture & Safeguard Plan
**LGS Internal Marketplace SaaS**

This blueprint specifies the security controls, validation schemas, and structural boundaries required to safeguard the system from intrusion and maintain strict data privacy.

---

## 1. Password Protection & Cryptography

*   **Hashing Algorithm:** In the upcoming development stage, the Node.js Express server will utilize **Argon2** or **bcrypt** (minimum work factor: 12 rounds) to hash user passwords during registration.
*   **Irreversibility:** Raw plain passwords are never saved, compared directly, or logged. Authenticators will use safe cryptographic compare functions to match submitted characters with hashed rows in PostgreSQL.

---

## 2. Authentication Protocol (Secure Cookie Auth)

To defeat Cross-Site Scripting (XSS) and Session Hijacking concerns:
*   We will structure the Express backend to deliver authentication indicators via **HTTP-only, secure, SameSite cookies** rather than allowing the frontend script to write tokens to localStorage.
*   **Attributes Matrix:**
    *   `httpOnly = true` (Shields the token from front-facing JS read queries)
    *   `secure = true` (Enforces transmission solely over SSL/HTTPS connections)
    *   `sameSite = 'lax'` (Governs cross-domain sharing, preventing CSRF forgery)

---

## 3. Role-Based Access Control (RBAC)

Access levels are strictly categorized inside PostgreSQL enums (`BUYER`, `SELLER`, `ADMIN`). Subdomains query middlewares to enforce correct execution limits:

1.  **BUYER:** Can submit inquiries, message listings authors, and initiate/review Direct Deals templates.
2.  **SELLER:** Can list channels, pay for featured boosts, edit active items, and evaluate buyer interest.
3.  **ADMIN:** Can toggle listing visibility, re-audit verified ownership queues, and inspect administrative logs.

---

## 4. Input Validations & Rate Limiting

*   To avoid SQL Inject threats, Prisma ORM naturally formats and escapes inputs using parameterized queries.
*   **Telemetry validations:** Zod schemas will run on server routes to clean and type incoming request bodies before processing database operations.
*   **Rate Limiter:** We will implement an IP-rate-limiter to prevent DDoS scripts, spamming contact forms, or bulk listing requests. Maximum 10 inquiries per minute per IP.

---

## 5. File Upload Safeguards (S3/R2 Buffers)

Since social page sellers can upload statistics screenshots or ownership captures:
1.  **Byte Restrictions:** Limits uploads to 5MB maximum per transfer.
2.  **Signature checks:** Server inspects the binary magics buffer (first bytes of the file) rather than trusting user-sent file string extensions (e.g., matching actual PNG/JPEG headers).
3.  **Isolated Storage:** Upload targets remain held on AWS S3 or Cloudflare R2, excluding local directory runs that could host executable PHP shells.
