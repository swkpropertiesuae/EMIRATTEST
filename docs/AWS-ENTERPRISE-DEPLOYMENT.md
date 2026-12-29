# Emirattest.com — Enterprise AWS Production Architecture & Deployment Runbook

## 1. UAE Data Residency & High-Availability Topology (`me-central-1` — Dubai)

Emirattest.com is architected for enterprise commercial deployment in **AWS Middle East (UAE — `me-central-1`)**, ensuring:
- **UAE PDPL Compliance (Federal Decree-Law No. 45 of 2021):** Customer records, encrypted uploads, audit chains, and backups remain physically inside the UAE region unless an applicant explicitly requests an international consular routing leg.
- **Sub-15 ms Latency in Dubai & Abu Dhabi:** Local CloudFront UAE Edge PoPs (`PriceClass_200`) + regional Application Load Balancer in `me-central-1`.
- **Zero Single Point of Failure:** 2-AZ VPC (`me-central-1a`, `me-central-1b`), Multi-AZ NAT Gateways, Multi-AZ ECS Fargate Auto-Scaling (`2 → 10` containers) with deployment circuit-breaker rollback, and Multi-AZ Amazon RDS PostgreSQL 16.

```
Users (Web, iOS/Android Capacitor, WhatsApp Webhooks)
          │
          ▼  Route 53 (emirattest.com / www / api)
┌───────────────────────────────────────────────────────────┐
│  Amazon CloudFront CDN (TLS 1.3 + Security Headers + OAC) │
│   ├─ /* (SPA, WebP Images, Brand Assets) ──▶ Private S3   │
│   └─ /api/*, /healthz, /readyz ────────────────────┐      │
└────────────────────────────────────────────────────┼──────┘
                                                     ▼
┌───────────────────────────────────────────────────────────┐
│  AWS WAFv2 (OWASP Core + SQLi + 1,500 req/5m Rate Limit)  │
│  Application Load Balancer (ALB, TLS 1.3, /healthz 15s)   │
└──────────────────────────┬────────────────────────────────┘
                           ▼ (Private App Subnets — Zero Public IP)
┌───────────────────────────────────────────────────────────┐
│  Amazon ECS Fargate Cluster (Auto-Scaling 2 → 10 tasks)   │
│   • Non-root Docker image (node:22-slim) from Amazon ECR  │
│   • Secrets injected at boot via AWS Secrets Manager      │
│   • Structured Pino logs → CloudWatch + Sentry (@sentry)  │
│   • Prometheus /metrics secured by METRICS_TOKEN          │
└──────────┬───────────────────────┬────────────────────────┘
           ▼ (Isolated Data Tier)  ▼
┌──────────────────────┐  ┌─────────────────────────────────┐
│ Amazon RDS Postgres  │  │ Private S3 Vault + Encrypted EFS│
│ 16 Multi-AZ (KMS)    │  │ KMS CMK + 730-day PDPL Lifecycle│
│ 14-day Auto Backups  │  │ Amazon SES (me-central-1 SMTP)  │
└──────────────────────┘  └─────────────────────────────────┘
```

---

## 2. Full-Stack Observability & Error Tracking (Sentry + CloudWatch)

1. **Backend Sentry (`server/src/lib/sentry.js`):**
   - Uses `@sentry/node` with `sendDefaultPii: false` and recursive `beforeSend` UAE PDPL scrubbing (`password`, `token`, `passport`, `emirates_id`, `otp`, `fileBase64`, `card`, `iban` are stripped before leaving AWS).
   - Configured via `SENTRY_DSN`, `SENTRY_ENVIRONMENT`, `SENTRY_RELEASE`, and `SENTRY_TRACES_SAMPLE_RATE`.
2. **Frontend Sentry (`web/src/lib/sentry.js` & `web/src/main.jsx`):**
   - Zero-bloat native envelope reporter activated automatically when `VITE_SENTRY_DSN` is passed at build time.
   - Captures React `ErrorBoundary`, `window.onerror`, and `unhandledrejection` events while scrubbing Emirates IDs, emails, and UAE phone numbers client-side.
3. **CloudWatch Alarms & SNS (`infra/aws/terraform/monitoring.tf`):**
   - Automated email/PagerDuty alerts on ALB 5xx spikes, unhealthy ECS `/healthz` targets, ECS CPU > 80%, RDS CPU > 80%, and RDS free storage < 10 GB.
   - Built-in CloudWatch Executive Dashboard (`emirattest-prod-operations-uae`).

