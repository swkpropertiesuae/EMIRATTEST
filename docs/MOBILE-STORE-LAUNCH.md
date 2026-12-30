# emirattest.com — Mobile App & Store Launch Guide (Android Play Store + iOS iStore)

**Application / Bundle ID:** `com.emirattest.app`  
**Current Native Android Release:** `v2.0.0` (`versionCode = 2`, Kotlin / Jetpack Compose / Material 3, Android 8.0–15 / API 26–35, `1.82 MB` signed APK)  
**Apple App Store (iStore):** Coming Soon (iOS Safari PWA *"Add to Home Screen"* live today at `https://emirattest.com/mobile`)

---

## 1. Unified Client & Staff Capabilities
1. **Client Mode (Default Day-1 4-Tab Flow):**
   - **Home:** Real country flag picker (18 countries), 7-track `1 + 2` Minimum Fee Checker (`0%` govt markup, pickup strictly optional OFF by default), exact 4-step workflow, and 6 popular document shortcuts.
   - **Safe Scan:** Zero-Storage `AES-256-GCM` volatile RAM document scan (`0 bytes` stored on phone or server) across all 18 countries with Educational/DIY (`AED 0`) vs Proceed choice.
   - **Countries:** Complete 18-country directory across 6 regions with real flag photos, exact authority chains, timelines, and rejection tips.
   - **Track:** Live case tracking, SHA-256 custody seal checker, official UAE/embassy URL phishing verifier, bilingual EN/AR live chat, and 4-business-hour Dubai desk callback.
2. **Staff & Field Runner Mode (Authenticated in Profile):**
   - GPS Emirate shift check-in (`/api/os/attendance/checkin`) and live embassy/MOFA counter run status for authorized staff/PRO accounts.

---

## 2. Building Native Android Binaries (`android-native/`)

Prerequisites: **JDK 21** (Microsoft OpenJDK 21 or Temurin 21) and **Android SDK 35**.

```bash
cd android-native

# Run Kotlin unit tests & assemble debug APK
./gradlew testDebugUnitTest assembleDebug

# Build signed Play Store App Bundle (.aab) + direct-install Release APK (.apk)
# (Requires local ignored keystore.properties + emirattest-upload.jks)
./gradlew assembleRelease bundleRelease
```

Artifacts produced:
- **Play Store Bundle:** `app/build/outputs/bundle/release/app-release.aab` (`3.82 MB`)
- **Direct Signed APK:** `app/build/outputs/apk/release/app-release.apk` (`1.82 MB`, synced to `web/public/downloads/emirattest-v2.0.0.apk` and hosted live at `https://emirattest.com/downloads/emirattest-v2.0.0.apk`)

---

## 3. Google Play Console Submission Checklist
1. Open **Google Play Console** → create app `emirattest: UAE MOFA & Docs` (`com.emirattest.app`).
2. Upload store graphics from `android-native/play-store/`:
   - App Icon (`512×512`): `ic_launcher_512.png`
   - Feature Graphic (`1024×500`): `feature_graphic_1024x500.png`
   - English & Arabic copy: `STORE_LISTING_EN.md` & `STORE_LISTING_AR.md`
3. Complete **Data Safety** using `android-native/play-store/DATA_SAFETY_FORM.md` and set Privacy Policy URL to `https://emirattest.com/legal/privacy`.
4. Upload `app-release.aab` under **Closed Testing** / **Production**.
5. Optional Android App Links: publish your Play App Signing SHA-256 fingerprint at `https://emirattest.com/.well-known/assetlinks.json`.

---

## 4. Apple App Store (`iStore`) Launch Path (Coming Soon)
- While the native SwiftUI iOS release is being finalized for Apple App Store Connect (requires an active Apple Developer Organization account linked to your UAE company D-U-N-S number), iPhone and iPad users can install **emirattest.com** directly from Safari via **Share → Add to Home Screen** (`web/public/manifest.webmanifest` + `sw.js`) with full Zero-Storage Safe Scan and real-flag support.
- The iStore badge across `https://emirattest.com` clearly displays **`Coming Soon`** with an email/WhatsApp launch alert form connected to `/api/public/callback`.

---

## 5. App Review Compliance Notes (Google Play & Apple App Review)
- **Non-Government Independent Facilitator Notice (Critical):** Clearly state in store listings and review notes that **emirattest.com** is an independent private facilitator structured under the Dubai DET Activity `8299003 (8299.85)` Documents Clearing Services framework — NOT affiliated with UAE MOFA, ICP, GDRFA, or any government ministry. Official direct portals remain linked free of charge.
- **Zero-Storage Privacy Disclosure:** Declare that Safe Scan files stay in encrypted volatile RAM only (`ByteArray.fill(0)`, `0 bytes` retained on device or server).
- **No Sensitive Credential Prompts:** emirattest.com never asks for passwords or UAE Pass OTP codes in chat, email, or phone.
