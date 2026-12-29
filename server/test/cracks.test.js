import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { api, closeAll, db, pdf } from './helpers.js';

after(closeAll);

test('global competitor benchmark & all 6 loophole-cracking engines work end-to-end', async () => {
  // 1. Global competitor matrix
  const comp = await api(null, 'GET', '/api/public/competitors');
  assert.equal(comp.status, 200);
  assert.ok(comp.data.competitors.length >= 7);
  assert.ok(comp.data.matrix.length >= 10);
  assert.ok(comp.data.loopholes_cracked.length >= 6);
  assert.ok(!/gulf\s*attest/i.test(JSON.stringify(comp.data)), 'zero legacy brand mentions');

  // 2. Pre-flight name transliteration, lamination & PCC expiry engine (persisted to SQLite)
  const pf = await api(null, 'POST', '/api/public/preflight-audit', {
    passportName: 'Mohammed Rashid Al Mansoori',
    documentName: 'Muhammad Rashid',
    docType: 'pcc',
    isLaminated: true,
    docAgeDays: 82,
    passportMonthsLeft: 4,
  });
  assert.equal(pf.status, 201);
  assert.equal(pf.data.audit.verdict, 'CRITICAL_REJECTION_RISK');
  assert.ok(pf.data.audit.blockers.some((b) => b.code === 'LAMINATED_ORIGINAL'));
  assert.ok(pf.data.audit.blockers.some((b) => b.code === 'PCC_EXPIRY_CLIFF'));
  assert.ok(pf.data.audit.blockers.some((b) => b.code === 'PASSPORT_UNDER_6M'));
  assert.ok(db.get('SELECT id FROM preflight_audits WHERE audit_ref = ?', pf.data.audit.audit_ref));

  // Transliteration phonetic match detection
  const tr = await api(null, 'POST', '/api/public/preflight-audit', {
    passportName: 'Mohammed Ali',
    documentName: 'Muhammad Ali',
    docType: 'marriage',
    isLaminated: false,
    passportMonthsLeft: 18,
  });
  assert.equal(tr.data.audit.name_analysis.status, 'transliteration_variant');
  assert.equal(tr.data.audit.verdict, 'FIX_BEFORE_COURIER');

  // 3. Competitor Quote X-Ray (padding & underquote bait-and-switch detection)
  const xrPad = await api(null, 'POST', '/api/public/quote-xray', {
    corridorId: 'india-uae',
    docType: 'educational',
    docCount: 1,
    emirate: 'Dubai',
    competitorQuoteAed: 1200,
    competitorName: 'Legacy Agency',
  });
  assert.equal(xrPad.status, 200);
  assert.ok(xrPad.data.xray.breakdown.savings_with_emirattest_aed > 400);
  assert.match(xrPad.data.xray.transparency_grade, /^F/);

  const xrBait = await api(null, 'POST', '/api/public/quote-xray', {
    corridorId: 'india-uae',
    docType: 'commercial',
    docCount: 1,
    emirate: 'Dubai',
    competitorQuoteAed: 500,
  });
  assert.match(xrBait.data.xray.transparency_grade, /Bait-and-Switch/);

  // 4. Digital / HCCH e-APP / UAE MOFA QR / DataFlow Bridge
  const digUae = await api(null, 'POST', '/api/public/digital-bridge', {
    originCountry: 'United Arab Emirates',
    destinationCountry: 'United Arab Emirates',
    docClass: 'degree',
    hasQrCode: true,
  });
  assert.equal(digUae.data.bridge.courier_required, false);
  assert.equal(digUae.data.bridge.mode, '100_PERCENT_DIGITAL_UAE_MOFA');

  const digKsa = await api(null, 'POST', '/api/public/digital-bridge', {
    originCountry: 'United Kingdom',
    destinationCountry: 'Saudi Arabia',
    docClass: 'degree',
    hasQrCode: true,
  });
  assert.equal(digKsa.data.bridge.mode, 'HAGUE_E_APOSTILLE_GCC');

  const digTrap = await api(null, 'POST', '/api/public/digital-bridge', {
    originCountry: 'United Kingdom',
    destinationCountry: 'United Arab Emirates',
    docClass: 'healthcare_license',
    hasQrCode: true,
  });
  assert.match(digTrap.data.bridge.e_apostille_trap_alert, /NOT a Hague Apostille member/);
  assert.match(digTrap.data.bridge.dataflow_and_recognition_note, /DataFlow/i);

  // 5. Critical-Path Multi-Document Sequencer + Authenticated SQLite Expiry Radar
  const target = new Date(Date.now() + 95 * 86400000).toISOString().slice(0, 10);
  const cp = await api(null, 'POST', '/api/public/critical-path', {
    targetDate: target,
    documents: ['degree', 'pcc', 'golden_visa_noc'],
  });
  assert.equal(cp.status, 200);
  assert.equal(cp.data.plan.schedule.length, 3);
  assert.ok(cp.data.plan.cliff_alerts.length >= 1, 'PCC 90-day expiry cliff alert triggered');

  const radar1 = await api('sara@emirattest.example', 'GET', '/api/account/expiry-radar');
  assert.equal(radar1.status, 200);
  assert.ok(radar1.data.items.length >= 3);
  const createdWatch = await api('sara@emirattest.example', 'POST', '/api/account/expiry-radar', {
    profile_name: 'Sara Al Mansoori',
    doc_type: 'medical',
    doc_label: 'UAE Occupational Medical Report',
    expiry_date: target,
    validity_days: 60,
  });
  assert.equal(createdWatch.status, 201);

  // 6. Live SQLite 5-Gate Provider Marketplace Comparator
  const prov = await api(null, 'POST', '/api/public/compare-providers', {
    serviceSlug: 'educational-attestation',
    emirate: 'Dubai',
    docCount: 1,
  });
  assert.equal(prov.status, 200);
  assert.ok(prov.data.comparison.organic_ranked.length >= 2);
  assert.ok(prov.data.comparison.organic_ranked.every((p) => !p.sponsored));

  // 7. SHA-256 Cryptographic Completion Seal (zero PII) & Anti-Phishing Verifier
  const listSeals = await api(null, 'GET', '/api/public/verify-seals');
  assert.ok(listSeals.data.sample_seals.length >= 1);
  const sealCode = listSeals.data.sample_seals[0].code;
  const seal = await api(null, 'GET', `/api/public/verify-seal/${sealCode}`);
  assert.equal(seal.status, 200);
  assert.equal(seal.data.seal.verified, true);
  assert.equal(seal.data.seal.commission_on_govt_fees_pct, 0);
  assert.equal(seal.data.seal.custody_hash_sha256.length, 64);

  const phish = await api(null, 'POST', '/api/public/verify-link', { url: 'https://vfs-fast-attest-gov.example/pay' });
  assert.equal(phish.data.result.verdict, 'HIGH_PHISHING_RISK');
  const safe = await api(null, 'POST', '/api/public/verify-link', { url: 'https://www.mofa.gov.ae/en/services/attestation' });
  assert.equal(safe.data.result.verdict, 'VERIFIED_OFFICIAL');
});

