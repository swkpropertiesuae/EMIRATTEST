# Native Android Play Store App (`com.emirattest.app`)

emirattest.com ships a **100% Native Kotlin / Jetpack Compose Material 3 Android App** (`android-native/`, mirrored with `emirattest-android/`), delivering full content, typography, pricing, and design-token parity with **[https://emirattest.com](https://emirattest.com)**.

## Current Production Release (`v2.0.0`)
- **Application ID:** `com.emirattest.app`
- **Version:** `2.0.0` (`versionCode = 2`) · **Min SDK:** API 26 (Android 8.0) · **Target SDK:** API 35 (Android 15)
- **Signed Release APK:** `web/public/downloads/emirattest-v2.0.0.apk` (`1,911,755` bytes / `1.82 MB`)
- **Release APK SHA-256:** `C9188B4458A8DBB65747BB9C352FE56B16E6FF760456220D9E7FD264E75A09DA`
- **Play Store Bundle (`.aab`):** `app/build/outputs/bundle/release/app-release.aab` (`3.82 MB`)
- **Direct Public Download Page:** [https://emirattest.com/download-android](https://emirattest.com/download-android)
- **Apple App Store (iStore):** Coming Soon (iOS Safari Home Screen Web App supported today)

## Architecture & Brand Parity
- **Exact Web Typography Bundled Offline (`res/font/`):** `Bricolage Grotesque` (600/700/800), `Hanken Grotesk` (400–800), and `JetBrains Mono` (500/600).
- **Unified Components (`ui/components/EmirattestComponents.kt`):** `12dp` rounded buttons (`48dp` tap height), `16dp` cards, `#0B877D` Certified Teal / `#0481C4` Brand Cerulean / `#0F2544` Midnight Navy palette.
- **Day-1 4-Tab Interface:**
  1. **Home:** 18 real country flags quick bar, 7-track `1 + 2` Minimum Fee Checker (pickup strictly optional OFF by default), exact 4-step workflow, and 6 popular document services.
  2. **Safe Scan:** Zero-Storage `AES-256-GCM` volatile RAM document check across all 18 countries (`0 bytes` written to phone or server) with free Educational/DIY vs Proceed choice.
  3. **Countries:** All **18 Countries** across 6 regions with real flag photos, exact authority chains (including India `Notary → SDM Delhi → MEA → UAE Embassy & MOFA in Delhi`, `AED 350`), timelines, and rejection tips.
  4. **Track:** Live case tracking, SHA-256 custody seal verification, official UAE/embassy URL guard, bilingual EN/AR live desk chat, 4-hr Dubai desk callback, and authenticated Staff/PRO Runner GPS shift mode.

## Local Build & Automated CI
```bash
# Requires JDK 21 (Microsoft OpenJDK 21 / Temurin 21) + Android SDK 35
cd android-native
./gradlew testDebugUnitTest assembleDebug   # Debug APK + unit tests
./gradlew assembleRelease bundleRelease     # Signed Release APK + Play Store AAB (local keystore required)
```

GitHub Actions (`.github/workflows/android.yml`) automatically runs JDK 21 unit tests and builds `emirattest-v2.0.0-debug.apk` on every push to `android-native/**`.

> Upload signing keys (`emirattest-upload.jks`, `keystore.properties`) are strictly excluded via `.gitignore` and must never be committed to Git. See [`android-native/play-store/BUILD_AND_UPLOAD_GUIDE.md`](../android-native/play-store/BUILD_AND_UPLOAD_GUIDE.md) for Play Console publishing steps.
