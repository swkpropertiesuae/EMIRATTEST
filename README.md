<p align="center"><img src="web/public/brand/primary-full-color.png" alt="emirattest.com — Attested in the UAE. Accepted Worldwide." width="380"></p>

# emirattest.com — Attested in the UAE. Accepted Worldwide.

Full-stack UAE & global document attestation, MOJ legal translation, MOHESR degree recognition, residency/PRO coordination, **Emirattest OS** operations platform, **WhatsApp Business Assistant**, **Native Android Play Store App (Kotlin / Jetpack Compose)**, and **AWS Enterprise CloudFormation Infrastructure**.

## Transparent 1 + 2 Pricing Architecture
Every calculator and quote across web, mobile, and WhatsApp highlights **minimum charges only**:
1. **Fixed Exact Government Charges** — UAE MOFA `AED 150` (personal/academic) / `AED 2,000` (commercial POA) / `AED 150` (eDAS 2.0) billed at exact official receipt (`0% markup`).
2. **emirattest.com Platform Charge** — `AED 39` direct packet (up to 5 documents), `AED 19` B2B corporate volume, `AED 29/page` MOJ sworn legal translation (`5% UAE VAT` strictly on platform fee).
3. **Pickup & Delivery** — Strictly optional on client request only (`AED 0` for digital UAE MOFA routes or Dubai desk drop-off).

## Repository Architecture

| Module | Stack & Highlights | Path |
|---|---|---|
| **Web Application & PWA** | React 18, Vite 5, Framer Motion, 21st.dev interactive controls, Hero Minimum-Charge Calculator, 12-Country Corridor Hub (`/countries`), MOHESR vs MOE Equivalency Navigator, 5-Point Rejection Radar, Zero-Storage RAM Scan (`/mobile`), Emirattest OS (`/os`), English + Arabic RTL, full SEO/AEO/GEO (`sitemap.xml`, `llms.txt`) | `web/` |
| **Backend API & WhatsApp Engine** | Express 5, SQLite / PostgreSQL, 17-state evidence-based case lifecycle, SHA-256 custody audit log, OCR, Meta/Twilio bilingual WhatsApp bot (Menu 8 zero-storage RAM scan), scoped `/api/v1` + HMAC webhooks, 41 automated tests | `server/` |
| **Native Android Play Store App** | Kotlin, Jetpack Compose, Material 3 (`com.emirattest.app`, Android 15 / API 35), Play Store graphics & listing assets (upload keystore excluded from Git) | `android-native/` |
| **Capacitor Cross-Platform Shell** | iOS & Android hybrid shell + brand splash/icon assets | `mobile/` |
| **AWS Production Infrastructure** | CloudFormation (`VPC`, `ALB`, `ECS Fargate`, `RDS PostgreSQL 16`, `S3 + CloudFront`, `WAF`, `CloudFront SPA/www Function`) | `infra/aws/` |

## Local Development & Testing

```bash
npm install
npm run build        # compiles web/dist
npm test -w server   # runs all 41 backend & security tests
npm start            # serves API + web at http://localhost:8787
```

- **Production mode** (`DEMO_MODE=0`): loads verified UAE catalogue, routes, and requirements registry only.
- **Evaluation mode** (`DEMO_MODE=1`): seeds sample customer, corporate HR, provider, agent, and staff personas.
- **Docker**: `cp .env.example .env && docker compose up --build`.

## Documentation

[`ARCHITECTURE.md`](docs/ARCHITECTURE.md) · [`API.md`](docs/API.md) · [`WHATSAPP.md`](docs/WHATSAPP.md) · [`ANDROID.md`](docs/ANDROID.md) · [`DEPLOY.md`](docs/DEPLOY.md) · [`INTEGRATIONS.md`](docs/INTEGRATIONS.md)
