# Emirattest Mobile App — Apple App Store (iOS) & Google Play Store (Android) Launch Guide

**Bundle / Application ID:** `com.emirattest.app`
**Supported Devices:** iPhone, iPad (iOS 15+), Android Phones & Tablets (Android 9 / API 28+), and Progressive Web App (PWA)
**Modes Included in One Unified App:**
1. **Client Mode (`/mobile`):** Zero-Storage AES-256-GCM RAM Safe Vault Scanner (0 bytes stored), Exact Steps + Emirattest Direct & Registered Agent Cost Comparison, Educational / DIY Only vs Proceed, Case Tracking, Bilingual Arabic/English, WhatsApp Menu 8 Bridge.
2. **Staff & Field Runner Mode (`/mobile` → Staff Toggle, authenticated via `/api/os/mobile-staff`):** Sealed Pickup/Drop Tasks, Live UAE Embassy / MOFA / Amer Counter Run Dispatch updates, GPS Shift Check-In, and WhatsApp Handoff Queue.

---

## 1. Prerequisites
- Node.js 22+
- **For Android (Google Play Store):** Android Studio (Hedgehog+) with Android SDK 34/35 & Java 17+.
- **For iOS (Apple App Store):** macOS with Xcode 15+, CocoaPods, and an active **Apple Developer Organization Account** (linked to your UAE company D-U-N-S number).
- Live HTTPS production API deployed at `https://emirattest.com` (`DEMO_MODE=0`).

---

## 2. Build Web Bundle & Sync Capacitor Native Projects

From the repository root:

```bash
# 1. Build production React web app
npm run build

# 2. Install Capacitor 6 native plugins inside /mobile
cd mobile
npm install

# 3. Add native Android & iOS projects (first time only)
npm run android:add
npm run ios:add

# 4. Sync latest web/dist assets + Capacitor plugins into both iOS and Android
npm run sync:all
```

---

## 3. Required Native Permissions & Privacy Manifests

### iOS (`mobile/ios/App/App/Info.plist`)
Add clear, App-Review-compliant usage strings:
- `NSCameraUsageDescription`: *"Emirattest uses your camera strictly to scan certificates for zero-storage attestation step checking or case uploads you initiate."*
- `NSPhotoLibraryUsageDescription`: *"Allow selecting certificate scans from your photo library for attestation assessment or order submission."*
- `NSLocationWhenInUseUsageDescription`: *"Used by Emirattest field runners for UAE Emirate shift check-in and sealed pickup routing (optional for clients)."*

Also include Apple's `PrivacyInfo.xcprivacy` declaring zero cross-app tracking (`NSPrivacyTracking = false`).

### Android (`mobile/android/app/src/main/AndroidManifest.xml`)
- `android.permission.CAMERA` (with `android:required="false"` so tablets without rear cameras remain eligible)
- `android.permission.POST_NOTIFICATIONS` (Android 13+ case milestone alerts)
- `android.permission.ACCESS_COARSE_LOCATION` / `ACCESS_FINE_LOCATION` (field runner shift check-in only)

---

## 4. Generating Store Binaries

### Google Play Store (Signed `.aab` Release Bundle)
1. Generate an upload keystore (`keytool -genkey -v -keystore emirattest-upload.jks -keyalg RSA -keysize 2048 -validity 10000 -alias emirattest`).
2. Configure `signingConfigs.release` in `mobile/android/app/build.gradle`.
3. Run:
   ```bash
   cd mobile
   npm run android:aab:release
   ```
4. Upload `mobile/android/app/build/outputs/bundle/release/app-release.aab` to **Google Play Console → Closed Testing → Production**.

### Apple App Store (TestFlight & App Review)
1. Open Xcode via `npm run ios:open`.
2. Select Team (your UAE company Apple Developer account), Bundle Identifier `com.emirattest.app`, enable **Associated Domains** (`applinks:emirattest.com`) and **Push Notifications** capability.
3. Choose **Product → Archive → Distribute App → App Store Connect**.

---

## 5. App Store & Google Play Review Notes (Prevent Rejection!)
- **Non-Government Disclaimer (Critical — Apple Guideline 5.2.1 / Google Government Apps Policy):**
  Explicitly state in both Store Listings and App Review Notes: *"Emirattest is an independent private UAE document-clearing facilitator (DET Activity 8299.85). It is NOT affiliated with UAE MOFA, ICP, GDRFA, or any government ministry. Official direct portals (mofa.gov.ae) are linked free of charge inside the app."*
- **Zero-Storage Safe Vault Privacy Labels:**
  Declare that Safe Scan documents are processed ephemerally in encrypted volatile RAM (0 bytes retained on server/disk) unless the user explicitly chooses to proceed and open a managed case.
- **Demo Reviewer Account:**
  Provide Apple & Google App Reviewers with a dedicated test Client account + test Staff Runner account in App Store Connect / Play Console review notes so reviewers can inspect both Client Mode and Staff Mode without friction.
