# Google Play Console Release & Upload Guide (`com.emirattest.app`)

## Ready-to-Upload Artifacts Produced by Gradle
1. **Google Play App Bundle (Required for Play Store):**
   `app/build/outputs/bundle/release/app-release.aab`
2. **Direct-Install Signed APK (For Android phone QA/sideloading):**
   `app/build/outputs/apk/release/app-release.apk`
3. **Play Store Graphic Assets (Already Generated):**
   - High-Res App Icon (`512×512` PNG): `play-store/ic_launcher_512.png`
   - Feature Graphic (`1024×500` PNG): `play-store/feature_graphic_1024x500.png`
   - English & Arabic Store Copy: `play-store/STORE_LISTING_EN.md`, `play-store/STORE_LISTING_AR.md`
   - Data Safety Form Answers: `play-store/DATA_SAFETY_FORM.md`

## Release Signing & Keystore Backup
- The local upload keystore (`emirattest-upload.jks`) and `keystore.properties` are excluded from `.gitignore`.
- **Back up `emirattest-upload.jks` and `keystore.properties` securely offline** — Google Play App Signing uses this upload key for every future release update.

## Rebuild Commands (Windows PowerShell)
```powershell
cd C:\Users\shamh\.gemini\antigravity\scratch\emirattest-android
.\gradlew.bat testDebugUnitTest assembleRelease bundleRelease
```

## Google Play Console Checklist
1. Create app **`Emirattest: UAE Attestation`** (`com.emirattest.app`) in Google Play Console.
2. Upload `play-store/ic_launcher_512.png`, `play-store/feature_graphic_1024x500.png`, and English/Arabic listing copy.
3. Paste Privacy Policy URL: `https://emirattest.com/legal/privacy`.
4. Fill out Data Safety using `play-store/DATA_SAFETY_FORM.md` and complete IARC Content Rating.
5. Under **Production** (or **Closed Testing** first for new personal Play Console accounts), upload `app/build/outputs/bundle/release/app-release.aab` (targets **Android 15 / API 35**).
6. Optional Android App Links: Add the SHA-256 fingerprint of your Google Play App Signing certificate to `https://emirattest.com/.well-known/assetlinks.json`.
