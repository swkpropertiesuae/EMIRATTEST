# Google Play Console Release & Upload Guide (`com.emirattest.app`)

## Current Verified Release Artifacts (`v2.0.0` · `versionCode = 2` · API 35)
1. **Google Play App Bundle (Required for Play Store):**
   `app/build/outputs/bundle/release/app-release.aab` (`4,003,126` bytes / `3.82 MB`)
2. **Direct-Install Signed APK (Live on `https://emirattest.com/download-android`):**
   `app/build/outputs/apk/release/app-release.apk` (`1,911,755` bytes / `1.82 MB`)  
   **SHA-256:** `C9188B4458A8DBB65747BB9C352FE56B16E6FF760456220D9E7FD264E75A09DA`
3. **Bundled Assets & Brand Parity:**
   - Official web typography bundled in `res/font/` (`Bricolage Grotesque`, `Hanken Grotesk`, `JetBrains Mono`)
   - 18 real country flag drawables (`res/drawable/flag_*.webp`) + unified `12dp` corporate button components (`EmirattestComponents.kt`)
4. **Play Store Graphic Assets (`play-store/`):**
   - High-Res App Icon (`512×512` PNG): `play-store/ic_launcher_512.png`
   - Feature Graphic (`1024×500` PNG): `play-store/feature_graphic_1024x500.png`
   - English & Arabic Store Copy: `play-store/STORE_LISTING_EN.md`, `play-store/STORE_LISTING_AR.md`
   - Data Safety Form Answers: `play-store/DATA_SAFETY_FORM.md`

## Release Signing & Keystore Backup
- The local upload keystore (`emirattest-upload.jks`) and `keystore.properties` are strictly excluded via `.gitignore`.
- **Back up `emirattest-upload.jks` and `keystore.properties` securely offline** — Google Play App Signing uses this upload key for every future release update.

## Rebuild Commands (Windows PowerShell · JDK 21 Required)
```powershell
$env:JAVA_HOME = 'C:\Program Files\Microsoft\jdk-21.0.13.102-hotspot'
$env:PATH = "$env:JAVA_HOME\bin;$env:PATH"
cd C:\Users\shamh\.gemini\antigravity\scratch\emirattest-android
.\gradlew.bat testDebugUnitTest assembleRelease bundleRelease --no-daemon
```

## Google Play Console Checklist
1. Create app **`emirattest: UAE MOFA & Docs`** (`com.emirattest.app`) in Google Play Console.
2. Upload `play-store/ic_launcher_512.png`, `play-store/feature_graphic_1024x500.png`, and English/Arabic listing copy.
3. Paste Privacy Policy URL: `https://emirattest.com/legal/privacy`.
4. Fill out Data Safety using `play-store/DATA_SAFETY_FORM.md` and complete IARC Content Rating.
5. Under **Production** (or **Closed Testing** first for new personal Play Console accounts), upload `app/build/outputs/bundle/release/app-release.aab` (targets **Android 15 / API 35**).
6. Optional Android App Links: Add the SHA-256 fingerprint of your Google Play App Signing certificate to `https://emirattest.com/.well-known/assetlinks.json`.
