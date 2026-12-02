# ReSlay Life — Production Deployment Guide (GitHub & Netlify)

This document outlines how to deploy **ReSlay Life** cleanly to production using **GitHub** and **Netlify**, along with security practices and the backend services needed for durable multi-user production data.

---

## 1. Repository & Build Configuration

The project is pre-configured for both standalone Node (`npm start`) and static + serverless hosting on **Netlify**:

| Setting | Value |
| --- | --- |
| **Build command** | `npm run build` |
| **Publish directory** | `dist` |
| **Functions directory** | `netlify/functions` |
| **Node.js version** | `22` (configured in `netlify.toml`) |
| **API rewrite** | `/api/*` → `/.netlify/functions/api/:splat` (`status = 200`) |
| **SPA fallback** | `/*` → `/index.html` (`status = 200`) |

All Vite assets (`public/assets/*` and `src/assets/*`) are bundled or copied into `dist/` automatically during `npm run build`.

---

## 2. Step-by-Step GitHub & Netlify Deployment

1. **Verify locally before pushing**:
   ```bash
   npm install
   npm run typecheck
   npm run build
   ```
2. **Push to GitHub**:
   - Ensure `.env` and `data/` are excluded (already listed in `.gitignore`).
   - Commit and push your repository to GitHub (`main` branch).
3. **Connect to Netlify**:
   - In the Netlify dashboard, choose **Add new site → Import an existing project → GitHub**.
   - Select your repository; Netlify will automatically read `netlify.toml` for build command, publish directory (`dist`), and serverless functions (`netlify/functions`).
4. **Configure Environment Variables in Netlify UI**:
   - Go to **Site configuration → Environment variables** and add any server-side secrets (see `.env.example`).
   - Click **Trigger deploy** to publish.

---

## 3. Keeping API Keys & Secrets Secure

- **Zero secrets in frontend code**: `src/` does not contain or read any API keys or tokens.
- **Never prefix private keys with `VITE_`**: Vite embeds any `VITE_*` variable into client JavaScript bundles shipped to browsers. Keep `DATABASE_URL`, `RESEND_API_KEY`, `STRIPE_SECRET_KEY`, `GEMINI_API_KEY`, and OAuth client secrets strictly unprefixed so they are only accessible inside `netlify/functions/` or `server.ts`.
- **Never commit `.env` files**: `.gitignore` ignores `.env*` while keeping `.env.example` as a safe template.

---

## 4. Production Backend Services Required

Currently, `netlify/functions/api.ts` implements all `/api/*` endpoints using `/tmp/reslay-store.json` (and `server.ts` uses local `data/reslay-store.json`), which is ideal for previewing workflows without external credentials. However, serverless `/tmp` storage is **ephemeral** and resets when function containers recycle.

To support durable, multi-user production traffic on Netlify, connect the following backend services in `netlify/functions/api.ts`:

1. **Managed Database (Required for persistent state)**
   - **Recommended**: PostgreSQL (Supabase, Neon, or Netlify DB) or Firestore.
   - **Replaces**: `/tmp/reslay-store.json` in `netlify/functions/api.ts` for stories, contributions, photo approvals, daily quotes, job listings/applications, workshops/enrollments, live registrations, orders, community signups, and contact messages.
2. **Transactional Email Service (Required for real emails)**
   - **Recommended**: Resend, Postmark, or SendGrid (`RESEND_API_KEY`).
   - **Replaces**: `appendEmailLog()` simulation for contributor receipts, editorial status updates, job alerts, workshop/Zoom 24h & 1h reminders, order confirmations, and Contact Us auto-replies.
3. **Media & Object Storage (Recommended for user-uploaded photos/videos)**
   - **Recommended**: Cloudinary, AWS S3, Cloudflare R2, or Netlify Blobs.
   - **Purpose**: Host contributor-uploaded images and video stories rather than storing base64 payloads or external URLs.
4. **Payment Processing (Required if collecting real payments in ReSlay Shop)**
   - **Recommended**: Stripe Checkout (`STRIPE_SECRET_KEY` on server + webhook verification).
   - **Replaces**: Immediate simulated order confirmation on `POST /api/orders`.
5. **Authentication & Admin Authorization (Required for production moderation)**
   - **Recommended**: Auth0, Clerk, or Supabase Auth with role-based access control.
   - **Replaces**: Client-side Founder/Admin & member sign-in switcher in `EditorsCornerSection` and `SignInModal`, enforcing server-side verification tokens on `PATCH /api/*` moderation routes.
