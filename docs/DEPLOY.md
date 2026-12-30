# Deployment Guide

## 1. Live Enterprise AWS Production (Recommended — Active on `https://emirattest.com`)
See [`docs/AWS-ENTERPRISE-DEPLOYMENT.md`](AWS-ENTERPRISE-DEPLOYMENT.md) for the live AWS production topology (`eu-north-1` · Account `577459329767` · CloudFront `E3K9SHO6H6SB8D` · S3 immutable asset hosting + signed Android APK + ECS Fargate API + CodeBuild + WAFv2).

## 2. Single-Container Docker Deployment (Any Cloud / VPS / Render)
One container serves both the Express 5 API and compiled `web/dist` static bundle:
```bash
# Evaluation mode (seeds sample personas)
docker build -t emirattest .
docker run -p 8787:8787 -e DEMO_MODE=1 emirattest

# Production mode (verified UAE catalogue & routes only)
cp .env.example .env   # set SESSION_SECRET, APP_BASE_URL, DEMO_MODE=0, REQUIRE_STAFF_MFA=1
docker compose up -d --build
```
Render blueprint (`render.yaml`) is also included at the repository root for quick preview instances.

## 3. Environment Variables
See `.env.example` and `.env.production.example` for every switch (`DEMO_MODE`, `SESSION_SECRET`, `APP_BASE_URL`, `STRIPE_*`, `WHATSAPP_*`, `TWILIO_*`, `LLM_*`, `SMTP_*`, `RESEND_API_KEY`, `S3_*`, `CLAMD_*`, `VAPID_*`, `OIDC_*`, `SENTRY_DSN`, `VITE_SENTRY_DSN`, `REQUIRE_STAFF_MFA`, `CORS_ORIGINS`).

## 4. Production Checklist
1. Set `DEMO_MODE=0`, `REQUIRE_STAFF_MFA=1`, strong 64-byte `SESSION_SECRET`, and `APP_BASE_URL=https://emirattest.com`.
2. Create initial administrator with `node server/scripts/create-admin.js` (remove `ADMIN_PASSWORD` from env afterwards).
3. Put CloudFront / TLS reverse proxy in front (`TRUST_PROXY=1`); cache `/assets/*`, `/images/*`, `/brand/*`, `/icons/*` with `public,max-age=31536000,immutable`, `index.html` with `public,max-age=0,s-maxage=3600,must-revalidate`, and enable `Compress=true` on `/api/*`.
4. Configure email (`SMTP_*` / `RESEND_API_KEY`), encrypted storage mirror (`S3_*`), ClamAV (`CLAMD_HOST`), Sentry (`SENTRY_DSN`), and live WhatsApp Cloud API credentials.
5. Point uptime monitoring to `/healthz` (ALB) and `/api/public/config` (CDN), and scrape `/metrics` with Bearer `METRICS_TOKEN`.
6. Scheduled backups run into `BACKUP_DIR` (and S3 when configured). Restore with server stopped: `npm run restore -w server -- <file>.db.gz`.
