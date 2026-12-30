# WhatsApp Business Assistant (Bilingual EN / AR + Menu 8 Safe Scan)

The conversation engine (`server/src/domain/whatsapp.js`) is channel-independent. Without external WhatsApp credentials, it runs identically in the interactive browser simulator at **`/whatsapp-demo`** (`POST /api/whatsapp/simulate`).

## Core Features (Including Menu 8 Zero-Storage Safe Scan)
- **Bilingual English & Arabic Auto-Detection:** Switches cleanly between English and Arabic on request or Arabic input.
- **Menu `8` — Zero-Storage Private Document Check:** Users send `8` or `safe scan` (with an optional photo/PDF and requirement). The engine encrypts the upload in volatile `AES-256-GCM` RAM, wipes it to `0 bytes` immediately, returns exact home-country + UAE MOFA steps and itemised **`1. Fixed exact govt (0% markup) + 2. emirattest.com platform fee (AED 39 Direct)`** vs registered agent costs (optional pickup only if requested), and lets the user reply **`EDU`** (free educational checklist, AED 0) or **`PROCEED`**.
- **Case Tracking & Quote Approval:** Recognised numbers can inspect case status (`3`), review requirements (`1`), estimate `1 + 2` minimum fees (`2`), and approve reviewed quotations (`APPROVE EMT-26-000123`) for a secure payment link.

## Option A — Meta WhatsApp Cloud API (Production Recommended)
1. In **Meta Developers** → Business App → add **WhatsApp** (verify your Dubai DET `8299003 / 8299.85` trade licence in Meta Business Manager for production limits).
2. Set `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_VERIFY_TOKEN`, and `WHATSAPP_APP_SECRET` (enforces `X-Hub-Signature-256`) in AWS Secrets Manager / `.env`.
3. Configure Meta Callback URL to `https://emirattest.com/api/whatsapp/webhook` and subscribe to **`messages`**.

## Option B — Twilio WhatsApp Sandbox / Production
1. Set Twilio incoming webhook URL to `https://emirattest.com/api/whatsapp/twilio` (`HTTP POST`).
2. For proactive replies and milestone alerts set `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, and `TWILIO_WHATSAPP_FROM`.

## Tested Security & Privacy Guarantees (`npm test`)
* Explicitly states in menu and replies that **emirattest.com never asks for passwords or UAE Pass OTP codes**.
* Case details are strictly scoped to the phone number linked to the customer account; unknown numbers receive a privacy refusal and human handoff option.
* Duplicate webhook message IDs are deduplicated idempotently.
* Human handoff silences automation, notifies support ops, and streams staff replies back over the same WhatsApp transport.
