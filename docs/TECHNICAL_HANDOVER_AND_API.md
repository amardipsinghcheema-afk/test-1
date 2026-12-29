# Ranja Dairy Farmer — Complete Technical Handover & Operations Guide

## 1. Local Installation & Production Build Instructions
### Prerequisites
- **Node.js:** `20.x` or `22.x` LTS
- **Package Manager:** `pnpm 10.x`
- **Database:** Managed PostgreSQL `15+` or `16+`

### Setup & Verification Commands
```bash
# 1. Install dependencies
pnpm install --frozen-lockfile

# 2. Configure environment variables from template (never commit .env.local)
cp .env.example .env.local

# 3. Validate & apply PostgreSQL schema + seed 7 RBAC roles & draft categories
pnpm db:validate
pnpm db:generate
pnpm db:push
pnpm db:seed

# 4. Run full quality & automated security/bilingual test suite
pnpm typecheck
pnpm lint
pnpm test

# 5. Build and start production server
pnpm build
pnpm start
```

---

## 2. Production Hosting Architecture & Estimated Recurring Costs
*(Informational comparison only — no hosting or domain has been purchased without client authorization.)*

| Layer | Recommended Option A (Managed Serverless — Lowest Ops) | Recommended Option B (Dedicated Cloud VPS / Container) | Est. Monthly Cost (USD) | Maintenance Responsibility |
| :--- | :--- | :--- | :--- | :--- |
| **Next.js App & Global CDN** | Vercel Pro (Mumbai `bom1` edge region) | Render / Railway / AWS ECS behind Cloudflare | \$0 (Hobby eval) – \$20/mo (Pro) | Automated zero-downtime deploys & SSL |
| **Managed PostgreSQL** | Neon / Supabase / Railway Postgres (with PITR) | AWS RDS PostgreSQL (`db.t4g.micro`) | \$0–\$25/mo | Automated daily snapshots & failover |
| **Media & 3D Asset Storage** | Cloudflare R2 (zero egress fees) | AWS S3 + CloudFront CDN | \$0–\$5/mo | Versioned object storage for farm photos/GLB |
| **Transactional Email (Optional)** | Resend / Postmark (activated only on approval) | Amazon SES | \$0–\$10/mo | SPF/DKIM/DMARC DNS verification |
| **Domain & DNS** | Cloudflare Registrar / Namecheap (`.com` / `.in`) | Existing client registrar | ~\$10–\$15/year | Annual renewal + HTTPS auto-cert |
| **Monitoring & Uptime** | Better Stack / UptimeRobot polling `/api/health` | Sentry + CloudWatch | \$0–\$15/mo | Alerting on 5xx / DB latency spikes |

**Estimated Total Recurring Production Infrastructure:** ~**\$20–\$60 USD/month** (plus ~\$12/year domain renewal) once scaled to managed production tiers.

---

## 3. Domain, DNS & HTTPS Configuration Checklist (Post-Approval)
1. Point apex domain (`@`) and `www` CNAME to the approved hosting provider.
2. Configure canonical redirect (`www` → apex or apex → `www`) consistently with `NEXT_PUBLIC_SITE_URL`.
3. Verify TLS 1.3 SSL certificate provisioning and confirm HSTS (`Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`) is active.
4. Confirm secure `HttpOnly` session cookies (`ranja_admin_session`) operate strictly over HTTPS (`COOKIE_INSECURE_LOCAL` unset in production).
5. Submit `https://<domain>/sitemap.xml` to Google Search Console and Bing Webmaster Tools.

---

## 4. Complete API Reference Summary
### Public Endpoints (Rate-Limited, Zod-Validated, CSRF Same-Origin Protected)
- `GET /api/health` — Live platform status, locale config, database ping latency, uptime.
- `GET /api/public/livestock` — Paginated, filterable published cows & buffaloes.
- `GET /api/public/products` — Paginated, filterable published dairy products.
- `POST /api/public/enquiries` — General, multi-product, and livestock customer enquiries (`RDF-...`).
- `POST /api/public/bulk-supply` — Commercial retail/restaurant/distributor enquiries (`RDF-BULK-...`).
- `POST /api/public/farm-visit` — Farm visit enquiries requiring manual owner approval (`RDF-VISIT-...`).
- `POST /api/public/feedback` — Private customer feedback (`RDF-FB-...`, never published as public testimonials without consent).

