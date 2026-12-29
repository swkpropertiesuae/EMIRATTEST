// EMIRATTEST OS — Full UAE Attestation, Consular, PRO, Custody & Treasury Operating System API
// Modeled on institutional UAE OS command architecture; strictly role-gated (staff & field runners).

import { Router } from 'express';
import { all, get, insert, update, json } from '../db.js';
import { requireAuth, requireRole } from '../lib/auth.js';
import { validate, notFound, nowIso, todayStr, daysBetween } from '../lib/util.js';
import { audit, verifyAuditChain } from '../lib/audit.js';
import { STATUS, ACTIVE_STATUSES, transition, canTransition, caseSummary } from '../domain/cases.js';
import { liveFinance, collectionAging } from '../domain/finance.js';
import { providerOut, providerMetrics } from '../domain/providers.js';
import { staleRoutes } from '../domain/catalog.js';
import { issueSealForCase } from '../domain/cracks.js';
import { EMIRATES } from '../domain/catalog-data.js';

export const os = Router();
os.use(requireAuth);
const staffOrAgent = requireRole('admin', 'ops', 'support', 'finance', 'agent', 'provider');
const staffOnly = requireRole('admin', 'ops', 'support', 'finance');

// 1. EXECUTIVE COMMAND DESK OVERVIEW
os.get('/overview', staffOnly, (req, res) => {
  const cases = all('SELECT * FROM cases');
  const active = cases.filter((c) => ACTIVE_STATUSES.includes(c.status));
  const fin = liveFinance();
  const counterRuns = all('SELECT * FROM os_counter_runs ORDER BY id DESC LIMIT 12');
  const fleetAgents = all("SELECT u.id, u.name, a.emirates, a.capacity_per_day, a.vehicle FROM users u JOIN agent_profiles a ON a.user_id = u.id WHERE a.status = 'active'")
    .map((a) => ({
      ...a,
      emirates: json(a.emirates, []),
      open_tasks: get("SELECT COUNT(*) AS n FROM case_tasks WHERE owner_user_id = ? AND status = 'open'", a.id).n,
    }));
  const sealsCount = get('SELECT COUNT(*) AS n FROM verification_seals').n;
  const preflightCount = get('SELECT COUNT(*) AS n FROM preflight_audits').n;
  const expiryCritical = all("SELECT * FROM expiry_watch WHERE status = 'active'").filter(
    (e) => daysBetween(todayStr(), e.expiry_date) <= 30
  ).length;
  const alerts = [
    ...all("SELECT id, ref, subject AS title, status, created_at FROM complaints WHERE status NOT IN ('resolved','closed') ORDER BY id DESC LIMIT 4").map((x) => ({ ...x, kind: 'complaint' })),
    ...all("SELECT id, ref, detail AS title, status, created_at FROM incidents WHERE status != 'closed' ORDER BY id DESC LIMIT 4").map((x) => ({ ...x, kind: 'incident' })),
    ...all("SELECT id, name AS ref, topic AS title, status, created_at FROM callbacks WHERE status = 'open' ORDER BY id DESC LIMIT 4").map((x) => ({ ...x, kind: 'callback' })),
  ];

  res.json({
    os_name: 'EMIRATTEST OS',
    edition: 'UAE Production Operations Suite',
    user: { id: req.user.id, name: req.user.name, role: req.user.role },
    kpis: {
      active_cases: active.length,
      total_cases: cases.length,
      originals_in_custody: active.filter((c) => ['collected', 'submitted', 'authority_pending', 'provider_pending'].includes(c.status)).length,
      awaiting_payment_or_quote: active.filter((c) => ['ready_for_review', 'quotation_awaiting_approval', 'awaiting_payment'].includes(c.status)).length,
      rejected_or_recovery: active.filter((c) => ['rejected', 'correction_required'].includes(c.status)).length,
      completed_delivered: cases.filter((c) => ['completed', 'dispatched', 'delivered'].includes(c.status)).length,
      recognised_revenue_aed: fin.completed_revenue,
      deferred_fees_aed: fin.deposits_deferred,
      pass_through_govt_float_aed: fin.pass_through?.authority_payable || 0,
      vat_payable_aed: fin.vat_payable || 0,
      counter_runs_active: counterRuns.filter((r) => ['scheduled', 'dispatched', 'in_progress'].includes(r.status)).length,
      seals_issued: sealsCount,
      preflight_audits_logged: preflightCount,
      expiry_alerts_30d: expiryCritical,
      whatsapp_handoffs: get('SELECT COUNT(*) AS n FROM conversations WHERE handoff = 1').n,
      open_dsrs: get("SELECT COUNT(*) AS n FROM dsr_requests WHERE status = 'open'").n,
    },
    bottleneck_counters: counterRuns,
    fleet_summary: fleetAgents,
    live_alerts: alerts,
    audit_chain_ok: verifyAuditChain().ok,
  });
});

