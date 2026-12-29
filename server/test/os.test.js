import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { api, closeAll } from './helpers.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

test.after(() => closeAll());

test('EMIRATTEST OS API enforces strict role isolation (401 guest, 403 customer)', async () => {
  assert.equal((await api(null, 'GET', '/api/os/overview')).status, 401);
  assert.equal((await api(null, 'GET', '/api/os/mobile-staff')).status, 401);

  assert.equal((await api('sara@emirattest.example', 'GET', '/api/os/overview')).status, 403);
  assert.equal((await api('sara@emirattest.example', 'GET', '/api/os/treasury')).status, 403);
  assert.equal((await api('sara@emirattest.example', 'GET', '/api/os/mobile-staff')).status, 403);
});

test('EMIRATTEST OS admin executes full Executive, Pipeline, Counter Runs, Vault, Fleet, Treasury, CRM, Compliance & Attendance flows', async () => {
  const admin = 'admin@emirattest.example';

  // 1. Overview
  const ov = await api(admin, 'GET', '/api/os/overview');
  assert.equal(ov.status, 200);
  assert.equal(ov.data.os_name, 'EMIRATTEST OS');
  assert.equal(ov.data.audit_chain_ok, true);
  assert.ok(ov.data.kpis.total_cases > 0);
  assert.ok(ov.data.bottleneck_counters.length >= 4);

  // 2. Pipeline Kanban
  const pipe = await api(admin, 'GET', '/api/os/pipeline');
  assert.equal(pipe.status, 200);
  assert.equal(pipe.data.lanes.length, 5);

  // 3. Counter Runs: list, create, update
  const cnt0 = await api(admin, 'GET', '/api/os/counters');
  assert.equal(cnt0.status, 200);
  assert.ok(cnt0.data.runs.length >= 4);

  const created = await api(admin, 'POST', '/api/os/counters', {
    authority_counter: 'UAE MOFA Al Twar Centre (Dubai)',
    emirate: 'Dubai',
    runner_name: 'Tariq Al Mansoori',
    doc_count: 6,
    official_float_aed: 900,
    notes: 'Automated OS test batch',
  });
  assert.equal(created.status, 201);
  assert.match(created.data.run.run_code, /^RUN-UAE-/);

  const updated = await api(admin, 'PATCH', `/api/os/counters/${created.data.run.id}`, {
    status: 'dispatched',
    receipt_ref: 'MOFA-2026-TEST-88',
  });
  assert.equal(updated.status, 200);
  assert.equal(updated.data.run.status, 'dispatched');

  // 4. Vault, Fleet, Treasury, CRM, Compliance, Team
  assert.equal((await api(admin, 'GET', '/api/os/vault')).status, 200);
  const flt = await api(admin, 'GET', '/api/os/fleet');
  assert.equal(flt.status, 200);
  assert.equal(flt.data.emirateGrid.length, 7);

  const trs = await api(admin, 'GET', '/api/os/treasury');
  assert.equal(trs.status, 200);
  assert.ok(trs.data.live);

  assert.equal((await api(admin, 'GET', '/api/os/crm')).status, 200);
  const cmp = await api(admin, 'GET', '/api/os/compliance');
  assert.equal(cmp.status, 200);
  assert.ok(cmp.data.partners.length >= 2);

  // 5. Attendance Check-In & Mobile Staff Cockpit
  const chk = await api(admin, 'POST', '/api/os/attendance/checkin', {
    emirate: 'Abu Dhabi',
    mode: 'embassy_counter',
    note: 'At Abu Dhabi MOFA HQ',
  });
  assert.equal(chk.status, 201);
  assert.equal(chk.data.record.emirate, 'Abu Dhabi');

  const mobAdmin = await api(admin, 'GET', '/api/os/mobile-staff');
  assert.equal(mobAdmin.status, 200);
  assert.ok(Array.isArray(mobAdmin.data.counter_runs));

  // 6. Field Runner Mobile Staff Access
  const mobAgent = await api('agent@emirattest.example', 'GET', '/api/os/mobile-staff');
  assert.equal(mobAgent.status, 200);
  assert.equal(mobAgent.data.staff.role, 'agent');
});

