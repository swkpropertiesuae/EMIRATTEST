# Emirattest.com — UAE MVP to Official Legal Commercial Launch Checklist

> **Confidential Internal Founder Guide** (never served publicly).
> Prepared for commercial launch of **emirattest.com** in Dubai / United Arab Emirates. Final filings should be reviewed and countersigned by a UAE-licensed corporate & regulatory advocate.

---

## Stage 1 — Commercial MVP Soft-Launch (Controlled Real-Life Usage)

Before taking public paid volume at scale, verify every technical & operational guardrail already wired into this codebase:

1. **Production Environment Secrets (`.env`):**
   - Set `NODE_ENV=production`, `DEMO_MODE=0` (disables `/api/auth/demo-personas` and mock personas completely).
   - Set strong 64-byte random `SESSION_SECRET` & `JWT_SECRET`, HTTPS reverse proxy (`TRUST_PROXY=1`), and your live domain `APP_ORIGIN=https://emirattest.com`.
   - Connect live SMTP / Resend / SES email and live Meta WhatsApp Business Cloud API webhook (`/api/whatsapp/webhook` + `WHATSAPP_VERIFY_TOKEN` + `WHATSAPP_APP_SECRET`).
2. **Zero Public Leaks Verified:**
   - All investor decks, financial projections (`docs/research/`), and internal staff dashboards (`/os/*`, `/ops/*`) are strictly excluded from public static hosting and `robots.txt` / `sitemap.xml` / `llms.txt`.
3. **Real Entity Placeholders Ready to Populate in `LegalSuite.jsx`:**
   - Replace commercial operator header once issued: Registered Legal Name (e.g., *Emirattest Documents Clearing Services LLC*), DET Trade Licence Number, Registered Dubai Office Address, and FTA Tax Registration Number (TRN).

---

## Stage 2 — Official UAE Legal & Regulatory Requirements (Mandatory Before Full Commercial Scale)