// 2. 17-STATE ATTESTATION & PRO PIPELINE KANBAN
const LANES = [
  { key: 'intake', label: 'Intake & Pre-Flight', statuses: ['draft', 'customer_action_required', 'ready_for_review'] },
  { key: 'escrow', label: 'Quote & CBUAE Escrow', statuses: ['quotation_awaiting_approval', 'awaiting_payment', 'assigned'] },
  { key: 'custody', label: 'Sealed Pickup & Embassy', statuses: ['collected', 'submitted', 'authority_pending', 'provider_pending'] },
  { key: 'recovery', label: 'Exceptions & Recovery', statuses: ['rejected', 'correction_required'] },
  { key: 'cleared', label: 'Cleared & SHA-256 Sealed', statuses: ['completed', 'dispatched', 'delivered'] },
];

os.get('/pipeline', staffOnly, (req, res) => {
  const rows = all(`
    SELECT c.id, c.ref, c.title, c.status, c.pickup_emirate, c.destination_country, c.doc_count,
           c.target_date, c.expedited, c.next_action, c.updated_at,
           u.name AS customer_name, o.name AS org_name, p.name AS provider_name, s.name_en AS service_name
    FROM cases c
    JOIN users u ON u.id = c.customer_id
    LEFT JOIN orgs o ON o.id = c.org_id
    LEFT JOIN providers p ON p.id = c.provider_id
    JOIN services s ON s.id = c.service_id
    ORDER BY c.updated_at DESC LIMIT 120
  `);
  const lanes = LANES.map((lane) => ({
    ...lane,
    items: rows
      .filter((r) => lane.statuses.includes(r.status))
      .slice(0, 18)
      .map((r) => ({
        ...r,
        status_label: STATUS[r.status]?.label || r.status,
        allowed_next: Object.keys(STATUS).filter((st) => canTransition(r.status, st)),
      })),
  }));
  res.json({ lanes });
});

os.post('/pipeline/:id/advance', requireRole('admin', 'ops', 'support'), (req, res) => {
  const c = get('SELECT * FROM cases WHERE id = ?', Number(req.params.id));
  if (!c) throw notFound('Case not found');
  const b = validate(req.body, { to: 'string!', note: 'string' });
  const updated = transition(c, b.to, req.user, { detail: { note: b.note || 'Advanced via Emirattest OS Pipeline' } });
  res.json({ case: caseSummary(updated) });
});

// 3. EMBASSY, MOFA, AMER & GCC APOSTILLE COUNTER BATCH DISPATCH
os.get('/counters', staffOrAgent, (_req, res) => {
  res.json({
    runs: all('SELECT * FROM os_counter_runs ORDER BY id DESC LIMIT 50'),
    standard_counters: [
      'UAE MOFA Al Twar Centre (Dubai)',
      'UAE MOFA HQ & Embassies District (Abu Dhabi)',
      'Al Hind Indian Consular Centre (AED 19 Official Channel)',
      'Amer / GDRFA Dubai & DLD Golden Visa Desk',
      'UAE Ministry of Justice Certified Translation Desk',
      'Emirattest GCC Hague Apostille Desk (KSA / Oman / Bahrain)',
      'Tasheel / MOHRE Corporate Labour Desk',
    ],
  });
});

os.post('/counters', requireRole('admin', 'ops', 'support'), (req, res) => {
  const b = validate(req.body, {
    authority_counter: 'string!',
    emirate: 'string!',
    runner_name: 'string!',
    doc_count: 'number',
    official_float_aed: 'number',
    notes: 'string',
  });
  const count = get('SELECT COUNT(*) AS n FROM os_counter_runs').n + 1;
  const runCode = `RUN-UAE-${String(count).padStart(3, '0')}`;
  const bagNo = `BAG-SEAL-${8840 + count}`;
  const id = insert('os_counter_runs', {
    run_code: runCode,
    authority_counter: b.authority_counter,
    emirate: b.emirate,
    seal_bag_no: bagNo,
    runner_name: b.runner_name,
    doc_count: Math.max(1, Number(b.doc_count || 1)),
    official_float_aed: Math.max(0, Number(b.official_float_aed || 0)),
    status: 'scheduled',
    notes: b.notes || '',
    run_date: todayStr(),
  });
  audit(req.user, 'os.counter_run.create', 'os_counter_runs', id, { runCode, authority: b.authority_counter });
  res.status(201).json({ run: get('SELECT * FROM os_counter_runs WHERE id = ?', id) });
});

