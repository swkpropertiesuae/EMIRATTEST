# Architecture

```
 Web / PWA (React 18 + Vite 5)   Native Android (Kotlin / Compose)   WhatsApp (Meta / Twilio)   Enterprise API (/api/v1)
              └─────────────────────────┴────────────────────────────────────┴──────────────────────────┘
                                                  Amazon CloudFront (PriceClass_200, Gzip/Brotli)
                                                   ├─ Static SPA, WebP Flags/Photos, APK ──▶ Private S3
                                                   └─ /api/*, /healthz, /readyz ───────────▶ ALB + WAFv2
                                                                                               ▼
                                                             Express 5 API (AWS ECS Fargate, eu-north-1)
                                   auth · MFA · record isolation · rate limits · CSRF guard · hash-chained audit
                                   ┌────────────┬──────────────┬─────────────────┬──────────────┬────────────┬────────────┐
                                   Case engine  1+2 Fee engine Requirements &    Zero-Storage   Ledger &     Assistants
                                   17-state     0% govt markup 18-country chains Safe Scan RAM  CBUAE split  AI + KB +
                                   tasks/SLA    variations     + 12 playbooks    + OCR/vault    settlements  WhatsApp M8
                                   └────────────┴──────────────┴─────────────────┴──────────────┴────────────┴────────────┘
                                        SQLite / Amazon RDS PostgreSQL 16 · KMS S3 upload vault · outbox/webhook queues
```

## Core Domain & Compliance Principles
* **Transparent 1 + 2 Minimum Pricing** — Every quote strictly separates `1. Fixed Exact Government Charges (0% markup)` from `2. emirattest.com Platform Charge` (`AED 39` Direct / `AED 19` B2B / `AED 29/pg` MOJ legal translation, `+5% UAE VAT` strictly on platform fee). `3. Pickup & delivery` is strictly optional on client request only (`server/src/domain/pricing.js`).
* **Zero-Storage RAM Safe Scan** — `/api/public/ephemeral-scan` and WhatsApp Menu `8` encrypt uploaded scans in volatile RAM (`AES-256-GCM`), extract steps and itemised quotes, and explicitly zero-fill buffers (`0 bytes` persisted) before returning a cryptographic wipe receipt.
* **One case owner, named task owners** — Every status has an explicit owner and next action due time (`server/src/domain/cases.js`).
* **Official charges ≠ retained revenue** — Ledger strictly separates `authority_payable`, `supplier_payable`, `vat_payable`, `deferred_service_fee`, `service_fee_revenue`, and `refund` (`server/src/domain/payments.js`, `finance.js`).
* **Evidence, not elapsed time, moves cases** — Stages complete only with an evidence reference; custody events record capture vs sync time and chain into SHA-256 verification seals.
* **Strict Access Isolation** — `server/src/domain/access.js` enforces role and tenant boundaries (customer ↔ customer, employer ↔ family, HR ↔ documents, provider ↔ unassigned cases, staff OS `/api/os/*`).
* **Registry as a product** — Routes carry version, official sources, reviewer, and freshness dates (`server/src/domain/catalog.js`).

## Frontend Performance & Resilience Architecture (`web/src/`)
* **Zero-Flicker Layout Suspense:** `<Suspense>` wraps `<Outlet />` inside `PublicLayout` (never wrapping `<header>` or `<footer>`), eliminating dropdown freezes on lazy route navigation.
* **Instant Prefetch & Client Caching:** `web/src/prefetch.js` prefetches lazy route chunks on nav hover/focus; `web/src/api.js` caches public `GET` endpoints in memory (5-min TTL + in-flight deduplication); `CommandCenter.jsx` debounces (`140–160ms`), aborts superseded POSTs, and caches results across all 7 Verification Tools tabs.
* **Non-Blocking Fonts & Lazy Arabic:** Latin fonts (`Bricolage Grotesque`, `Hanken Grotesk`, `JetBrains Mono`) load asynchronously; `Noto Sans Arabic` loads dynamically only when Arabic RTL mode is active.
* **PWA & Edge Caching:** `web/public/sw.js` (`emirattest-shell-v21`) serves hashed `/assets/*` cache-first and `/brand/*`, `/images/*`, `/icons/*` stale-while-revalidate; CloudFront caches hashed assets for 1 year (`immutable`) and `index.html` at edge (`s-maxage=3600`).

## Code Map
```
server/src/
  app.js index.js jobs.js seed.js config.js db.js schema.js
  lib/    auth.js audit.js intelligence-data.js sentry.js ocr.js pdf.js util.js
  domain/ catalog* pricing providers cases quotes payments operations documents
          planner finance access notify webhooks ai whatsapp whatsapp-transport time
  routes/ auth public cases documents payments account org provider agent ops os whatsapp v1
web/src/
  App.jsx api.js auth.jsx i18n.jsx ui.jsx prefetch.js styles.css experience.css ui21st.css
  components/ Experience.jsx CompetitorPlus.jsx AppStoreBadges.jsx CommercialChrome.jsx
              Onboarding21st.jsx SeoHead.jsx ui21st.jsx
  pages/      public.jsx CommandCenter.jsx MobileApp.jsx EmirattestOS.jsx LegalSuite.jsx
              auth.jsx account.jsx
  app/        Shell.jsx customer.jsx case.jsx org.jsx provider.jsx agent.jsx ops.jsx
android-native/
  app/src/main/java/com/emirattest/app/ (data/, ui/theme/, ui/components/, ui/screens/, viewmodel/)
  app/src/main/res/ (font/*.ttf, drawable/flag_*.webp, brand drawables)
  play-store/ (Play Console graphics, EN/AR listings, Data Safety, Build Guide)
infra/aws/
  emirattest-aws-stack.yaml buildspec.yml deploy-aws.ps1 terraform/
```
