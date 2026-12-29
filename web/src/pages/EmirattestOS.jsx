import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Activity, AlertTriangle, ArrowRight, BadgeCheck, Building2, CheckCircle2,
  Clock, Coins, FileCheck2, Globe2, Kanban, Layers, Lock, LogOut, MapPin, Menu,
  MessageCircle, Plus, RefreshCw, Scale, ShieldCheck, Smartphone, Stamp, Truck, Users, X
} from 'lucide-react';
import { api, post, patch, money, fdate } from '../api.js';
import { useAuth } from '../auth.jsx';
import { Alert, Badge, Btn, Card, Input, Select, Spinner, StatusBadge, useAction, useApi, useToast } from '../ui.jsx';
import { AnimatedNumber } from '../components/ui21st.jsx';

const OS_MODULES = [
  { key: 'executive', label: 'Executive Desk', group: 'COMMAND', icon: Activity, roles: ['admin', 'ops', 'support', 'finance'] },
  { key: 'pipeline', label: '17-State Pipeline', group: 'OPERATIONS', icon: Kanban, roles: ['admin', 'ops', 'support'] },
  { key: 'counters', label: 'Embassy & MOFA Runs', group: 'OPERATIONS', icon: Stamp, roles: ['admin', 'ops', 'support'] },
  { key: 'vault', label: 'Custody & SHA-256 Seals', group: 'OPERATIONS', icon: Lock, roles: ['admin', 'ops', 'support', 'finance'] },
  { key: 'fleet', label: '7-Emirate Fleet GPS', group: 'OPERATIONS', icon: Truck, roles: ['admin', 'ops', 'support'] },
  { key: 'treasury', label: 'CBUAE Escrow & VAT', group: 'FINANCE', icon: Coins, roles: ['admin', 'finance'] },
  { key: 'crm', label: 'Corporate & WA CRM', group: 'GROWTH & PRO', icon: Building2, roles: ['admin', 'ops', 'support'] },
  { key: 'compliance', label: 'UAE PDPL & 5-Gate', group: 'GOVERNANCE', icon: Scale, roles: ['admin', 'ops', 'support', 'finance'] },
  { key: 'team', label: 'Staff & GPS Attendance', group: 'GOVERNANCE', icon: Users, roles: ['admin', 'ops', 'support', 'finance'] },
];