os.patch('/counters/:id', requireRole('admin', 'ops', 'support', 'agent'), (req, res) => {
  const row = get('SELECT * FROM os_counter_runs WHERE id = ?', Number(req.params.id));
  if (!row) throw notFound('Counter run not found');
  const b = validate(req.body, { status: ['scheduled', 'dispatched', 'in_progress', 'completed'], receipt_ref: 'string' });
  update('os_counter_runs', row.id, { status: b.status || row.status, receipt_ref: b.receipt_ref ?? row.receipt_ref });
  audit(req.user, 'os.counter_run.update', 'os_counter_runs', row.id, b);
  res.json({ run: get('SELECT * FROM os_counter_runs WHERE id = ?', row.id) });
});

// 4. SEALED CUSTODY VAULT, SHA-256 COMPLETION SEALS & AUDIT MASTER LOG
os.get('/vault', staffOnly, (_req, res) => {
  const custody = all(`
    SELECT e.*, c.ref AS case_ref, c.title AS case_title
    FROM custody_events e JOIN cases c ON c.id = e.case_id
    ORDER BY e.id DESC LIMIT 40
  `);
  const seals = all('SELECT * FROM verification_seals ORDER BY id DESC LIMIT 30').map((s) => ({
    ...s,
    authority_refs: json(s.authority_refs, []),
  }));
  const sealable = all(`
    SELECT c.id, c.ref, c.title, c.status FROM cases c
    WHERE c.status IN ('completed','dispatched','delivered')
      AND NOT EXISTS (SELECT 1 FROM verification_seals v WHERE v.case_id = c.id)
    ORDER BY c.id DESC LIMIT 12
  `);
  res.json({ custody, seals, sealable, audit_chain: verifyAuditChain() });
});

os.post('/vault/:caseId/seal', requireRole('admin', 'ops'), (req, res) => {
  const c = get('SELECT * FROM cases WHERE id = ?', Number(req.params.caseId));
  if (!c) throw notFound('Case not found');
  const seal = issueSealForCase(c);
  audit(req.user, 'os.seal.issue', 'verification_seals', seal.id, { code: seal.code });
  res.status(201).json({ seal: { ...seal, authority_refs: json(seal.authority_refs, []) } });
});

// 5. 7-EMIRATE FLEET & FIELD RUNNER DISPATCH
os.get('/fleet', staffOrAgent, (_req, res) => {
  const agents = all('SELECT u.id, u.name, u.phone, a.* FROM users u JOIN agent_profiles a ON a.user_id = u.id').map((a) => ({
    id: a.id,
    name: a.name,
    phone: a.phone,
    status: a.status,
    vehicle: a.vehicle,
    employer: a.employer,
    capacity_per_day: a.capacity_per_day,
    emirates: json(a.emirates, []),
    open_tasks: all("SELECT t.id, t.title, t.kind, t.emirate, t.scheduled_at, t.status, c.ref FROM case_tasks t JOIN cases c ON c.id = t.case_id WHERE t.owner_user_id = ? AND t.status = 'open' ORDER BY t.id DESC LIMIT 12", a.id),
  }));
  const emirateGrid = EMIRATES.map((em) => ({
    emirate: em,
    runners: agents.filter((a) => a.emirates.includes(em)).length,
    open_tasks: get("SELECT COUNT(*) AS n FROM case_tasks WHERE emirate = ? AND status = 'open'", em).n,
    counter_runs: get("SELECT COUNT(*) AS n FROM os_counter_runs WHERE emirate = ? AND status != 'completed'", em).n,
  }));
  res.json({ agents, emirateGrid, unassigned_tasks: all("SELECT t.*, c.ref FROM case_tasks t JOIN cases c ON c.id = t.case_id WHERE t.owner_kind = 'agent' AND t.owner_user_id IS NULL AND t.status = 'open' LIMIT 20") });
});

// 6. CBUAE SPLIT-ESCROW & FTA 5% VAT TREASURY
os.get('/treasury', requireRole('admin', 'finance'), (_req, res) => {
  res.json({
    live: liveFinance(),
    aging: collectionAging(),
    settlements: all('SELECT s.*, p.name AS provider, c.ref FROM provider_settlements s JOIN providers p ON p.id = s.provider_id LEFT JOIN cases c ON c.id = s.case_id ORDER BY s.id DESC LIMIT 30'),
    refunds: all('SELECT r.*, c.ref FROM refunds r JOIN cases c ON c.id = r.case_id ORDER BY r.id DESC LIMIT 20'),
    invoices: all('SELECT i.*, o.name AS org_name FROM invoices i LEFT JOIN orgs o ON o.id = i.org_id ORDER BY i.id DESC LIMIT 20'),
  });
});

