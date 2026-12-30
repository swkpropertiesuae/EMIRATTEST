# emirattest.com — Experience & Release Review (December 2026)

## Scope & Live Production Status
Comprehensive UX, responsive engineering, performance, and cross-platform consistency audit across the live web application (**[https://emirattest.com](https://emirattest.com)**), **Native Kotlin Android App (`v2.0.0`)**, **WhatsApp Business Assistant**, and **Express 5 API**.

## Key Architecture & Experience Decisions

| Area | Implemented Standard |
|---|---|
| **Brand & Typography** | Unified `Bricolage Grotesque` (display), `Hanken Grotesk` (body/UI/buttons), `JetBrains Mono` (SHA-256 seals & numerals), and lazy-loaded `Noto Sans Arabic` (RTL) across both Web and bundled Android `.ttf` fonts. |
| **Unified Button & Surface System** | Exact 1:1 `12px`/`12dp` corner radii, `44–48px`/`48dp` tap targets, `#0B877D` Certified Teal / `#0481C4` Brand Cerulean / `#0F2544` Midnight Navy palette, and uniform `16px`/`16dp` bordered cards. |
| **Transparent 1 + 2 Minimum Pricing** | Hero calculator, `/calculator`, `/countries`, `/mobile`, and Android app highlight strictly `1. Fixed Exact Government Charges (0% markup)` + `2. emirattest.com Platform Charge (AED 39 Direct / AED 19 B2B / AED 29/pg MOJ)`. `3. Pickup & delivery` is strictly optional (`OFF` by default). Zero partner processing fees. |
| **18 Countries & 12 Document Playbooks** | Identical 18-country corridor registry with locally bundled silk-lit real flag photos (`web/public/images/flags/*.webp` & Android `res/drawable/flag_*.webp`), including exact India Delhi unified chain (`Notary → SDM Delhi → MEA → UAE Embassy & MOFA in Delhi`, `AED 350`), 12 document playbooks, UAE Paperless Digital MOFA rule, and MOHESR vs MOE equivalency guidance. |
| **Verification Tools Suite (`/command-center`)** | Six live compliance tools (Pre-Submission Audit, Fee Audit, Digital & Apostille Routing, Critical-Path Timeline Planner, Licensed Partners with guaranteed `emirattest.com Direct Desk`, and SHA-256 Custody Seal & Official Domain Verifier) with instant non-blocking tab switching, debounced `AbortController` requests, and zero stuck dropdowns. |
| **Zero-Storage Private Safe Scan (`/mobile` + Android + WhatsApp Menu 8)** | Encrypts scanned certificates in volatile `AES-256-GCM` RAM, wipes to `0 bytes` before response completion, compares emirattest.com Direct vs registered agent quotes, and offers Educational/DIY (`AED 0`) vs Proceed freely. |
| **Mobile App Distribution** | Direct signed Native Kotlin Android APK (`v2.0.0`, `1.82 MB`, Target API 35) via Play Store badge & `/download-android` with public SHA-256 checksum; Apple App Store (`iStore`) cleanly labelled `Coming Soon` with Safari Home Screen PWA guidance. |

## Quality & Verification Gates Passed
- **Automated Backend & Security Suite:** `41 / 41` tests passing (`npm test`).
- **Playwright Multi-Role E2E Suite:** Public, Arabic RTL, Verification Tools dropdown/tab verification, Customer, Organisation HR, Provider, Field Agent, Operations, Finance, Admin, and WhatsApp flows verified (`npm run e2e`).
- **True `375×812` Mobile Viewport Audit:** `0px` horizontal overflow (`docScrollW = 375`, `bodyScrollW = 375`) across all 6 core public routes.
- **Live AWS CloudFront Performance:** Sub-second load (`883ms` full load, `FCP 800ms`), 1-year immutable asset caching, `/api/*` compression enabled, and `emirattest-shell-v21` service worker active.
- **Native Android Release Build:** JDK 21 Gradle signed release APK (`1.82 MB`) and Play Store AAB (`3.82 MB`) verified with `100%` source parity in `android-native/`.
