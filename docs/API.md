# API Overview

Base path `/api`. JSON in/out. Auth: `httpOnly` cookie (web, requires `X-Requested-With: emirattest` on writes) or `Authorization: Bearer <token>` (native Android app & Enterprise API clients). Errors return `{ "error": "message" }`.

## Public & Verification Tools Endpoints (`/api/public/*`)

| Area | Endpoints |
|---|---|
| Catalogue & Config | `GET /public/config · /public/categories · /public/services · /public/services/:slug · /public/routes · /public/routes/:slug · /public/kb · /public/intelligence · /public/health` |
| 1 + 2 Minimum Estimator | `POST /public/estimate` (separates `1. Fixed Exact Govt Charges` + `2. emirattest.com Platform Charge` + `5% VAT`; optional `3. Pickup & Delivery` only when emirate supplied) |
| Zero-Storage Safe Scan | `POST /public/ephemeral-scan` (encrypts upload in volatile `AES-256-GCM` RAM, wipes buffer to `0 bytes`, returns exact steps, itemised emirattest.com Direct vs registered agent quotes, and SHA-256 wipe proof) |
| Verification Tools Suite | `GET /public/competitors` · `POST /public/preflight-audit` · `POST /public/quote-xray` · `POST /public/digital-bridge` · `POST /public/critical-path` · `POST /public/compare-providers` · `GET /public/verify-seals` · `GET /public/verify-seal/:code` · `POST /public/verify-link` |
| Public Assistance & Tracking | `POST /public/assistant` · `POST /public/callback` · `POST /public/track` · `GET /public/calendar/:token.ics` |

## Authenticated, Workspace, OS & Enterprise Endpoints

| Area | Endpoints |
|---|---|
| Auth & Recovery | `POST /auth/register · /auth/login (202 → mfa_required) · /auth/logout · /auth/forgot · /auth/reset · /auth/verify/send · /auth/verify · /auth/password · /auth/mfa/{setup,enable,disable}` · `GET /auth/me · /auth/sessions · /auth/sso/{config,start,callback}` · `POST /auth/sessions/revoke-all` |
| Cases & Quotes | `GET/POST /cases · GET /cases/:id · /cases/:id/{planner,readiness,providers,completion-pack}` · `POST /cases/:id/{documents,submit,provider,messages,cancel,recovery,appointments,complaints,feedback}` · `POST /cases/:id/quotes/:qid/{accept,reject}` · PDFs: `GET /cases/:id/{quotes/:qid/pdf,payments/:pid/receipt.pdf,summary.pdf}` |
| Documents | `GET /documents/:id/{link,history,file(signed)}` · `POST /documents/:id/{extract,verification}` · `PATCH/DELETE /documents/:id` |
| Payments | `GET /payments/:token · POST /payments/:token/{charge,stripe,bank-proof} · POST /payments/webhook/stripe` |
| Account & Privacy | `GET /account/{notifications,profiles,consents,reminders,readiness-records,expiry-radar,export,suppliers,bookings,search,calendar-link,push/key,dsr}` · `POST /account/{profiles,profiles/:id/grants,reminders,expiry-radar,dsr,bookings,bookings/:id/confirm,push/subscribe,push/unsubscribe}` · `DELETE /account/expiry-radar/:id` |
| Organisation (B2B) | `GET /org/:id · /org/:id/{members,purchasing,employees,invoices,reports/:type,integrations}` · `POST /org/:id/{bulk/validate,bulk/commit,employees,cost-centers,purchase-orders,invoices/generate,subscription,api-keys,webhooks,webhooks/test}` · public `GET/POST /invites/:token` |
| Provider & Field Agent | `GET /provider/{me,assignments,assignments/:id,settlements}` · `POST /provider/assignments/:id/{request-info,stage,submission,exception}` · `PATCH /provider/profile` · `GET /agent/tasks[/:id]` · `POST /agent/{events,events/:id/photo,incidents}` |
| Emirattest OS & Ops | `GET /os/{overview,mobile-staff}` · `POST /os/{counters,attendance/checkin,seals}` · `PATCH /os/counters/:id` · `GET /ops/{dashboard,cases,cases/:id,network,routes,providers,support,finance/*,users,audit,settings,outbox,dsr,backups,system}` |
| WhatsApp Engine | `GET/POST /whatsapp/webhook` (Meta Cloud API) · `POST /whatsapp/twilio` · `POST /whatsapp/simulate` · `GET /whatsapp/status` (includes Menu `8` Zero-Storage Safe Scan) |
| Enterprise API (`/api/v1`) | `GET /v1/cases[/:ref]` · `POST /v1/cases` with `Authorization: Bearer emt_live_…` and mandatory `Idempotency-Key` |
| Health & Metrics | `GET /healthz` · `GET /readyz` · `GET /metrics` (Bearer `METRICS_TOKEN`; hidden in production when unset) |

Webhook deliveries carry `X-Emirattest-Event`, `X-Emirattest-Delivery`, `X-Emirattest-Timestamp`, and `X-Emirattest-Signature: sha256=HMAC(secret, "<timestamp>.<body>")`, with exponential retry backoff (`0, 1, 5, 30, 120 min`).
