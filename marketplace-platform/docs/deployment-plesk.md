# Deploy Target: Plesk Panel Deployment Guide
**LGS Internal Marketplace SaaS**

This document guides system administrators on how to deploy the React frontend and Node.js backend to **Plesk Panel Obsidion** under separate subdomains.

---

## 1. Domain Setup in Plesk

Create two separate web directories (subdomains) within your subscription room:
1.  **`market.light-gears.de`** (React Web Client Frontend)
2.  **`api-market.light-gears.de`** (Node.js API Express Server Backend)

---

## 2. Frontend Deployment (`market.light-gears.de`)

The React frontend operates as a Single-Page Application (SPA). Plesk serves this best using the high-performance Nginx static web server configuration.

### Steps:
1.  **Vite Compile:** Run `npm run build` locally or inside Plesk's Git actions. This generates HTML/JS static files in `/dist`.
2.  **Upload Target:** Copy or git push the contents of the `/dist` directory to the docroot of `market.light-gears.de` in Plesk.
3.  **SPA Routing Fallback (htaccess / Nginx):** Let Nginx match all requests back to `index.html` to support React client routes:
    Add the following custom Nginx directives in Plesk under **Domain Settings &rarr; Apache & Nginx Settings &rarr; Additional Nginx directives**:
    ```nginx
    location / {
        try_files $uri $uri/ /index.html;
    }
    ```
4.  **SSL:** Issue a Let's Encrypt certificate and force HTTPS redirect parameters.

---

## 3. Backend API Deployment (`api-market.light-gears.de`)

The Node.js API runs as a persistent service inside Plesk Node.js Extension tools.

### Steps:
1.  **Setup Node Root:** Set up a Node.js Application under your Plesk domain list for `api-market.light-gears.de`.
2.  **Compile Bundling:** Transpile TypeScript modules down to Node-executable JS scripts (e.g., using `esbuild`).
3.  **App Variables (Plesk Environment Settings):**
    Assign environmental configurations in the Plesk setting panel:
    *   `PORT=3000` (Plesk internal proxy redirects external inquiries on port 443 to port 3000)
    *   `DATABASE_URL="postgresql://db_user:password@localhost:5432/lgs_market"`
    *   `JWT_SECRET="YOUR_PLESK_SECURE_SECRET_TOKEN"`
4.  **Passenger / Nginx Reverse Proxy:** Plesk sets Phusion Passenger automatically to proxy requests. If Passenger is disabled, you can insert standard Nginx reverse proxy directives mapping back to localhost port 3000:
    ```nginx
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
    ```
5.  **SSL Certificates:** Connect Let's Encrypt to secure JWT operations completely.
