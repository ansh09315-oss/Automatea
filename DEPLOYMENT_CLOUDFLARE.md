# Deploying AUTOMATEA (automatea.in) on Cloudflare Pages

This guide takes the repository from GitHub to a live, SSL-secured `automatea.in`
(and `www.automatea.in`) on Cloudflare Pages, using the `@cloudflare/next-on-pages`
adapter (Next.js 15+ App Router output at `.vercel/output/static`).

## Prerequisites

- A GitHub repository containing this code
- A Cloudflare account with Pages access
- A GoDaddy account managing `automat.in`
- A Gmail workspace (or free Gmail) inbox for `hello@automatea.in`
- A Web3Forms account (free tier) → access key
- A Calendly account → strategy call booking link

## Environment variables

Create `.env` locally (copy from `.env.example`, never commit real values):

```
NEXT_PUBLIC_SITE_URL=https://automatea.in
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your-web3forms-access-key
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/automatea/strategy-call
```

## 1. GitHub → Cloudflare Pages

1. Push the repository to GitHub.
2. In Cloudflare dashboard → **Pages** → **Create a project** → **Connect to Git**.
3. Select the AUTOMATEA repo and begin setup.
4. Configure the build:
   - **Framework preset:** Next.js
   - **Build command:** `npx @cloudflare/next-on-pages@1`  
     (also registered in `package.json` as `"pages:build": "npx @cloudflare/next-on-pages"`)
   - **Build output directory:** `.vercel/output/static`
   - **Root directory:** `/` (repository root)
5. Under **Environment variables**, add (visible to client where `NEXT_PUBLIC_*`):
   - `NEXT_PUBLIC_SITE_URL` = `https://automatea.in`
   - `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` = your Web3Forms access key
   - `NEXT_PUBLIC_CALENDLY_URL` = your Calendly booking URL
6. **Compatibility flag:** enable **`nodejs_compat`** in Pages functions settings
   (required by `@cloudflare/next-on-pages` output; the route handlers are Edge
   runtime with no Node `fs`/`path` usage).
7. Click **Save and Deploy**. Pages will run `npm ci` → `npm run pages:build` and
   publish to `*.pages.dev` by default.

## 2. GoDaddy `automat.in` → Cloudflare nameservers + Custom Domains

1. In Cloudflare → **Websites** → **Add a site**: enter `automat.in` (the
   GoDaddy-registered domain) and choose the Free plan.
2. Cloudflare scans existing DNS; confirm the records, then **change nameservers
   at GoDaddy**:
   - Log in to GoDaddy → **Domains** → `automat.in` → **Manage DNS**.
   - Set **Nameservers** to custom and enter the two nameservers Cloudflare
     provided (e.g., `alex.ns.cloudflare.com`, `lola.ns.cloudflare.com`).
   - Wait for propagation (usually < 1 hour, up to 24–48h).
3. Back in Cloudflare → `automat.in` domain dashboard → **DNS**, add:
   - `A` record `@` → `192.0.2.1` (placeholder; Pages custom domains are
     managed via the Pages **Custom Domains** tab instead)
   - `CNAME` `www` → `automat.in` (optional, if you want `www.automat.in`)
4. In **Cloudflare Pages** → your AUTOMATEA project → **Custom Domains**:
   - Add `automatea.in` and `www.automatea.in`
   - Cloudflare will issue the DNS configuration; set `automatea.in` as the
     **primary domain**.

> Note: Pages custom domains are provisioned through Pages, not via a CNAME to
> `*.pages.dev` in the `automat.in` zone. Keep GoDaddy pointed at Cloudflare
> nameservers so Cloudflare manages the zone.

## 3. SSL, HTTPS & Edge performance (Cloudflare dashboard)

For `automat.in` (which proxies the Pages custom domain `automatea.in`):

1. **SSL/TLS → Overview:** set encryption mode to **Full (Strict)** — origin
   (Cloudflare Pages) serves a valid Cloudflare certificate; end-to-end
   encryption is enforced.
2. **SSL/TLS → Edge Certificates:**
   - **Always Use HTTPS:** ON
   - **HSTS:** ON (with `includeSubDomains`, preload optional)
   - **Automatic HTTPS Rewrites:** ON
