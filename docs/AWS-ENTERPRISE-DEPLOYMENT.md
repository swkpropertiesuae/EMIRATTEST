# emirattest.com — Enterprise AWS Production Architecture & Deployment Runbook

## 1. Live Production AWS Topology (`eu-north-1` · Account `577459329767`)

emirattest.com runs in production on AWS with Cloudflare DNS routing `emirattest.com` & `www.emirattest.com` to **Amazon CloudFront (`E3K9SHO6H6SB8D`, `PriceClass_200` including Dubai/Middle East Edge PoPs)** and **ECS Fargate (`emirattest-prod-cluster` / `emirattest-prod-api-svc`)** behind an Application Load Balancer + AWS WAFv2.

*(Note: All CloudFormation and Terraform blueprints in `infra/aws/` also support direct multi-AZ deployment into `me-central-1` UAE for dedicated UAE regional hosting as volume scales.)*

```
Users (Web / PWA, Native Kotlin Android APK v2.0.0, WhatsApp Webhooks)
          │
          ▼  Cloudflare DNS (emirattest.com / www.emirattest.com)
┌──────────────────────────────────────────────────────────────────────┐
│  Amazon CloudFront CDN (E3K9SHO6H6SB8D · TLS 1.3 · Gzip/Brotli)     │
│   ├─ /assets/*, /images/*, /brand/*, /icons/* (1-yr immutable) ──▶ S3│
│   ├─ /index.html (s-maxage=3600, must-revalidate) ───────────────▶ S3│
│   ├─ /downloads/emirattest-v2.0.0.apk (signed Android APK) ──────▶ S3│
│   └─ /api/* (Compress=true), /healthz, /readyz ────────────┐         │
└────────────────────────────────────────────────────────────┼─────────┘
                                                             ▼
┌──────────────────────────────────────────────────────────────────────┐
│  AWS WAFv2 + Application Load Balancer (ALB, /healthz 15s checks)    │
└───────────────────────────────┬──────────────────────────────────────┘
                                ▼ (Private App Subnets)
┌──────────────────────────────────────────────────────────────────────┐
│  Amazon ECS Fargate (emirattest-prod-cluster / emirattest-prod-api)  │
│   • Non-root Docker image (node:22-slim) built via AWS CodeBuild     │
│   • DEMO_MODE=0, secrets injected via AWS Secrets Manager            │
│   • Structured Pino logs → CloudWatch + PDPL-scrubbed Sentry         │
└──────────────┬─────────────────────────┬─────────────────────────────┘
               ▼                         ▼
┌─────────────────────────┐  ┌─────────────────────────────────────────┐
│ Amazon RDS PostgreSQL   │  │ Private S3 Vault (KMS) + S3 Frontend    │
│ 16 (Encrypted Backups)  │  │ emirattest-prod-web-577459329767-eu-n-1 │
└─────────────────────────┘  └─────────────────────────────────────────┘
```

---

## 2. Live Production Resource Map (`--profile emirattest`, `eu-north-1`)

| Component | Live Identifier | Notes |
|---|---|---|
| **AWS Account** | `577459329767` (`Fresh Deploy`) | Dedicated production account |
| **CloudFront CDN** | `E3K9SHO6H6SB8D` (`https://emirattest.com`) | `PriceClass_200`, `Compress=true` on `/` & `/api/*` |
| **Frontend S3 Bucket** | `emirattest-prod-web-577459329767-eu-north-1` | Immutable 1-yr `/assets/*`, `/images/*`, `/brand/*`, `/icons/*`; `s-maxage=3600` on `index.html`; `downloads/emirattest-v2.0.0.apk` |
| **ECS Cluster / Service** | `emirattest-prod-cluster` / `emirattest-prod-api-svc` | `DEMO_MODE=0`, zero-downtime rolling updates |
| **CodeBuild Project** | `emirattest-prod-builder` | Builds container from `infra/aws/buildspec.yml` into ECR |
| **Live Public Probe** | `https://emirattest.com/api/public/config` | Confirms `emirates=7`, `demo=false` |

---

## 3. Fast Production Frontend Sync & CloudFront Invalidation