export function EmirattestOS() {
  const { user, logout } = useAuth();
  const toast = useToast();
  const visibleMods = OS_MODULES.filter((m) => m.roles.includes(user?.role));
  const [mod, setMod] = useState(user?.role === 'finance' ? 'treasury' : 'executive');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [refreshTick, setRefreshTick] = useState(0);
  const [runAct, busy] = useAction();

  // Live API bindings per active module
  const ov = useApi(`/api/os/overview?_r=${refreshTick}`, [refreshTick]);
  const pipe = useApi(mod === 'pipeline' ? `/api/os/pipeline?_r=${refreshTick}` : null, [mod, refreshTick]);
  const cnt = useApi(mod === 'counters' ? `/api/os/counters?_r=${refreshTick}` : null, [mod, refreshTick]);
  const vlt = useApi(mod === 'vault' ? `/api/os/vault?_r=${refreshTick}` : null, [mod, refreshTick]);
  const flt = useApi(mod === 'fleet' ? `/api/os/fleet?_r=${refreshTick}` : null, [mod, refreshTick]);
  const trs = useApi(mod === 'treasury' ? `/api/os/treasury?_r=${refreshTick}` : null, [mod, refreshTick]);
  const crm = useApi(mod === 'crm' ? `/api/os/crm?_r=${refreshTick}` : null, [mod, refreshTick]);
  const cmp = useApi(mod === 'compliance' ? `/api/os/compliance?_r=${refreshTick}` : null, [mod, refreshTick]);
  const tm = useApi(mod === 'team' ? `/api/os/team?_r=${refreshTick}` : null, [mod, refreshTick]);

  // New Counter Run Form
  const [newRun, setNewRun] = useState({
    authority_counter: 'UAE MOFA Al Twar Centre (Dubai)',
    emirate: 'Dubai',
    runner_name: 'Khalid Al Dhaheri',
    doc_count: 4,
    official_float_aed: 600,
    notes: 'Priority sealed batch',
  });

  // Shift Attendance Check-in Form
  const [checkinEmirate, setCheckinEmirate] = useState('Dubai');
  const [checkinMode, setCheckinMode] = useState('dubai_hq');

  const reloadAll = () => setRefreshTick((t) => t + 1);

  const advanceCase = async (caseId, toStatus) => {
    const r = await runAct(() => post(`/api/os/pipeline/${caseId}/advance`, { to: toStatus, note: 'Advanced from Emirattest OS Kanban' }), { ok: `Case advanced to ${toStatus}` });
    if (r) reloadAll();
  };

  const createCounterRun = async (e) => {
    e.preventDefault();
    const r = await runAct(() => post('/api/os/counters', {
      ...newRun,
      doc_count: Number(newRun.doc_count),
      official_float_aed: Number(newRun.official_float_aed),
    }), { ok: 'Embassy / MOFA counter run dispatched to manifest.' });
    if (r) reloadAll();
  };

  const updateRunStatus = async (runId, status) => {
    const r = await runAct(() => patch(`/api/os/counters/${runId}`, { status }), { ok: `Counter run updated → ${status}` });
    if (r) reloadAll();
  };

  const issueSeal = async (caseId) => {
    const r = await runAct(() => post(`/api/os/vault/${caseId}/seal`, {}), { ok: 'SHA-256 Completion Seal minted & logged.' });
    if (r) reloadAll();
  };

  const doCheckIn = async () => {
    const r = await runAct(() => post('/api/os/attendance/checkin', {
      emirate: checkinEmirate,
      mode: checkinMode,
      note: `Shift active from ${checkinEmirate} (${checkinMode})`,
    }), { ok: 'Live shift attendance recorded in Emirattest OS.' });
    if (r) reloadAll();
  };

  const k = ov.data?.kpis;

  return (
    <div className="os-shell">
      {sidebarOpen && <div className="os-backdrop" onClick={() => setSidebarOpen(false)} aria-hidden="true" />}
      {/* LEFT SIDEBAR — Institutional Obsidian-Emerald Emirattest OS Shell */}
      <aside className={`os-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div style={{ padding: '18px 18px 14px', borderBottom: '1px solid rgba(255,255,255,.08)' }}>
          <div className="row between" style={{ marginBottom: 10, flexWrap: 'nowrap' }}>
            <Link to="/" style={{ display: 'inline-block' }}>
              <img src="/brand/logo-dark.webp" alt="emirattest.com OS" style={{ height: 32, width: 'auto' }} />
            </Link>
            <button type="button" className="os-close-btn" onClick={() => setSidebarOpen(false)} aria-label="Close OS navigation">
              <X size={18} />
            </button>
          </div>
          <div className="row between" style={{ gap: 6 }}>
            <span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: '.12em', color: '#5EEAD4' }}>OPERATIONS OS</span>
            <span style={{ fontSize: 10, padding: '2px 7px', borderRadius: 999, background: 'rgba(94,234,212,.14)', color: '#5EEAD4', fontWeight: 700 }}>
              UAE HQ
            </span>
          </div>
        </div>

        <nav style={{ padding: '12px 10px', flex: 1, display: 'flex', flexDirection: 'column', gap: 3 }} aria-label="Emirattest OS Modules">
          {['COMMAND', 'OPERATIONS', 'FINANCE', 'GROWTH & PRO', 'GOVERNANCE'].map((grp) => {
            const items = visibleMods.filter((m) => m.group === grp);
            if (!items.length) return null;
            return (
              <div key={grp} style={{ marginBottom: 10 }}>
                <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: '.14em', color: '#94A3B8', padding: '4px 10px 6px' }}>
                  {grp}
                </div>
                {items.map((item) => {
                  const Ic = item.icon;
                  const active = mod === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      data-testid={`os-nav-${item.key}`}
                      onClick={() => { setMod(item.key); setSidebarOpen(false); }}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '9px 11px',
                        borderRadius: 9,
                        border: 0,
                        background: active ? 'rgba(13, 115, 119, 0.28)' : 'transparent',
                        color: active ? '#fff' : '#CBD5E1',
                        fontSize: 13,
                        fontWeight: active ? 700 : 500,
                        textAlign: 'start',
                        cursor: 'pointer',
                        borderLeft: active ? '3px solid #5EEAD4' : '3px solid transparent',
                      }}
                    >
                      <Ic size={16} color={active ? '#5EEAD4' : '#94A3B8'} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </nav>

        {/* Quick Links & Staff Identity Footer */}
        <div style={{ padding: '12px 14px', borderTop: '1px solid rgba(255,255,255,.08)', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div className="row gap-s" style={{ flexWrap: 'wrap' }}>
            <Link to="/ops" className="tiny" style={{ color: '#94A3B8' }}>Classic Ops Console</Link>
            <span className="tiny" style={{ color: '#475569' }}>·</span>
            <Link to="/mobile" className="tiny" style={{ color: '#5EEAD4' }}>Staff Mobile App</Link>
          </div>
          <div style={{ background: 'rgba(255,255,255,.05)', borderRadius: 10, padding: '9px 10px' }}>
            <div className="row between" style={{ flexWrap: 'nowrap' }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {user?.name}
                </div>
                <div style={{ fontSize: 10.5, color: '#94A3B8', textTransform: 'uppercase' }}>{user?.role} · DET 8299003 (8299.85)</div>
              </div>
              <button
                type="button"
                onClick={logout}
                title="Sign out"
                aria-label="Sign out"
                style={{ background: 'transparent', border: 0, color: '#F87171', cursor: 'pointer', padding: 4 }}
              >
                <LogOut size={16} />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* RIGHT MAIN OS WORKSPACE */}
      <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Top OS Status Bar */}
        <header className="os-topbar">
          <div className="row gap-s" style={{ minWidth: 0 }}>
            <button type="button" className="btn ghost sm os-menu-btn" onClick={() => setSidebarOpen(true)} aria-label="Open OS menu">
              <Menu size={18} />
            </button>
            <h1 style={{ fontSize: 19, margin: 0, letterSpacing: '-0.02em' }}>
              {OS_MODULES.find((m) => m.key === mod)?.label || 'Executive Desk'}
            </h1>
            {ov.data?.audit_chain_ok ? (
              <span className="badge green"><ShieldCheck size={12} /> SHA-256 Audit Chain Verified</span>
            ) : (
              <span className="badge amber">Checking Audit Chain…</span>
            )}
          </div>
          <div className="row gap-s os-topbar-actions">
            <button type="button" className="btn ghost sm" onClick={doCheckIn} disabled={busy}>
              <MapPin size={14} color="#0B877D" /> Quick Shift Check-In
            </button>
            <button type="button" className="btn ghost sm" onClick={reloadAll}>
              <RefreshCw size={14} /> Refresh
            </button>
            <Link to="/whatsapp-demo" className="btn sm">
              <MessageCircle size={14} /> WhatsApp Desk
            </Link>
          </div>
        </header>

        {/* Active Module Content */}
        <main className="os-main">
          {/* ================================================================
              MODULE 1: EXECUTIVE COMMAND DESK
             ================================================================ */}
          {mod === 'executive' && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="col" style={{ gap: 20 }}>
              {ov.loading && !k ? <Spinner /> : k && (
                <>
                  {/* 8 KPI Strip */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: 14 }}>
                    {[
                      ['Active Cases', k.active_cases, `${k.total_cases} lifetime in ledger`, '#0B877D'],
                      ['Originals in Custody', k.originals_in_custody, 'Tamper-evident sealed bags', '#0F4C81'],
                      ['Active Counter Runs', k.counter_runs_active, 'MOFA · Embassy · Amer · Global', '#0B877D'],
                      ['Recognised Revenue', `AED ${Number(k.recognised_revenue_aed || 0).toLocaleString()}`, `Deferred AED ${Number(k.deferred_fees_aed || 0).toLocaleString()}`, '#0B877D'],
                      ['Govt Pass-Through Float', `AED ${Number(k.pass_through_govt_float_aed || 0).toLocaleString()}`, '0% commission held for authorities', '#0F2544'],
                      ['5% UAE VAT Payable', `AED ${Number(k.vat_payable_aed || 0).toLocaleString()}`, 'Strictly on Emirattest service fees', '#0F2544'],
                      ['SHA-256 Seals Issued', k.seals_issued, `${k.preflight_audits_logged} pre-submission audits logged`, '#0B877D'],
                      ['30-Day Expiry / WA Handoffs', `${k.expiry_alerts_30d} / ${k.whatsapp_handoffs}`, `${k.open_dsrs} open UAE PDPL DSRs`, k.rejected_or_recovery > 0 ? '#B91C1C' : '#0B877D'],
                    ].map(([label, val, sub, color]) => (
                      <Card key={label} style={{ padding: 16 }}>
                        <div className="tiny muted" style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.06em' }}>{label}</div>
                        <div style={{ fontSize: 24, fontWeight: 800, color, margin: '4px 0', fontVariantNumeric: 'tabular-nums' }}>{val}</div>
                        <div className="tiny muted">{sub}</div>
                      </Card>
                    ))}
                  </div>

                  {/* Counter Bottlenecks + Fleet + Live Operational Alerts */}
                  <div className="grid g2" style={{ gridTemplateColumns: '1.5fr 1fr', gap: 20, alignItems: 'start' }}>
                    <Card>
                      <div className="row between mb">
                        <div>
                          <b style={{ fontSize: 16 }}>Live UAE Embassy, MOFA & Amer Counter Runs</b>
                          <div className="tiny muted">Physical runner dispatch manifests & authority float ledger</div>
                        </div>
                        <button type="button" className="btn ghost sm" onClick={() => setMod('counters')}>Manage Runs →</button>
                      </div>
                      <div className="tablewrap">
                        <table style={{ fontSize: 12.5 }}>
                          <thead>
                            <tr><th>Counter Manifest</th><th>Runner</th><th className="num">Docs / Float</th><th>Status</th></tr>
                          </thead>
                          <tbody>
                            {(ov.data?.bottleneck_counters || []).slice(0, 6).map((r) => (
                              <tr key={r.id}>
                                <td>
                                  <span className="code tiny" style={{ color: '#09565A', fontWeight: 700 }}>{r.run_code}</span>{' '}
                                  <b>{r.authority_counter}</b>
                                  <div className="tiny muted">{r.emirate} · {r.seal_bag_no}</div>
                                </td>
                                <td>{r.runner_name}</td>
                                <td className="num">
                                  <b>{r.doc_count}</b>
                                  <div className="tiny muted">AED {r.official_float_aed}</div>
                                </td>
                                <td><Badge kind={r.status === 'completed' ? 'green' : r.status === 'in_progress' ? 'blue' : 'amber'}>{r.status}</Badge></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </Card>

                    <div className="col" style={{ gap: 16 }}>
                      <Card>
                        <div className="row between mb">
                          <b style={{ fontSize: 15 }}>7-Emirate Active Field Fleet</b>
                          <button type="button" className="btn ghost sm" onClick={() => setMod('fleet')}>Fleet Map →</button>
                        </div>
                        <div className="col" style={{ gap: 8 }}>
                          {(ov.data?.fleet_summary || []).map((a) => (
                            <div key={a.id} className="row between" style={{ padding: '8px 10px', borderRadius: 9, background: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                              <div>
                                <b style={{ fontSize: 13 }}>{a.name}</b>
                                <div className="tiny muted">{a.vehicle} · {a.emirates.join(', ')}</div>
                              </div>
                              <Badge kind="green">{a.open_tasks} / {a.capacity_per_day} stops</Badge>
                            </div>
                          ))}
                        </div>
                      </Card>

                      <Card>
                        <div className="row between mb">
                          <b style={{ fontSize: 15 }}>Live Operational & SLA Alerts</b>
                          <Badge kind="amber">{(ov.data?.live_alerts || []).length} open</Badge>
                        </div>
                        {(ov.data?.live_alerts || []).length === 0 ? (
                          <div className="small muted">All SLA queues clear.</div>
                        ) : (
                          <div className="col" style={{ gap: 8 }}>
                            {(ov.data?.live_alerts || []).map((al, idx) => (
                              <div key={`${al.kind}-${al.id}-${idx}`} className="row between" style={{ padding: '8px 10px', borderRadius: 8, background: '#FFFDF7', border: '1px solid #F2DFB4' }}>
                                <div>
                                  <span className="badge amber" style={{ fontSize: 10 }}>{al.kind}</span>{' '}
                                  <b style={{ fontSize: 12.5 }}>{al.ref}</b>
                                  <div className="tiny muted">{al.title}</div>
                                </div>
                                <span className="tiny muted">{al.status}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </Card>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          )}

          {/* ================================================================
              MODULE 2: 17-STATE ATTESTATION & PRO KANBAN PIPELINE
             ================================================================ */}
          {mod === 'pipeline' && (
            <div className="col" style={{ gap: 16 }}>
              <div className="row between">
                <p className="small muted" style={{ margin: 0 }}>
                  Live 17-state state-machine board. Every stage advance writes an immutable hash-chained audit entry.
                </p>
                <Link to="/ops/cases" className="btn ghost sm">Open Full Table View →</Link>
              </div>
              {pipe.loading ? <Spinner /> : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 14, alignItems: 'start' }}>
                  {(pipe.data?.lanes || []).map((lane) => (
                    <div key={lane.key} style={{ background: '#F1F5F9', borderRadius: 12, padding: 12 }}>
                      <div className="row between mb" style={{ padding: '0 4px' }}>
                        <b style={{ fontSize: 13 }}>{lane.label}</b>
                        <Badge kind="green">{lane.items.length}</Badge>
                      </div>
                      <div className="col" style={{ gap: 10 }}>
                        {lane.items.length === 0 && <div className="tiny muted" style={{ padding: 10 }}>No cases in this stage.</div>}
                        {lane.items.map((c) => (
                          <Card key={c.id} style={{ padding: 12 }}>
                            <div className="row between" style={{ marginBottom: 4 }}>
                              <Link to={`/ops/cases/${c.id}`} className="code" style={{ fontSize: 12, fontWeight: 700 }}>{c.ref}</Link>
                              <StatusBadge status={c.status} label={c.status_label} />
                            </div>
                            <div style={{ fontSize: 13, fontWeight: 700 }}>{c.title}</div>
                            <div className="tiny muted mt">{c.customer_name}{c.org_name ? ` · ${c.org_name}` : ''}</div>
                            <div className="tiny muted">{c.service_name} · {c.pickup_emirate || 'UAE'} · {c.doc_count} doc(s)</div>
                            {c.allowed_next?.length > 0 && (
                              <div className="row gap-s mt" style={{ paddingTop: 8, borderTop: '1px solid #E2E8F0' }}>
                                {c.allowed_next.slice(0, 2).map((st) => (
                                  <button
                                    key={st}
                                    type="button"
                                    className="btn ghost sm"
                                    style={{ fontSize: 11, padding: '4px 8px' }}
                                    disabled={busy}
                                    onClick={() => advanceCase(c.id, st)}
                                  >
                                    → {st.replace(/_/g, ' ')}
                                  </button>
                                ))}
                              </div>
                            )}
                          </Card>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ================================================================
              MODULE 3: EMBASSY, MOFA, AMER & GCC APOSTILLE COUNTER RUNS
             ================================================================ */}
          {mod === 'counters' && (
            <div className="grid g2" style={{ gridTemplateColumns: '1.45fr 1fr', gap: 20, alignItems: 'start' }}>
              <Card>
                <div className="row between mb">
                  <div>
                    <h2 style={{ fontSize: 18, margin: 0 }}>UAE Authority & Consular Counter Manifests</h2>
                    <div className="tiny muted">Batch dispatch bags for MOFA Al Twar, Abu Dhabi Embassies, Indian Consular Desk, Amer/GDRFA & GCC Apostille</div>
                  </div>
                  <Badge kind="green">{(cnt.data?.runs || []).length} manifests</Badge>
                </div>
                {cnt.loading ? <Spinner /> : (
                  <div className="tablewrap">
                    <table>
                      <thead>
                        <tr><th>Run / Bag</th><th>Authority Counter</th><th>Runner</th><th className="num">Docs</th><th className="num">Float</th><th>Status / Action</th></tr>
                      </thead>
                      <tbody>
                        {(cnt.data?.runs || []).map((r) => (
                          <tr key={r.id}>
                            <td>
                              <b className="code">{r.run_code}</b>
                              <div className="tiny muted">{r.seal_bag_no}</div>
                            </td>
                            <td>
                              <b>{r.authority_counter}</b>
                              <div className="tiny muted">{r.emirate} · {r.notes || r.run_date}</div>
                            </td>
                            <td>{r.runner_name}</td>
                            <td className="num">{r.doc_count}</td>
                            <td className="num">AED {r.official_float_aed}</td>
                            <td>
                              <div className="row gap-s">
                                <Badge kind={r.status === 'completed' ? 'green' : r.status === 'in_progress' ? 'blue' : 'amber'}>{r.status}</Badge>
                                {r.status !== 'completed' && (
                                  <button
                                    type="button"
                                    className="btn ghost sm"
                                    style={{ fontSize: 11, padding: '3px 7px' }}
                                    disabled={busy}
                                    onClick={() => updateRunStatus(r.id, r.status === 'scheduled' ? 'dispatched' : r.status === 'dispatched' ? 'in_progress' : 'completed')}
                                  >
                                    Advance →
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </Card>

              <Card style={{ borderColor: '#8DD9D2', background: '#F7FCFB' }}>
                <h3 style={{ marginTop: 0 }}><Plus size={16} style={{ verticalAlign: -2 }} /> Dispatch New Counter Batch Run</h3>
                <form onSubmit={createCounterRun} className="col" style={{ gap: 10 }}>
                  <div className="field" style={{ marginBottom: 0 }}>
                    <label>Authority / Consular Counter</label>
                    <Select value={newRun.authority_counter} onChange={(e) => setNewRun({ ...newRun, authority_counter: e.target.value })}>
                      {(cnt.data?.standard_counters || ['UAE MOFA Al Twar Centre (Dubai)']).map((c) => <option key={c}>{c}</option>)}
                    </Select>
                  </div>
                  <div className="grid g2">
                    <div className="field" style={{ marginBottom: 0 }}>
                      <label>Emirate</label>
                      <Select value={newRun.emirate} onChange={(e) => setNewRun({ ...newRun, emirate: e.target.value })}>
                        {['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Ras Al Khaimah', 'Fujairah', 'Umm Al Quwain'].map((em) => <option key={em}>{em}</option>)}
                      </Select>
                    </div>
                    <div className="field" style={{ marginBottom: 0 }}>
                      <label>Assigned PRO / Runner</label>
                      <Input value={newRun.runner_name} onChange={(e) => setNewRun({ ...newRun, runner_name: e.target.value })} required />
                    </div>
                  </div>
                  <div className="grid g2">
                    <div className="field" style={{ marginBottom: 0 }}>
                      <label>Sealed Doc Count</label>
                      <Input type="number" min="1" value={newRun.doc_count} onChange={(e) => setNewRun({ ...newRun, doc_count: e.target.value })} />
                    </div>
                    <div className="field" style={{ marginBottom: 0 }}>
                      <label>Official Authority Float (AED)</label>
                      <Input type="number" min="0" value={newRun.official_float_aed} onChange={(e) => setNewRun({ ...newRun, official_float_aed: e.target.value })} />
                    </div>
                  </div>
                  <div className="field" style={{ marginBottom: 0 }}>
                    <label>Batch Notes / Receipt Sequence</label>
                    <Input value={newRun.notes} onChange={(e) => setNewRun({ ...newRun, notes: e.target.value })} />
                  </div>
                  <button type="submit" data-testid="os-create-run-btn" className="btn" disabled={busy}>
                    Seal Pouch & Dispatch Counter Run ↗
                  </button>
                </form>
              </Card>
            </div>
          )}

          {/* ================================================================
              MODULE 4: SEALED CUSTODY VAULT & SHA-256 COMPLETION SEALS
             ================================================================ */}
          {mod === 'vault' && (
            <div className="col" style={{ gap: 20 }}>
              {vlt.loading ? <Spinner /> : (
                <>
                  <Alert kind={vlt.data?.audit_chain?.ok ? 'good' : 'bad'}>
                    <b>Hash-Chained Master Audit Ledger:</b> {vlt.data?.audit_chain?.ok ? `Verified intact across ${vlt.data?.audit_chain?.count || 0} immutable records (SHA-256 chain).` : 'Integrity warning — inspect /ops/audit immediately.'}
                  </Alert>

                  <div className="grid g2" style={{ gap: 20, alignItems: 'start' }}>
                    <Card>
                      <div className="row between mb">
                        <h3 style={{ margin: 0 }}>Minted SHA-256 Completion Seals (Zero PII)</h3>
                        <Badge kind="green">{(vlt.data?.seals || []).length} active</Badge>
                      </div>
                      <div className="tablewrap">
                        <table>
                          <thead><tr><th>Seal Code</th><th>Case</th><th>Route</th><th>Digest</th></tr></thead>
                          <tbody>
                            {(vlt.data?.seals || []).map((s) => (
                              <tr key={s.id}>
                                <td className="code"><b>{s.code}</b></td>
                                <td>{s.case_ref}</td>
                                <td className="tiny">{s.origin_country} → {s.destination_country}</td>
                                <td className="code tiny">{String(s.digest_sha256 || '').slice(0, 14)}…</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      {(vlt.data?.sealable || []).length > 0 && (
                        <div className="mt2">
                          <b className="small">Ready to Mint Seal:</b>
                          <div className="row gap-s mt">
                            {vlt.data.sealable.map((c) => (
                              <button key={c.id} type="button" className="btn sm" disabled={busy} onClick={() => issueSeal(c.id)}>
                                Mint Seal for {c.ref}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </Card>

                    <Card>
                      <h3 style={{ marginTop: 0 }}>Physical Tamper-Evident Custody Log</h3>
                      <div className="tablewrap">
                        <table>
                          <thead><tr><th>Case</th><th>Event</th><th>Emirate</th><th>When</th></tr></thead>
                          <tbody>
                            {(vlt.data?.custody || []).slice(0, 14).map((e) => (
                              <tr key={e.id}>
                                <td className="code">{e.case_ref}</td>
                                <td><b>{e.event_type}</b><div className="tiny muted">{e.note}</div></td>
                                <td>{e.emirate || '—'}</td>
                                <td className="tiny muted">{fdate(e.created_at)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </Card>
                  </div>
                </>
              )}
            </div>
          )}

          {/* ================================================================
              MODULE 5: 7-EMIRATE FLEET & FIELD RUNNER GPS DISPATCH
             ================================================================ */}
          {mod === 'fleet' && (
            <div className="col" style={{ gap: 20 }}>
              {flt.loading ? <Spinner /> : (
                <>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12 }}>
                    {(flt.data?.emirateGrid || []).map((em) => (
                      <Card key={em.emirate} style={{ padding: 14 }}>
                        <div className="row between">
                          <b style={{ fontSize: 14 }}>{em.emirate}</b>
                          <MapPin size={14} color="#0B877D" />
                        </div>
                        <div className="tiny muted mt">{em.runners} runner(s) · {em.open_tasks} pickup/drop tasks</div>
                        <div className="tiny" style={{ color: '#09565A', fontWeight: 700 }}>{em.counter_runs} active counter run(s)</div>
                      </Card>
                    ))}
                  </div>

                  <div className="grid g2" style={{ gap: 18 }}>
                    {(flt.data?.agents || []).map((a) => (
                      <Card key={a.id}>
                        <div className="row between mb">
                          <div>
                            <h3 style={{ margin: 0 }}>{a.name}</h3>
                            <div className="tiny muted">{a.vehicle} · {a.phone} · Emirates: {a.emirates.join(', ')}</div>
                          </div>
                          <Badge kind="green">{a.open_tasks.length} / {a.capacity_per_day} capacity</Badge>
                        </div>
                        {a.open_tasks.length === 0 ? (
                          <div className="tiny muted">Available for immediate 7-Emirate dispatch.</div>
                        ) : (
                          <div className="col" style={{ gap: 6 }}>
                            {a.open_tasks.map((tk) => (
                              <div key={tk.id} className="row between tiny" style={{ padding: '7px 10px', background: '#F8FAFC', borderRadius: 8 }}>
                                <span><b className="code">{tk.ref}</b> · {tk.title}</span>
                                <Badge kind="blue">{tk.emirate || 'UAE'}</Badge>
                              </div>
                            ))}
                          </div>
                        )}
                      </Card>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* ================================================================
              MODULE 6: CBUAE SPLIT-ESCROW & FTA 5% VAT TREASURY
             ================================================================ */}
          {mod === 'treasury' && (
            <div className="col" style={{ gap: 20 }}>
              {trs.loading ? <Spinner /> : trs.data && (
                <>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 14 }}>
                    <Card>
                      <div className="tiny muted">RECOGNISED SERVICE REVENUE</div>
                      <div style={{ fontSize: 24, fontWeight: 800, color: '#0B877D', fontVariantNumeric: 'tabular-nums' }}>AED {Number(trs.data.live.completed_revenue || 0).toLocaleString()}</div>
                      <div className="tiny muted">IFRS-net service fees only</div>
                    </Card>
                    <Card>
                      <div className="tiny muted">DEFERRED CLIENT FEES (ESCROW)</div>
                      <div style={{ fontSize: 24, fontWeight: 800, color: '#1B4FD8', fontVariantNumeric: 'tabular-nums' }}>AED {Number(trs.data.live.deposits_deferred || 0).toLocaleString()}</div>
                      <div className="tiny muted">CBUAE Circular 15/2021 milestone hold</div>
                    </Card>
                    <Card>
                      <div className="tiny muted">PASS-THROUGH AUTHORITY PAYABLE</div>
                      <div style={{ fontSize: 24, fontWeight: 800, color: '#0F2544', fontVariantNumeric: 'tabular-nums' }}>AED {Number(trs.data.live.pass_through?.authority_payable || 0).toLocaleString()}</div>
                      <div className="tiny muted">0% Emirattest markup</div>
                    </Card>
                    <Card>
                      <div className="tiny muted">FTA 5% UAE VAT PAYABLE</div>
                      <div style={{ fontSize: 24, fontWeight: 800, color: '#B91C1C', fontVariantNumeric: 'tabular-nums' }}>AED {Number(trs.data.live.vat_payable || 0).toLocaleString()}</div>
                      <div className="tiny muted">Decree-Law No. 8 of 2017</div>
                    </Card>
                  </div>

                  <div className="grid g2" style={{ gap: 20, alignItems: 'start' }}>
                    <Card>
                      <h3 style={{ marginTop: 0 }}>Vetted Provider Split Settlements</h3>
                      <div className="tablewrap">
                        <table>
                          <thead><tr><th>Provider</th><th>Case</th><th className="num">Amount</th><th>Status</th></tr></thead>
                          <tbody>
                            {(trs.data.settlements || []).map((s) => (
                              <tr key={s.id}>
                                <td><b>{s.provider}</b></td>
                                <td className="code">{s.ref || '—'}</td>
                                <td className="num">AED {s.amount}</td>
                                <td><Badge kind={s.status === 'paid' ? 'green' : 'amber'}>{s.status}</Badge></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </Card>

                    <Card>
                      <h3 style={{ marginTop: 0 }}>B2B Corporate Invoices & Consumer Refunds</h3>
                      <div className="tablewrap">
                        <table>
                          <thead><tr><th>Invoice</th><th>Organisation</th><th className="num">Total</th><th>Status</th></tr></thead>
                          <tbody>
                            {(trs.data.invoices || []).map((i) => (
                              <tr key={i.id}>
                                <td className="code">{i.number}</td>
                                <td>{i.org_name || 'Direct'}</td>
                                <td className="num">AED {i.total}</td>
                                <td><Badge kind={i.status === 'paid' ? 'green' : 'amber'}>{i.status}</Badge></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </Card>
                  </div>
                </>
              )}
            </div>
          )}

          {/* ================================================================
              MODULE 7: CORPORATE B2B, TYPING CENTRES & WHATSAPP CRM
             ================================================================ */}
          {mod === 'crm' && (
            <div className="col" style={{ gap: 20 }}>
              {crm.loading ? <Spinner /> : crm.data && (
                <div className="grid g2" style={{ gap: 20, alignItems: 'start' }}>
                  <Card>
                    <h3 style={{ marginTop: 0 }}>Corporate B2B Accounts & Typing Centres</h3>
                    <div className="tablewrap">
                      <table>
                        <thead><tr><th>Organisation</th><th>Type</th><th className="num">Team</th><th className="num">Cases</th><th className="num">Credit Limit</th></tr></thead>
                        <tbody>
                          {(crm.data.orgs || []).map((o) => (
                            <tr key={o.id}>
                              <td><b>{o.name}</b><div className="tiny muted">{o.trade_license || 'UAE Entity'}</div></td>
                              <td><Badge>{o.kind}</Badge></td>
                              <td className="num">{o.members}</td>
                              <td className="num">{o.case_count}</td>
                              <td className="num">AED {o.credit_limit}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </Card>

                  <div className="col" style={{ gap: 16 }}>
                    <Card>
                      <h3 style={{ marginTop: 0 }}>Omnichannel WhatsApp Queue</h3>
                      <div className="tablewrap">
                        <table>
                          <thead><tr><th>Contact</th><th>WhatsApp</th><th>Lang</th><th>Queue</th></tr></thead>
                          <tbody>
                            {(crm.data.whatsapp_chats || []).slice(0, 8).map((w) => (
                              <tr key={w.id}>
                                <td><b>{w.name || 'Visitor'}</b></td>
                                <td className="code tiny">{w.wa_id}</td>
                                <td>{w.lang?.toUpperCase()}</td>
                                <td><Badge kind={w.handoff ? 'amber' : 'green'}>{w.handoff ? 'Human Handoff' : 'Bot Active'}</Badge></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </Card>

                    <Card>
                      <h3 style={{ marginTop: 0 }}>4-Hour SLA Callbacks</h3>
                      <div className="col" style={{ gap: 6 }}>
                        {(crm.data.callbacks || []).slice(0, 6).map((cb) => (
                          <div key={cb.id} className="row between tiny" style={{ padding: '7px 10px', background: '#F8FAFC', borderRadius: 8 }}>
                            <span><b>{cb.name}</b> ({cb.phone}) — {cb.topic}</span>
                            <Badge kind={cb.status === 'open' ? 'amber' : 'green'}>{cb.status}</Badge>
                          </div>
                        ))}
                      </div>
                    </Card>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ================================================================
              MODULE 8: UAE LEGAL, PDPL 45/2021 & 5-GATE PARTNER COMPLIANCE
             ================================================================ */}
          {mod === 'compliance' && (
            <div className="col" style={{ gap: 20 }}>
              {cmp.loading ? <Spinner /> : cmp.data && (
                <>
                  <Card>
                    <h3 style={{ marginTop: 0 }}>5-Gate Vetted Clearing & Translation Partners (Live SLA Scorecards)</h3>
                    <div className="tablewrap">
                      <table>
                        <thead><tr><th>Partner</th><th>Trade Licence</th><th>Coverage</th><th className="num">On-Time</th><th className="num">Rating</th><th>Status</th></tr></thead>
                        <tbody>
                          {(cmp.data.partners || []).map((p) => (
                            <tr key={p.id}>
                              <td><b>{p.name}</b>{p.sponsored && <> <Badge kind="amber">Sponsored</Badge></>}</td>
                              <td className="code tiny">{p.license_no}</td>
                              <td className="tiny">{(p.emirates || []).slice(0, 3).join(', ')}</td>
                              <td className="num"><b>{p.metrics?.on_time_pct ?? 95}%</b></td>
                              <td className="num">{p.metrics?.rating ?? 4.8}★</td>
                              <td><Badge kind="green">{p.status}</Badge></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </Card>

                  <div className="grid g2" style={{ gap: 20 }}>
                    <Card>
                      <h3 style={{ marginTop: 0 }}>UAE PDPL Data Subject Requests (DSRs)</h3>
                      {(cmp.data.dsrs || []).length === 0 ? (
                        <div className="small muted">No pending UAE PDPL access/erasure requests.</div>
                      ) : (
                        <div className="tablewrap">
                          <table>
                            <thead><tr><th>Applicant</th><th>Kind</th><th>Status</th></tr></thead>
                            <tbody>
                              {cmp.data.dsrs.map((d) => (
                                <tr key={d.id}><td>{d.name}<div className="tiny muted">{d.email}</div></td><td>{d.kind}</td><td><Badge kind={d.status === 'open' ? 'amber' : 'green'}>{d.status}</Badge></td></tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </Card>

                    <Card>
                      <h3 style={{ marginTop: 0 }}>90-Day PCC / Visa / Passport Expiry Radar</h3>
                      <div className="tablewrap">
                        <table>
                          <thead><tr><th>Holder</th><th>Document</th><th>Expiry Date</th></tr></thead>
                          <tbody>
                            {(cmp.data.expiry_watch || []).slice(0, 8).map((e) => (
                              <tr key={e.id}><td>{e.holder_name}</td><td>{e.doc_label}</td><td className="code">{e.expiry_date}</td></tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </Card>
                  </div>
                </>
              )}
            </div>
          )}

          {/* ================================================================
              MODULE 9: STAFF ROSTER & LIVE GPS / HQ SHIFT ATTENDANCE
             ================================================================ */}
          {mod === 'team' && (
            <div className="grid g2" style={{ gridTemplateColumns: '1.3fr 1fr', gap: 20, alignItems: 'start' }}>
              <Card>
                <h3 style={{ marginTop: 0 }}>Live UAE Shift Attendance & Field Check-Ins</h3>
                {tm.loading ? <Spinner /> : (
                  <div className="tablewrap">
                    <table>
                      <thead><tr><th>Staff / Runner</th><th>Role</th><th>Location & Mode</th><th>Check-In</th></tr></thead>
                      <tbody>
                        {(tm.data?.attendance || []).map((a) => (
                          <tr key={a.id}>
                            <td><b>{a.staff_name}</b><div className="tiny muted">{a.note}</div></td>
                            <td><Badge>{a.role}</Badge></td>
                            <td>{a.emirate} · <span className="code tiny">{a.mode}</span></td>
                            <td className="tiny muted">{fdate(a.check_in_at)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </Card>

              <div className="col" style={{ gap: 16 }}>
                <Card style={{ borderColor: '#8DD9D2', background: '#F7FCFB' }}>
                  <h3 style={{ marginTop: 0 }}>Record My Shift / GPS Check-In</h3>
                  <div className="grid g2">
                    <div className="field">
                      <label>Current Emirate</label>
                      <Select value={checkinEmirate} onChange={(e) => setCheckinEmirate(e.target.value)}>
                        {['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Ras Al Khaimah', 'Fujairah', 'Umm Al Quwain'].map((em) => <option key={em}>{em}</option>)}
                      </Select>
                    </div>
                    <div className="field">
                      <label>Work Mode</label>
                      <Select value={checkinMode} onChange={(e) => setCheckinMode(e.target.value)}>
                        <option value="dubai_hq">Dubai Operations Desk</option>
                        <option value="field_gps">Field Runner GPS</option>
                        <option value="embassy_counter">Embassy / MOFA Counter</option>
                        <option value="remote">Remote Desk</option>
                      </Select>
                    </div>
                  </div>
                  <button type="button" data-testid="os-checkin-btn" className="btn" style={{ width: '100%' }} disabled={busy} onClick={doCheckIn}>
                    <CheckCircle2 size={15} /> Log Verified Shift Check-In
                  </button>
                </Card>

                <Card>
                  <h3 style={{ marginTop: 0 }}>Authorised Emirattest Roster</h3>
                  <div className="col" style={{ gap: 7 }}>
                    {(tm.data?.staff || []).map((s) => (
                      <div key={s.id} className="row between tiny" style={{ padding: '7px 10px', background: '#F8FAFC', borderRadius: 8 }}>
                        <div><b>{s.name}</b><div className="muted">{s.email}</div></div>
                        <Badge kind={s.role === 'admin' ? 'green' : 'blue'}>{s.role}</Badge>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