// 7. CORPORATE B2B, TYPING CENTRES & WHATSAPP OMNICHANNEL CRM
os.get('/crm', requireRole('admin', 'ops', 'support'), (_req, res) => {
  res.json({
    orgs: all('SELECT o.*, (SELECT COUNT(*) FROM org_members m WHERE m.org_id = o.id) AS members, (SELECT COUNT(*) FROM cases c WHERE c.org_id = o.id) AS case_count FROM orgs o ORDER BY o.id DESC'),
    callbacks: all('SELECT * FROM callbacks ORDER BY id DESC LIMIT 30'),
    complaints: all('SELECT cp.*, u.name AS customer_name, c.ref AS case_ref FROM complaints cp JOIN users u ON u.id = cp.user_id LEFT JOIN cases c ON c.id = cp.case_id ORDER BY cp.id DESC LIMIT 30'),
    whatsapp_chats: all('SELECT cv.id, cv.wa_id, cv.name, cv.lang, cv.state, cv.handoff, cv.last_msg_at FROM conversations cv ORDER BY cv.handoff DESC, cv.last_msg_at DESC LIMIT 25'),
  });
});

// 8. UAE LEGAL, PDPL 45/2021, 5-GATE PARTNERS & REGULATORY COMPLIANCE
os.get('/compliance', staffOnly, (_req, res) => {
  res.json({
    partners: all('SELECT * FROM providers ORDER BY name').map((p) => ({ ...providerOut(p), metrics: providerMetrics(p.id) })),
    dsrs: all('SELECT d.*, u.name, u.email FROM dsr_requests d JOIN users u ON u.id = d.user_id ORDER BY d.id DESC LIMIT 30'),
    stale_routes: staleRoutes(),
    expiry_watch: all("SELECT e.*, u.name AS owner_name FROM expiry_watch e JOIN users u ON u.id = e.user_id WHERE e.status = 'active' ORDER BY e.expiry_date ASC LIMIT 30"),
    preflight_audits: all('SELECT * FROM preflight_audits ORDER BY id DESC LIMIT 20').map((a) => ({ ...a, findings: json(a.findings, {}) })),
    audit_chain: verifyAuditChain(),
  });
});

// 9. STAFF ROSTER & LIVE GPS / HQ ATTENDANCE
os.get('/team', staffOrAgent, (_req, res) => {
  res.json({
    staff: all("SELECT id, name, email, phone, role, status, mfa_enabled FROM users WHERE role IN ('admin','ops','support','finance','agent','provider') ORDER BY role, name"),
    attendance: all('SELECT * FROM os_attendance ORDER BY id DESC LIMIT 40'),
  });
});

os.post('/attendance/checkin', staffOrAgent, (req, res) => {
  const b = validate(req.body, { emirate: 'string', mode: ['dubai_hq', 'field_gps', 'embassy_counter', 'remote'], note: 'string' });
  const id = insert('os_attendance', {
    user_id: req.user.id,
    staff_name: req.user.name,
    role: req.user.role,
    emirate: b.emirate || 'Dubai',
    mode: b.mode || (req.user.role === 'agent' ? 'field_gps' : 'dubai_hq'),
    status: 'checked_in',
    check_in_at: nowIso(),
    note: b.note || 'Checked in via Emirattest OS',
  });
  audit(req.user, 'os.attendance.checkin', 'os_attendance', id, { emirate: b.emirate || 'Dubai' });
  res.status(201).json({ record: get('SELECT * FROM os_attendance WHERE id = ?', id) });
});

// 10. MOBILE STAFF & FIELD RUNNER COCKPIT ENDPOINT (FOR iOS / ANDROID STAFF APP)
os.get('/mobile-staff', staffOrAgent, (req, res) => {
  const isAgent = req.user.role === 'agent';
  const tasks = isAgent
    ? all("SELECT t.*, c.ref, c.title AS case_title, c.pickup_emirate FROM case_tasks t JOIN cases c ON c.id = t.case_id WHERE t.owner_user_id = ? AND t.status = 'open' ORDER BY t.id DESC LIMIT 20", req.user.id)
    : all("SELECT t.*, c.ref, c.title AS case_title, c.pickup_emirate FROM case_tasks t JOIN cases c ON c.id = t.case_id WHERE t.status = 'open' ORDER BY t.id DESC LIMIT 20");
  const counterRuns = all("SELECT * FROM os_counter_runs WHERE status != 'completed' ORDER BY id DESC LIMIT 10");
  const handoffs = all('SELECT id, wa_id, name, lang, last_msg_at FROM conversations WHERE handoff = 1 ORDER BY last_msg_at DESC LIMIT 8');
  res.json({
    staff: { id: req.user.id, name: req.user.name, role: req.user.role },
    tasks,
    counter_runs: counterRuns,
    whatsapp_handoffs: handoffs,
  });
});