test('Public API and SEO/AEO/AIO/GEO static artifacts contain ZERO investor/financial/demo/gulfattest leaks', async () => {
  const intel = await api(null, 'GET', '/api/public/intelligence');
  assert.equal(intel.status, 200);
  assert.equal(intel.data.audited_financial_highlights, undefined, 'No investor financials on public API');
  const intelStr = JSON.stringify(intel.data).toLowerCase();
  assert.equal(intelStr.includes('gulfattest'), false);
  assert.equal(intelStr.includes('ebitda'), false);
  assert.equal(intelStr.includes('seed ask'), false);

  // Verify investor reports folder does NOT exist in web/public
  assert.equal(fs.existsSync(path.join(ROOT, 'web', 'public', 'reports')), false, 'web/public/reports must not exist publicly');

  // Verify SEO / AEO / AIO / GEO technical files exist and are completely clean
  const seoFiles = [
    path.join(ROOT, 'web', 'public', 'robots.txt'),
    path.join(ROOT, 'web', 'public', 'sitemap.xml'),
    path.join(ROOT, 'web', 'public', 'llms.txt'),
    path.join(ROOT, 'web', 'public', 'llms-full.txt'),
    path.join(ROOT, 'web', 'public', '.well-known', 'security.txt'),
    path.join(ROOT, 'web', 'public', 'manifest.webmanifest'),
  ];
  for (const fp of seoFiles) {
    assert.ok(fs.existsSync(fp), `Missing required SEO/AIO/GEO file: ${fp}`);
    const content = fs.readFileSync(fp, 'utf8').toLowerCase();
    assert.equal(content.includes('gulfattest'), false, `Found gulfattest in ${fp}`);
    assert.equal(content.includes('executive-summary.html'), false, `Found investor report link in ${fp}`);
    assert.equal(content.includes('ebitda'), false, `Found EBITDA in ${fp}`);
  }
  const robots = fs.readFileSync(seoFiles[0], 'utf8');
  assert.match(robots, /GPTBot/);
  assert.match(robots, /ClaudeBot/);
  assert.match(robots, /PerplexityBot/);
  assert.match(robots, /Disallow:\s*\/os\//);
  assert.match(robots, /Sitemap:\s*https:\/\/emirattest\.com\/sitemap\.xml/);
});

test('Verified UAE 2026 official authority & market pricing matches live schedules with zero sample placeholders', async () => {
  const routesRes = await api(null, 'GET', '/api/public/routes');
  assert.equal(routesRes.status, 200);
  const routesStr = JSON.stringify(routesRes.data);
  assert.equal(/sample registry value/i.test(routesStr), false, 'No "Sample registry value" placeholder allowed');

  const bySlug = Object.fromEntries(routesRes.data.routes.map((r) => [r.slug, r]));
  assert.equal(bySlug['poa-corporate'].stages.find((s) => /MOFA/i.test(s.name)).official_fee_aed, 2000);
  assert.equal(bySlug['poa-corporate'].stages.find((s) => /Justice/i.test(s.name)).official_fee_aed, 100);
  assert.equal(bySlug['commercial-invoice-coo'].stages.find((s) => /Chamber/i.test(s.name)).official_fee_aed, 100);
  assert.equal(bySlug['commercial-invoice-coo'].stages.find((s) => /eDAS/i.test(s.name)).official_fee_aed, 150);
  assert.equal(bySlug['qualification-recognition-mohesr'].stages[0].official_fee_aed, 350);
  assert.equal(bySlug['qualification-recognition-mohesr'].stages[1].official_fee_aed, 100);
  assert.equal(bySlug['emirates-id-renewal'].stages.find((s) => /ICP/i.test(s.name)).official_fee_aed, 300);

  const svcsRes = await api(null, 'GET', '/api/public/services');
  const trans = svcsRes.data.services.find((s) => s.slug === 'legal-translation');
  assert.equal(trans.base_fee_aed, 29);
  assert.equal(trans.business_fee_aed, 24);
  const edu = svcsRes.data.services.find((s) => s.slug === 'educational-attestation');
  assert.equal(edu.base_fee_aed, 39);
  assert.equal(edu.business_fee_aed, 19);

  const intel = await api(null, 'GET', '/api/public/intelligence');
  assert.equal(intel.data.mofa_official_fees.personal_and_educational_aed, 150);
  assert.equal(intel.data.mofa_official_fees.commercial_invoice_edas_aed, 150);
  assert.equal(intel.data.mofa_official_fees.commercial_general_corporate_aed, 2000);
  assert.equal(intel.data.uae_official_reference_fees.golden_visa_10yr_dld_property_total_aed, 9884.75);
});