test('Zero-Storage Encrypted Safe Vault Scanner (API + WhatsApp Menu 8): 0 bytes stored, full itemized Emirattest & registered agent costs, EDU vs PROCEED', async () => {
  const docsBefore = db.get('SELECT COUNT(*) AS n FROM documents').n;

  // 1. Direct Mobile/Web Ephemeral Safe Scan API with real PDF binary payload
  const scanRes = await api(null, 'POST', '/api/public/ephemeral-scan', {
    fileBase64: pdf('private-degree-never-store').toString('base64'),
    filename: 'my-degree.pdf',
    mime: 'application/pdf',
    originCountry: 'India',
    destinationCountry: 'United Arab Emirates',
    docType: 'educational',
    emirate: 'Dubai',
    requirementText: 'India degree attestation for Dubai job',
    mode: 'educational_only',
  });
  assert.equal(scanRes.status, 200);
  const s = scanRes.data.scan;
  assert.equal(s.vault_receipt.certificate_stored, false);
  assert.equal(s.vault_receipt.disk_writes, 0);
  assert.equal(s.vault_receipt.database_blob_saved, false);
  assert.ok(s.vault_receipt.bytes_zeroed > 100);
  assert.equal(s.vault_receipt.wipe_proof_sha256.length, 64);
  assert.ok(s.exact_steps.length >= 3);
  // Both Emirattest Direct (Us) AND registered agents present with Authority + Service/Agent + Platform + Courier
  assert.ok(s.quotes.emirattest_direct.official_authority_charges_aed > 0);
  assert.ok(s.quotes.emirattest_direct.service_charge_aed > 0);
  assert.equal(s.quotes.emirattest_direct.platform_charge_aed, 0);
  assert.ok(s.quotes.emirattest_direct.courier_two_way_aed > 0);
  assert.ok(s.quotes.registered_agents.length >= 1);
  assert.ok(s.quotes.registered_agents[0].platform_charge_aed > 0);
  assert.equal(db.get('SELECT COUNT(*) AS n FROM documents').n, docsBefore, 'ZERO rows added to documents table');

  // 2. WhatsApp Bot Menu 8 — Safe Scan with attached PDF + Educational-only choice (0 bytes stored!)
  const phone = '+971509876543';
  const menu = await api(null, 'POST', '/api/whatsapp/simulate', { phone, text: 'menu' });
  assert.match(menu.data.replies[0], /8️⃣.*Safe Scan/i);

  const ask = await api(null, 'POST', '/api/whatsapp/simulate', { phone, text: '8' });
  assert.match(ask.data.replies[0], /Zero-Storage|0 bytes stored/i);

  const scanned = await api(null, 'POST', '/api/whatsapp/simulate', {
    phone,
    text: 'India degree for Dubai job',
    media: { filename: 'wa-private-degree.pdf', mime: 'application/pdf', base64: pdf('wa-secret').toString('base64') },
  });
  assert.match(scanned.data.replies[0], /Zero-Storage Wipe Verified/i);
  assert.match(scanned.data.replies[0], /Emirattest Direct Desk/i);
  assert.match(scanned.data.replies[0], /Platform/i);
  assert.match(scanned.data.replies[0], /Courier/i);
  assert.match(scanned.data.replies[0], /EDU/);
  assert.match(scanned.data.replies[0], /PROCEED/);
  assert.equal(db.get('SELECT COUNT(*) AS n FROM documents').n, docsBefore, 'WhatsApp Safe Scan stores ZERO document rows');

  const edu = await api(null, 'POST', '/api/whatsapp/simulate', { phone, text: 'EDU' });
  assert.match(edu.data.replies[0], /Educational \/ DIY Mode confirmed/i);
});
