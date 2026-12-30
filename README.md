<p align="center"><img src="web/public/brand/primary-full-color.png" alt="emirattest.com — Attested in the UAE. Accepted Worldwide." width="380"></p>

# emirattest.com — Attested in the UAE. Accepted Worldwide.

Production full-stack UAE MOFA & worldwide document attestation platform, MOJ sworn legal translation (`AED 29/page`), MOHESR degree equivalency guidance, residency/PRO coordination, **Emirattest OS** internal operations workspace, **WhatsApp Business Assistant** (with Menu 8 zero-storage RAM scan), **Native Android Play Store App (Kotlin / Jetpack Compose `v2.0.0`)**, and **AWS Enterprise Infrastructure** deployed live at **[https://emirattest.com](https://emirattest.com)**.

## Transparent 1 + 2 Minimum Pricing Architecture
Every calculator, country guide, mobile screen, and WhatsApp estimate across web and Android highlights **minimum charges only**:
1. **Fixed Exact Government Charges (`0% markup`)** — UAE MOFA `AED 150` (personal/degree/eDAS 2.0), India full Delhi unified chain (`Notary → SDM New Delhi → MEA → UAE Embassy New Delhi & UAE MOFA completed together in Delhi`) `AED 350`, UK unified `~AED 316`, UAE MOFA corporate POA / MoA `AED 2,000`.
2. **emirattest.com Platform Charge (`+5% UAE VAT` strictly on platform fee)** — `AED 39` Direct packet (up to 5 documents), `AED 19` Corporate B2B volume, `AED 0` per-packet platform fee on Emirattest Pass (`AED 99/yr`), and `AED 29/page` MOJ sworn Arabic ⇄ English translation (`AED 24/page` B2B). Zero partner processing fees.
3. **Pickup & Delivery** — Strictly optional on client request only (`OFF` by default; `AED 0` for digital UAE MOFA routes or Dubai desk drop-off).

## Repository Architecture

| Module | Stack & Highlights | Path |
|---|---|---|
| **Web Application & PWA** | React 18, Vite 5, Framer Motion, unified `Bricolage Grotesque` / `Hanken Grotesk` / `JetBrains Mono` typography & `12px` button system, 7-track Hero Minimum-Charge Calculator, **18 Countries** with real silk flag photos (`/countries`), 12 Document Playbooks, MOHESR vs MOE Equivalency, 6 Verification Tools (`/command-center`), Zero-Storage Safe Scan (`/mobile`), Direct Android APK Hub (`/download-android`), Emirattest OS (`/os`), English + Arabic RTL, full SEO/AEO/AIO/GEO (`sitemap.xml`, `llms.txt`, `llms-full.txt`) | `web/` |
| **Backend API & WhatsApp Engine** | Express 5, SQLite / PostgreSQL, 17-state evidence-based case lifecycle, SHA-256 chain-of-custody audit log, Tesseract OCR, Meta/Twilio bilingual WhatsApp bot (Menu 8 zero-storage AES-256-GCM RAM scan), scoped `/api/v1` + HMAC webhooks, **41 automated tests** | `server/` |
| **Native Android Play Store App (`v2.0.0`)** | Kotlin, Jetpack Compose, Material 3 (`com.emirattest.app`, Android 15 / API 35, `1.82 MB` signed APK, bundled `Bricolage Grotesque` + `Hanken Grotesk` + `JetBrains Mono` fonts, 18 real country flags, 7 calculator tracks, Zero-Storage Safe Scan, live tracking, bilingual EN/AR; upload keystore excluded from Git) | `android-native/` |
| **AWS Enterprise Infrastructure** | CloudFormation (`VPC`, `ALB`, `ECS Fargate`, `RDS PostgreSQL 16`, `S3 + CloudFront PriceClass_200`, `WAFv2`, `CodeBuild`) + Terraform blueprints | `infra/aws/` |
| **CI/CD & Automation** | `Emirattest CI` (41 API tests + Vite build + Playwright full-role E2E), `Emirattest Android Native APK` (JDK 21 Gradle unit tests + debug APK), and `Deploy Emirattest Enterprise to AWS` | `.github/workflows/` |

## Live Downloads & Endpoints
- **Production Website:** [https://emirattest.com](https://emirattest.com)
- **Direct Signed Android APK (`v2.0.0` · `1.82 MB`):** [https://emirattest.com/download-android](https://emirattest.com/download-android) (`SHA-256: C9188B4458A8DBB65747BB9C352FE56B16E6FF760456220D9E7FD264E75A09DA`)
- **Apple App Store (iStore):** Coming Soon (iOS Safari PWA *"Add to Home Screen"* live today)

## Local Development & Testing

```bash
npm install
npm run build        # compiles web/dist
npm test             # runs all 41 backend, security & compliance tests
npm run e2e          # runs Playwright multi-role browser E2E suite
npm start            # serves API + web at http://localhost:8787
```

- **Production mode** (`DEMO_MODE=0`): loads verified UAE catalogue, routes, and requirements registry only.
- **Evaluation mode** (`DEMO_MODE=1`): seeds sample customer, corporate HR, provider, agent, and staff personas.
- **Android Native Build (JDK 21):** `cd android-native && ./gradlew testDebugUnitTest assembleDebug`
- **Docker:** `cp .env.example .env && docker compose up --build`

## Legal & Compliance Framework
Structured under Dubai Mainland **DET Activity 8299003 (8299.85)** (Documents Clearing Services framework), aligned with **UAE PDPL (Federal Decree-Law No. 45 of 2021)**, **CBUAE Circular 15/2021**, **UAE Digital Commerce Law (Decree-Law No. 14 of 2023)**, and **UAE 5% VAT (Decree-Law No. 8 of 2017)**. Strictly private facilitator — zero government emblems or implied official affiliation.

## Documentation

[`ARCHITECTURE.md`](docs/ARCHITECTURE.md) · [`API.md`](docs/API.md) · [`ANDROID.md`](docs/ANDROID.md) · [`MOBILE-STORE-LAUNCH.md`](docs/MOBILE-STORE-LAUNCH.md) · [`AWS-ENTERPRISE-DEPLOYMENT.md`](docs/AWS-ENTERPRISE-DEPLOYMENT.md) · [`WHATSAPP.md`](docs/WHATSAPP.md) · [`DEPLOY.md`](docs/DEPLOY.md) · [`INTEGRATIONS.md`](docs/INTEGRATIONS.md) · [`EXPERIENCE-REVIEW.md`](docs/EXPERIENCE-REVIEW.md) · [`IMAGE-DIRECTION.md`](docs/IMAGE-DIRECTION.md) · [`UAE-LEGAL-MVP-LAUNCH-CHECKLIST.md`](docs/UAE-LEGAL-MVP-LAUNCH-CHECKLIST.md)
