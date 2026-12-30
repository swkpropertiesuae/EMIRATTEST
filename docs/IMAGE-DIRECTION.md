# emirattest.com — Visual & Photographic Direction

All editorial photography and country flags are locally bundled WebP assets inside `web/public/images/` (and mirrored as Android drawables in `android-native/app/src/main/res/drawable/`) for fast CloudFront edge caching and zero external CDN dependencies. These are illustrative corporate editorial scenes, not photographs of actual client documents or government offices.

## Brand Logos (`web/public/brand/`)
- `logo-light.webp` / `primary-full-color.png` — Official full-color **emirattest.com** horizontal wordmark + verified seal icon (Midnight Navy `#0F2544` + Brand Cerulean `#0481C4`).
- `logo-dark.webp` / `primary-on-dark.png` — Reversed white + cerulean lockup for dark navy footers, auth panels, and splash screens.
- `logo-mark.png` — Square verified document-seal mark used in app squircles, favicons, and mobile headers.

## Editorial Corporate Photography (`web/public/images/`)

| Asset | Scene | Placement |
| --- | --- | --- |
| `hero-dubai-attestation-desk.webp` | Modern Dubai corporate attestation consultation desk in warm daylight | Homepage visual strip & India/Pakistan/Lebanon corridors |
| `mohesr-graduate-dubai.webp` | Graduates & academic credential review in Dubai | Homepage visual strip & MOHESR / Australia / Philippines / Singapore corridors |
| `moj-legal-translator-desk.webp` | Sworn Arabic ⇄ English legal translation desk | Homepage visual strip & France / Russia / Egypt corridors |
| `global-apostille-network.webp` | International legalisation & Hague Apostille desk | Homepage visual strip & UK / Canada / Germany / Italy / UAE MOFA corridors |
| `corridor-embassy-stamps.webp` | Diplomatic embossing seal and archival folio on travertine | Minimum Charge Calculator banner & US / Spain / Denmark / South Africa corridors |
| `auth-dubai-arch-panel.webp` | Contemporary Dubai travertine arches and glass towers | Sign-in / Create-account architectural split panel |
| `business-hq-lounge.webp` | Dubai corporate concierge lounge | Corporate HR & Business Workspace hero |
| `handover-sealed-pouch.webp` | Tamper-evident sealed document pouch handover | Case tracking & courier handover banners |
| `mobile-safe-scan.webp` | Smartphone private certificate scan on travertine desk | `/mobile` Zero-Storage Safe Scan hub |
| `trust-vault.webp` | Archival security folio on travertine stone | `/trust` UAE compliance & PDPL governance banner |
| `legal-translation.webp` | Corporate document review workspace | `/services` directory banner |
| `diplomatic-corridor.webp` | UAE architectural colonnade at golden hour | `/requirements` route registry banner |

## Real Country Flag Assets (`web/public/images/flags/*.webp`)
23 locally bundled silk-lit real photographic country flags (`in, gb, us, ph, pk, ca, au, de, fr, es, it, dk, sg, ru, eg, lb, za, ae, sa, om, bh, qa, kw`), also bundled inside the Native Android APK (`res/drawable/flag_*.webp`) so all 18 corridors render identically online and offline.
