# Google Play Console — Data Safety Declaration (`com.emirattest.app`)

Aligned with **UAE Federal Decree-Law No. 45 of 2021 (UAE PDPL)** and Google Play User Data Policy:

1. **Does your app collect or share any of the required user data types?** → **Yes** (only when a user voluntarily signs in, submits a callback, or books a case; browsing services, calculator, and Zero-Storage Safe Scan collect zero stored personal files).
2. **Is all of the user data collected by your app encrypted in transit?** → **Yes** (HTTPS TLS 1.2+ enforced via `network_security_config.xml` with `cleartextTrafficPermitted="false"`).
3. **Do you provide a way for users to request that their data be deleted?** → **Yes**
   - **Account & Data Deletion URL:** `https://emirattest.com/legal/privacy` (and in-app API `/api/account/delete`).
4. **Zero-Storage Safe Scan Disclosure:**
   - Document images/PDFs selected in **Safe Scan** are processed **ephemerally in volatile RAM only** (`AES-256-GCM`), overwritten with zero bytes (`ByteArray.fill(0)`) immediately after route/quote evaluation, and **never written to device storage, cloud storage, or database** (`0 bytes stored`).
5. **Data Types Collected (Optional / User-Initiated Only):**
   - **Personal Info — Name, Email Address, Phone Number:** Collected *only* if the user registers an account or submits a callback request. Used strictly for **App functionality** & **Account management**. **Not shared** with third-party ad brokers. **Not used** for advertising.
   - **Files & Docs:** Processed ephemerally in Safe Scan (not collected/stored); uploaded to encrypted KMS S3 vault only when an authenticated user explicitly opens a managed attestation case.
6. **Device Backups:** `android:allowBackup="false"` and `data_extraction_rules.xml` exclude local prefs/files from unencrypted cloud backups.
7. **Permissions Justification:**
   - `INTERNET` / `ACCESS_NETWORK_STATE`: Live HTTPS API calls to `https://emirattest.com`.
   - `CAMERA` (`android:required="false"`): Optional document capture for Zero-Storage Safe Scan.