### Protected Administrative Endpoints (Server-Enforced JWT + 7-Role RBAC + Audit Logged)
- Auth: `POST /api/admin/auth/login`, `POST /api/admin/auth/logout`, `GET /api/admin/auth/session`, `POST|PUT /api/admin/auth/password-reset`, `POST /api/admin/auth/2fa`
- Executive & Governance: `GET /api/admin/overview`, `GET /api/admin/analytics` (`?format=csv`), `GET|PUT /api/admin/settings`, `GET|POST|PATCH /api/admin/users`, `GET /api/admin/audit-logs`
- Livestock: `GET|POST /api/admin/livestock`, `PATCH|DELETE /api/admin/livestock/[species]/[id]`, `POST /api/admin/livestock/bulk`, `GET|POST /api/admin/breeds`
- Dairy & Inventory: `GET|POST /api/admin/products`, `PATCH|DELETE /api/admin/products/[id]`, `GET|POST /api/admin/products/[id]/assets-3d`, `GET|POST /api/admin/products/[id]/relations`, `GET|POST /api/admin/categories`, `GET|POST /api/admin/inventory`
- Content, Media & Translations: `GET|PUT /api/admin/homepage`, `GET|PUT /api/admin/cms`, `GET|PUT /api/admin/translations`, `GET|PATCH /api/admin/media`, `POST /api/admin/media/upload`, `GET|POST /api/admin/gallery`, `GET|POST /api/admin/virtual-tour`
- Customer CRM: `GET /api/admin/enquiries`, `PATCH|DELETE /api/admin/enquiries/[id]`, `GET|PATCH /api/admin/farm-visits`, `GET|PUT /api/admin/templates`

---

## 5. Brand Assets, 3D Assets & Media Licensing Register
| Asset | Path / Location | Type | Licensing / Status |
| :--- | :--- | :--- | :--- |
| Primary Logo Slot | `public/brand/logo-placeholder.svg` | Scalable SVG (Single-Source Slot) | Replace with final client master vector `.svg` if revised; powers header, footer, favicon, admin, and 3D labels |
| Studio Dairy & Farm Visuals | `public/images/*.jpg` (12 studio renders) | Illustrative Concept Photography | Clearly disclosed as conceptual packaging/illustrative renders until replaced with actual farm photos |
| 3D Packaging Models (7 Types) | `src/components/products/three/DairyPackagingCanvas.tsx`, `src/components/home/ProductBottle3DCanvas.tsx` | Original Procedural Three.js Geometry | 100% original code-generated WebGL geometry + optional GLB/GLTF upload slots (`Product3DAsset`) |
| 3D Virtual Farm Scene | `src/components/farm/Illustrative3DFarmCanvas.tsx` | Original Procedural Three.js Scene | Clearly labelled *Artistic Brand Visualization* until actual 360° panoramas are uploaded |
| Self-Hosted Fonts | `@fontsource/playfair-display`, `@fontsource/inter`, `@fontsource/noto-serif-gurmukhi`, `@fontsource/noto-sans-gurmukhi` | SIL Open Font License (OFL) | Bundled offline-safe inside build; zero third-party font tracking |

---

## 6. Post-Launch Maintenance Schedule
- **Daily (Automated):** PostgreSQL encrypted snapshots, `/api/health` uptime checks, customer enquiry review by Enquiry Manager.
- **Weekly:** Review farm visit requests, verify media uploads & translations, inspect `/admin/audit-logs`.
- **Monthly:** Run `pnpm audit --prod`, update patch dependencies in staging first, review Core Web Vitals & Search Console indexing, verify broken links.
- **Quarterly:** Execute a non-production database restore drill (`docs/BACKUP_AND_RECOVERY.md`), rotate `AUTH_SESSION_SECRET` / API keys per security policy, audit administrator user roster.
- **Annually:** Confirm domain & SSL auto-renewal, review Privacy Policy and Terms & Conditions with qualified legal counsel.

---

## 7. Optional Future Expansion Roadmap (Not Implemented / Requires Separate Approval)
1. Online Dairy Product Ordering & Regulated Payment Gateway Integration (UPI / Cards / NetBanking).
2. Daily Morning/Evening Milk Delivery Route & Subscription Management.
3. Customer Self-Service Accounts & Digital Passbook / Billing History.
4. Automated Cold-Chain Batch & Distributor Portal.
5. Native iOS / Android Mobile Companion App for Farm Staff & Regular Customers.