```powershell
# 1. Build production Vite bundle & verify all 41 backend tests
npm run build
npm test

# 2. Sync static assets to S3 with immutable 1-year edge caching
aws s3 sync web\dist s3://emirattest-prod-web-577459329767-eu-north-1/ --profile emirattest --region eu-north-1 --delete --exclude "downloads/*" --exclude "assets/*" --exclude "images/*" --exclude "brand/*" --exclude "icons/*" --cache-control "public,max-age=300"
aws s3 sync web\dist\assets s3://emirattest-prod-web-577459329767-eu-north-1/assets/ --profile emirattest --region eu-north-1 --delete --cache-control "public,max-age=31536000,immutable"
aws s3 sync web\dist\images s3://emirattest-prod-web-577459329767-eu-north-1/images/ --profile emirattest --region eu-north-1 --delete --cache-control "public,max-age=31536000,immutable"
aws s3 sync web\dist\brand s3://emirattest-prod-web-577459329767-eu-north-1/brand/ --profile emirattest --region eu-north-1 --delete --cache-control "public,max-age=31536000,immutable"
aws s3 sync web\dist\icons s3://emirattest-prod-web-577459329767-eu-north-1/icons/ --profile emirattest --region eu-north-1 --delete --cache-control "public,max-age=31536000,immutable"
aws s3 cp web\dist\index.html s3://emirattest-prod-web-577459329767-eu-north-1/index.html --profile emirattest --region eu-north-1 --content-type "text/html; charset=utf-8" --cache-control "public,max-age=0,s-maxage=3600,must-revalidate"
aws s3 cp web\dist\sw.js s3://emirattest-prod-web-577459329767-eu-north-1/sw.js --profile emirattest --region eu-north-1 --content-type "application/javascript; charset=utf-8" --cache-control "no-cache,no-store,must-revalidate"

# 3. Upload signed Android APK (whenever updated)
aws s3 cp web\public\downloads\emirattest-v2.0.0.apk s3://emirattest-prod-web-577459329767-eu-north-1/downloads/emirattest-v2.0.0.apk --profile emirattest --region eu-north-1 --content-type "application/vnd.android.package-archive" --content-disposition 'attachment; filename="emirattest-v2.0.0.apk"' --cache-control "public,max-age=300"

# 4. Invalidate CloudFront edge cache
aws cloudfront create-invalidation --distribution-id E3K9SHO6H6SB8D --paths "/*" --profile emirattest
```

---

## 4. Full-Stack Observability & Error Tracking (Sentry + CloudWatch)

1. **Backend Sentry (`server/src/lib/sentry.js`):** `@sentry/node` with `sendDefaultPii: false` and recursive `beforeSend` UAE PDPL scrubbing (`password`, `token`, `passport`, `emirates_id`, `otp`, `fileBase64`, `card`, `iban`).
2. **Frontend Sentry (`web/src/lib/sentry.js` & `web/src/main.jsx`):** Lightweight native envelope reporter activated when `VITE_SENTRY_DSN` is set at build time, scrubbing Emirates IDs, emails, and UAE phone numbers client-side.
3. **GitHub Actions CI/CD (`.github/workflows/deploy-aws.yml`):** Automatically validates all 41 tests and builds `web/dist` on every push to `main`; manual `workflow_dispatch` runs keyless OIDC ECR build, ECS Fargate rolling update, S3 sync, CloudFront invalidation, and live `/api/public/config` verification.

---

## 5. Pre-Launch Security & UAE Compliance Checklist
- [x] `DEMO_MODE=0` verified live on ECS (`https://emirattest.com/api/public/config` returns `demo: false`).
- [x] CloudFront HTTPS TLS 1.3 + `Compress: true` on `/` and `/api/*` + 1-year immutable asset caching live.
- [x] Direct signed Android APK `v2.0.0` (`1.82 MB`) served with `application/vnd.android.package-archive` and public SHA-256 verification.
- [ ] Populate DET Trade Licence `8299003 (8299.85)` number and FTA TRN in `web/src/pages/LegalSuite.jsx` upon issuance.
- [ ] Bind live CBUAE-licensed split-payment PSP (`STRIPE_*` / UAE PSP) and Meta WhatsApp Cloud API production webhook credentials in AWS Secrets Manager.