---

## 3. Step-by-Step Deployment Procedure

### Fast Path — One-Click AWS CLI Deploy (Zero Local Docker or Terraform Required!)
Because AWS CLI v2 is installed locally, you can deploy the entire UAE (`me-central-1`) stack — VPC, ALB, WAFv2, ECR, ECS Fargate, RDS PostgreSQL 16 Multi-AZ, S3 Vault, CloudFront CDN, Secrets Manager, CloudWatch Alarms, and Cloud Docker Builder (AWS CodeBuild) — in **2 commands**:
```powershell
aws login
.\infra\aws\deploy-aws.ps1 -Region me-central-1 -DomainName emirattest.com -AlertEmail ops@emirattest.com
```
*(Backed by `infra/aws/emirattest-aws-stack.yaml` + `infra/aws/buildspec.yml`.)*

### Option B — Provision AWS Infrastructure via Terraform (`infra/aws/terraform/`)
```bash
cd infra/aws/terraform
cp terraform.tfvars.example terraform.tfvars
# Edit terraform.tfvars (domain_name, alert_email, route53_zone_id)
terraform init
terraform plan -out=tfplan
terraform apply tfplan
```

### Step B — Populate Runtime Secrets in AWS Secrets Manager
Update the secret created at `emirattest-prod/app-runtime-secrets` (never commit secrets to Git):
- `STRIPE_SECRET_KEY` & `STRIPE_WEBHOOK_SECRET` (CBUAE-compliant split payment / Stripe live)
- `WHATSAPP_ACCESS_TOKEN` & `WHATSAPP_APP_SECRET` (Meta WhatsApp Cloud API)
- `SENTRY_DSN` (Backend Sentry project DSN)

### Step C — Configure GitHub Actions OIDC & Deploy
Add the following repository secrets in GitHub (`Settings → Secrets and variables → Actions`):
- `AWS_DEPLOY_ROLE_ARN` (IAM Role trusted by GitHub OIDC for ECR, ECS, S3, CloudFront)
- `AWS_FRONTEND_S3_BUCKET` (from `terraform output frontend_s3_bucket`)
- `AWS_CLOUDFRONT_DISTRIBUTION_ID` (from `terraform output cloudfront_distribution_id`)
- `VITE_SENTRY_DSN` (Frontend Sentry project DSN)
- `SENTRY_AUTH_TOKEN`, `SENTRY_ORG`, `SENTRY_PROJECT` (optional release tracking)

Push to `main` — `.github/workflows/deploy-aws.yml` automatically runs all 41 tests, builds the Vite bundle, pushes the Docker image to ECR, performs a zero-downtime ECS Fargate rolling deploy with circuit-breaker rollback, syncs static assets to S3, invalidates CloudFront, and probes `/healthz` + `/readyz`.

---

## 4. Production Monthly Cost Estimate (`me-central-1` — UAE)

| Tier | Topology | Estimated Monthly AWS Cost |
| :--- | :--- | :--- |
| **Commercial MVP Launch** | 1× ECS Fargate (0.5 vCPU / 1 GB) + ALB + S3 + CloudFront + EFS + Single-AZ RDS `db.t4g.micro` + SES + Sentry Free | **~\$125 – \$165 / month** |
| **Enterprise Multi-AZ Production** (Terraform default) | 2× ECS Fargate (1 vCPU / 2 GB, auto-scale to 10) + ALB + WAFv2 + 2× NAT + Multi-AZ RDS `db.t4g.medium` + CloudFront + KMS + CloudWatch | **~\$330 – \$420 / month** |

---

## 5. Pre-Launch Security & UAE Compliance Verification Checklist
- [ ] `DEMO_MODE=0` and `REQUIRE_STAFF_MFA=1` verified in ECS Task Definition.
- [ ] Initial Operations Director account created via `ADMIN_EMAIL` / `ADMIN_PASSWORD` or `npm run create-admin -w server`.
- [ ] ACM DNS validation CNAME records confirmed for both `me-central-1` (ALB) and `us-east-1` (CloudFront).
- [ ] Amazon SES verified for `emirattest.com` with SPF, DKIM, and DMARC (`p=quarantine` / `p=reject`).
- [ ] Sentry backend + frontend test error captured and verified scrubbed of PII.
- [ ] UAE DET Documents Clearing trade licence (`8299.85`) and CBUAE-licensed PSP merchant onboarding verified before live public payments.