| # | Requirement | UAE Competent Authority | Governing Law / Rule | Why It Is Mandatory for Emirattest.com |
|:-:|:--|:--|:--|:--|
| **1** | **UAE Mainland Trade Licence — Documents Clearing Services** | Dubai Department of Economy & Tourism (**DET**, Activity **`8299003`** / legacy **`8299.85`**) or Abu Dhabi ADDED | UAE Commercial Companies Law (Federal Decree-Law No. 32 of 2021) | Mandatory to legally collect, submit & clear documents at UAE MOFA, Embassies, Amer, Tasheel, and DLD across the UAE. (Freezone entities cannot legally operate onshore PRO runners directly without mainland clearing authorization/partners.) |
| **2** | **Establishment Card & MOHRE PRO / Field Runner Visas** | ICP / GDRFA Dubai & MOHRE | Federal Decree-Law No. 33 of 2021 (UAE Labour Law) | Every physical courier/PRO runner collecting original passports/degrees and entering MOFA/Embassy counters must hold a valid UAE employment visa under the licensed entity (or contracted licensed courier). |
| **3** | **UAE Corporate Bank Account** | CBUAE-licensed UAE Bank (e.g., Wio Business, Mashreq NeoBiz, Emirates NBD, FAB, ADCB) | CBUAE AML/KYB Regulations | Required to hold operating funds, receive PSP settlements, pay official MOFA/Embassy corporate accounts, and run payroll via WPS. |
| **4** | **CBUAE-Licensed Split-Payment / Escrow PSP** | **Telr, Network International, Checkout.com, Tap Payments, or Stripe UAE** (licensed under CBUAE RPSCS) | **CBUAE Circular No. 15/2021** (Retail Payment Services & Card Schemes) | Because Emirattest separates **Official Govt Pass-Through Fees (0% markup)**, **Registered Partner Payouts**, and **Emirattest Service Fees**, you must NOT illegally act as an unlicensed escrow custodian — route splits through a CBUAE-licensed PSP! |
| **5** | **FTA VAT Registration (5% VAT) & Corporate Tax Registration** | UAE Federal Tax Authority (**FTA** — EmaraTax) | Federal Decree-Law No. 8 of 2017 (VAT) & Federal Decree-Law No. 47 of 2022 (Corporate Tax) | **Corporate Tax Registration** is mandatory for all UAE juridical persons regardless of revenue (0% up to AED 375,000 taxable profit; 9% above). **VAT Registration** is voluntary at AED 187,500 and mandatory at AED 375,000 taxable turnover (5% VAT applies strictly to Emirattest service/coordination fees, NOT sovereign pass-through disbursements — verify disbursement criteria with your UAE tax agent). |
| **6** | **UAE PDPL Compliance & Data Protection Officer (DPO)** | UAE Data Office | **Federal Decree-Law No. 45 of 2021 (PDPL)** | Maintain a Record of Processing Activities (**RoPA**), Data Processing Agreements (**DPAs**) with cloud/AI/WhatsApp sub-processors, appoint a DPO (`privacy@emirattest.com`), keep opt-in cookie & consent toggles (already built), and preserve the Zero-Storage AES-256-GCM Safe Scan guarantee. |
| **7** | **Digital Commerce & Consumer Protection Alignment** | UAE Ministry of Economy & DET Consumer Protection | **Federal Decree-Law No. 14 of 2023** & **Federal Law No. 15 of 2020** (Cabinet Res 66/2023) | Requires zero hidden card surcharges, itemised pre-commitment quotes, transparent Arabic + English terms/refund timelines, formal complaints resolution channel, and display of trade licence & contact address in footer/legal pages. |
| **8** | **Zero Government Impersonation Compliance** | UAE MOFA / ICP / TDRA / Media Regulatory Office | Federal Decree-Law No. 34 of 2021 (Cybercrimes) & Federal Law No. 2 of 1971 (National Emblem) | Strictly prohibited to use UAE Coat of Arms/Falcon, government seals, or copy implying official government status. emirattest.com uses its original navy/cerulean/teal verified-document brand identity and explicit non-government disclaimers everywhere. |
| **9** | **Bilateral Vetted Partner & Legal Translation SLAs** | MoJ-Licensed Translation Offices, Amer/Tasheel Centres, Courier Partners | UAE Civil Transactions Law & AML Decree-Law No. 20 of 2018 | Execute signed bilateral Partner Agreements with every registered agent listed in Safe Scan quotes covering: 5-gate KYC/licence proof, non-solicitation, tamper-evident pouch liability, receipt submission, and PDPL confidentiality. |
| **10** | **Commercial Transit Cargo & Professional Indemnity Insurance** | CBUAE-regulated UAE Insurer | UAE Insurance Authority / CBUAE Rules | Protects against rare physical loss/damage of original degrees, passports, or commercial deeds in transit across the 7 Emirates and covers clerical errors & omissions (E&O). |
| **11** | **MOET Trademark Registration & `.ae` Domain Protection** | UAE Ministry of Economy & Tourism (**MOET**) & **TDRA (.aeDA)** | Federal Decree-Law No. 36 of 2021 (Trademarks) | Register **EMIRATTEST** wordmark + seal logo in Class 35 (Business/Document Administration), Class 42 (SaaS/Platform), and Class 45 (Personal/Legal Support), plus secure `emirattest.ae` alongside `emirattest.com`. |
| **12** | **TDRA / Meta WhatsApp Business & App Store Corporate Accounts** | Meta Business Manager, Apple Developer Program, Google Play Console | Meta Commerce Policy & Apple/Google Store Guidelines | Verify UAE Trade Licence in Meta Business Manager (unlocks live WhatsApp Cloud API + Green Tick path) and obtain a free **D-U-N-S Number** for corporate Apple Developer (`$99/yr`) & Google Play (`$25` one-time) publishing under your UAE company name. |

---

## Stage 3 — Pre-Launch Legal Sign-Off Checklist

- [ ] DET Trade Licence `8299003 (8299.85)` issued & Licence No. inserted in `web/src/pages/LegalSuite.jsx` and `web/src/pages/public.jsx`
- [ ] UAE Corporate Tax TRN registered on EmaraTax (and VAT TRN added once registered)
- [ ] CBUAE-licensed split-payment PSP connected (`PAYMENT_PROVIDER=stripe` or UAE PSP adapter) and mock gateway disabled (`DEMO_MODE=0` — already live in AWS ECS)
- [ ] UAE Advocate countersignature obtained on `/legal/terms`, `/legal/privacy`, `/legal/refund-policy`, `/legal/disclaimer`, `/legal/aml-kyc`
- [ ] Bilateral Partner & Courier Agreements + Transit Insurance certificate bound
- [ ] Meta WhatsApp Cloud API live webhook verified & tested end-to-end (including Menu 8 Zero-Storage Safe Scan)
- [ ] Native Kotlin Android Play Store bundle (`app-release.aab`, `v2.0.0`, `3.82 MB`) submitted to Google Play Console (direct signed APK `1.82 MB` already live at `https://emirattest.com/download-android`); iOS App Store (`iStore`) submission queued next via `docs/MOBILE-STORE-LAUNCH.md`