3. **Speed → Optimization:**
   - **Brotli:** ON
   - **Early Hints:** ON
   - **HTTP/3 (with QUIC):** ON
4. **Caching:** Browser Cache TTL respects `public/_headers` (immutable for
   `/_next/static/*`, 30d for `/images/*`); enable **Cache Everything** page
   rule for static HTML if desired.
5. **Security headers** are already enforced by `public/_headers`:
   - `X-Frame-Options: DENY`
   - `X-Content-Type-Options: nosniff`
   - `Referrer-Policy: strict-origin-when-cross-origin`

## 4. Cloudflare Email Routing

1. In Cloudflare → `automat.in` → **Email → Email Routing**: **Enable Email Routing**.
2. Cloudflare auto-adds the required MX records:
   - `mx1.cloudflaremail.com`, `mx2.cloudflaremail.com`, `mx3.cloudflaremail.com`
3. **Addresses → Create custom address:**
   - `hello@automatea.in` → forward to your Gmail inbox
   - `contact@automat.in` → forward to your Gmail inbox
4. **Authentication** (Cloudflare handles these automatically when routing is
   enabled; verify under **DNS**):
   - **SPF:** `v=spf1 include:_spf.cloudflare.com ~all`
   - **DMARC:** `v=DMARC1; p=quarantine; rua=mailto:...` (optional aggregate
     reporting to your domain)
   - **DKIM:** added by Cloudflare for the routing domain
5. In Gmail, configure **Send mail as** for `hello@automatea.in` / `contact@automat.in`
   via SMTP if you need to reply from those addresses.

## 5. Post-deploy QA checklist

| # | Check | Expected result |
|---|-------|-----------------|
| 1 | **LinkedIn verification** | Open `https://automatea.in/about` → "Verify on LinkedIn" button opens `https://www.linkedin.com/in/ansh-singh-253437301/` in a new tab |
| 2 | **Live Web3Forms test** | Submit the strategy call form at `/contact` → receive Web3Forms delivery email; success state shows and form resets |
| 3 | **Error path** | With an invalid access key, form shows the non-intrusive Error state without crashing |
| 4 | **Email routing test** | Send an email to `hello@automatea.in` and `contact@automat.in` → arrives at Gmail |
| 5 | **PageSpeed Insights** | Run `https://pagespeed.web.dev/` against `https://automatea.in/` → LCP < 2.5s, INP < 200ms, CLS < 0.1 |
| 6 | **SSL** | `https://automatea.in` loads with Full (Strict); `http://` redirects to HTTPS |
| 7 | **Security headers** | `curl -I https://automatea.in/` returns `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` |
| 8 | **Cache headers** | `/_next/static/*` returns `Cache-Control: public, max-age=31536000, immutable`; `/images/*` returns 30-day cache |
| 9 | **Broken assets** | Browser DevTools Network tab on `/` shows zero 404s (no video/poster requests) |
| 10| **Routes** | `/`, `/about`, `/contact`, `/pricing`, `/work`, `/growth-partner`, `/solutions/*`, `/industries/*` all return HTTP 200 with `<h1>` |

## Local verification (before pushing)

```bash
cp .env.example .env
# fill in NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY etc.
npm run build        # next build (Edge runtime on /api/*)
npm run pages:build  # npx @cloudflare/next-on-pages -> .vercel/output/static
npm run lint
npm run typecheck
npm test             # unit tests; e2e tests need `next dev` on :3005
```

## Notes

- Route handlers (`src/app/api/**/route.ts`) declare `export const runtime = "edge"`
  and import no Node `fs`/`path` (`nodemailer` is lazily imported only when Gmail
  SMTP credentials are configured).
- `next.config.mjs`: `images.unoptimized: true`, `compress: true`,
  `poweredByHeader: false`.
- All client forms POST `Content-Type: application/json` to
  `https://api.web3forms.com/submit` with `access_key`, dynamic `subject`,
  `from_name: "AUTOMATEA (automat.in)"`, form fields, and a hidden `botcheck`
  honeypot.
