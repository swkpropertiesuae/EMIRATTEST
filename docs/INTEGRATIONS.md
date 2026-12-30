# Integrations: What Runs Where

Nothing is hidden behind silent mocks. When an optional external integration is unconfigured, features degrade visibly (shown in Ops → Settings) instead of faking external calls.

| Area | Without external credentials | With production credentials |
|---|---|---|
| Case lifecycle, 1+2 fee engine, quotes, ledger, refunds, 18-country registry, Zero-Storage RAM Safe Scan, SHA-256 audit chain, MFA, Verification Tools | Always active (SQLite / PostgreSQL) | Same |
| Document text extraction | Bundled offline Tesseract OCR + PDF text layer; fields remain provisional until confirmed | `LLM_BASE_URL` adds grounded structured extraction validated against scanned text |
| Assistant (Web, Android, WhatsApp) | Grounded answers from verified UAE/global knowledge articles; complex legal cases route to Dubai desk | `LLM_BASE_URL` generates bilingual grounded answers from the same verified corpus |
| Upload malware scan | MIME/extension verification, executable signature & EICAR checks | `CLAMD_HOST` scans uploads via ClamAV (`CLAMD_REQUIRED=1` enforces strict fail-closed scanning) |
| Email | Queued visibly in outbox (`queued_no_transport`) | `SMTP_*` (Amazon SES) or `RESEND_API_KEY` |
| Web Push | Disabled | `VAPID_PUBLIC_KEY` / `VAPID_PRIVATE_KEY` |
| Card Payments | Bank transfer with finance reconciliation | CBUAE-compliant split-payment PSP (`STRIPE_SECRET_KEY` + webhook secret) |
| WhatsApp | Interactive browser simulator at `/whatsapp-demo` (same engine + Menu 8 Safe Scan) | Meta WhatsApp Cloud API or Twilio credentials |
| Backups & Vault Mirror | Scheduled snapshots in `BACKUP_DIR` | `S3_*` uploads encrypted backups and KMS vault mirrors |
| Error Tracking | Local structured Pino logs | `SENTRY_DSN` + `VITE_SENTRY_DSN` (with UAE PDPL PII scrubbing) |
| Sign-In | Email + password + TOTP MFA | `OIDC_*` adds enterprise SSO (PKCE + nonce verification) |

**Non-Government Boundary:** emirattest.com operates strictly as an independent private facilitator under Dubai Mainland **DET Activity 8299003 (8299.85)** framework. It tracks official stages from verified evidence and official receipts at `0%` markup, never claiming direct government authority or guaranteed approvals.
