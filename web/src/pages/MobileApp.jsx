import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight, BadgeCheck, BookOpen, Briefcase, Camera, CheckCircle2, Download, FileText,
  Lock, MapPin, MessageCircle, Printer, ScanLine, ShieldCheck, Smartphone, Stamp, Truck, UserCheck
} from 'lucide-react';
import { patch, post } from '../api.js';
import { useAuth } from '../auth.jsx';
import { Badge, Btn, Card, Alert, Spinner, useAction, useApi, useToast } from '../ui.jsx';
import { AnimatedNumber, CustomSelect, SegmentedControl, SpringToggle } from '../components/ui21st.jsx';
import { StoreDownloadBadges } from '../components/AppStoreBadges.jsx';

export function MobileApp() {
  const nav = useNavigate();
  const toast = useToast();
  const { user } = useAuth();
  const isStaffUser = ['admin', 'ops', 'support', 'finance', 'agent', 'provider'].includes(user?.role);

  const [appMode, setAppMode] = useState('client'); // 'client' | 'staff'
  const [activeMobileTab, setActiveMobileTab] = useState('scan'); // client: scan | quotes | whatsapp ; staff: runs | pickups | checkin
  const [originCountry, setOriginCountry] = useState('India');
  const [destinationCountry, setDestinationCountry] = useState('United Arab Emirates');
  const [docType, setDocType] = useState('educational');
  const [emirate, setEmirate] = useState('Dubai');
  const [hasQrCode, setHasQrCode] = useState(false);
  const [requirementText, setRequirementText] = useState('University degree attestation for UAE employment visa in Dubai');
  const [fileInfo, setFileInfo] = useState({ name: 'Sample_Degree_Scan.pdf', mime: 'application/pdf', base64: btoa('%PDF-1.4\n% Ephemeral Safe Vault Frame - Wiped Immediately\n%%EOF') });
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [decision, setDecision] = useState(null); // null | 'educational' | 'proceed'
  const [selectedProvider, setSelectedProvider] = useState('direct');
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [staffTick, setStaffTick] = useState(0);
  const [runAct, busyAct] = useAction();

  // Live Staff Cockpit API (only called when authenticated as Staff/Agent/Provider and Staff mode selected)
  const staffData = useApi(appMode === 'staff' && isStaffUser ? `/api/os/mobile-staff?_r=${staffTick}` : null, [appMode, isStaffUser, staffTick]);

  useEffect(() => {
    const onPrompt = (e) => { e.preventDefault(); setDeferredPrompt(e); };
    window.addEventListener('beforeinstallprompt', onPrompt);
    return () => window.removeEventListener('beforeinstallprompt', onPrompt);
  }, []);

  const installPwa = async () => {
    if (!deferredPrompt) return toast('On iOS Safari: tap Share → "Add to Home Screen". On Android Chrome: menu → "Install App".', 'info');
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
  };

  const switchMode = (next) => {
    setAppMode(next);
    setActiveMobileTab(next === 'staff' ? 'runs' : 'scan');
  };

  const onFilePick = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      const b64 = String(reader.result || '').split(',').pop() || '';
      setFileInfo({ name: f.name, mime: f.type || 'application/octet-stream', base64: b64 });
      toast(`Loaded "${f.name}" in browser RAM only — ready for encrypted zero-storage scan.`, 'good');
    };
    reader.readAsDataURL(f);
  };

  const runZeroStorageScan = async (e) => {
    e?.preventDefault();
    setScanning(true);
    setDecision(null);
    try {
      const r = await post('/api/public/ephemeral-scan', {
        fileBase64: fileInfo.base64,
        filename: fileInfo.name,
        mime: fileInfo.mime,
        originCountry,
        destinationCountry,
        docType,
        emirate,
        hasQrCode,
        requirementText,
      });
      setResult(r.scan);
      setActiveMobileTab('quotes');
      toast('Scan complete — certificate encrypted in RAM & wiped to 0 bytes.', 'good');
    } catch (err) {
      toast(err.message || 'Scan failed', 'bad');
    } finally {
      setScanning(false);
    }
  };

  const chooseEducational = () => {
    setDecision('educational');
    setFileInfo({ name: 'Wiped (0 bytes in RAM)', mime: '', base64: '' });
    toast('Educational / DIY Mode active — zero certificate stored, zero charge.', 'good');
  };

  const advanceStaffRun = async (runId, curStatus) => {
    const next = curStatus === 'scheduled' ? 'dispatched' : curStatus === 'dispatched' ? 'in_progress' : 'completed';
    const r = await runAct(() => patch(`/api/os/counters/${runId}`, { status: next }), { ok: `Counter run updated → ${next}` });
    if (r) setStaffTick((x) => x + 1);
  };

  const staffCheckIn = async () => {
    const r = await runAct(() => post('/api/os/attendance/checkin', {
      emirate,
      mode: user?.role === 'agent' ? 'field_gps' : 'embassy_counter',
      note: `Mobile App GPS check-in (${emirate})`,
    }), { ok: `GPS Shift Check-In logged (${emirate})` });
    if (r) setStaffTick((x) => x + 1);
  };

  return (
    <div className="wrap section">
      <div className="mobile-hero-header mb">
        <div>
          <h2 style={{ fontSize: 'clamp(20px, 2.5vw, 28px)', letterSpacing: '-0.025em', marginBottom: 6 }}>
            Scan your certificate privately — 0 bytes saved.
          </h2>
          <p className="muted small" style={{ maxWidth: 640, margin: 0 }}>
            Files are encrypted in volatile <b>AES-256-GCM RAM</b>, checked for exact steps &amp; <b>1. Fixed Govt + 2. AED 39 Platform</b> pricing, and wiped immediately.
          </p>
        </div>
        <div className="mobile-hero-controls">
          <SegmentedControl
            ariaLabel="Switch Mobile App Persona"
            value={appMode}
            onChange={switchMode}
            options={[
              { value: 'client', label: 'Client Safe Vault' },
              { value: 'staff', label: 'Staff & Runner' },
            ]}
          />
          <StoreDownloadBadges variant="light" compact />
          <div className="row gap-s">
            <button type="button" className="btn secondary sm" onClick={installPwa}>
              <Download size={14} /> Add PWA
            </button>
            <Btn to="/whatsapp-demo" size="sm"><MessageCircle size={15} /> WhatsApp Desk ↗</Btn>
          </div>
        </div>
      </div>

      {/* Main Responsive Mobile App + Desktop Command Layout */}
      <div className="mobile-app-layout">
        {/* LEFT: Interactive Mobile Safe Scan & Staff Cockpit */}
        <div className="mobile-device-frame">
          {/* Framer Frosted Mobile Top Bar (100% Matching Native Android v2.1.0) */}
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.92)',
              backdropFilter: 'blur(12px)',
              color: '#0F2544',
              padding: '12px 14px',
              borderBottom: '1px solid #D8E6F3',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
            }}
          >
            <div className="row gap-s" style={{ flexWrap: 'nowrap', minWidth: 0, flex: 1 }}>
              <img src="/brand/logo-mark.png" alt="emirattest" style={{ width: 28, height: 28, borderRadius: 8, background: '#fff', border: '1px solid #CFE3F5', padding: 3, flexShrink: 0 }} />
              <div style={{ minWidth: 0 }}>
                <b style={{ fontSize: 13.5, display: 'block', lineHeight: 1.15, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: '#0F2544' }}>
                  {appMode === 'staff' ? 'emirattest PRO' : 'emirattest.com'}
                </b>
                <span style={{ fontSize: 10.5, color: '#0B877D', fontWeight: 700, display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  Android v2.1.0 · Dubai Direct · 0% Markup
                </span>
              </div>
            </div>
            <span className="badge" style={{ background: '#ECFEFC', color: '#0B877D', borderColor: '#99F6E4', fontSize: 10, flexShrink: 0 }}>
              {appMode === 'staff' ? (isStaffUser ? `${user.role.toUpperCase()}` : 'STAFF') : <><Lock size={10} /> 0 Bytes</>}
            </span>
          </div>

          {/* Mobile Screen Body */}
          <div style={{ padding: 16, flex: 1, overflowY: 'auto' }}>
            {/* ================= CLIENT MOBILE MODE ================= */}
            {appMode === 'client' && activeMobileTab === 'scan' && (
              <form onSubmit={runZeroStorageScan} className="col" style={{ gap: 12 }}>
                <div
                  style={{
                    background: '#0F2544',
                    color: '#fff',
                    borderRadius: 14,
                    padding: 16,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <div className="row between" style={{ marginBottom: 8 }}>
                    <span className="badge" style={{ background: 'rgba(94,234,212,.14)', color: '#5EEAD4', borderColor: 'rgba(94,234,212,.28)', fontSize: 10 }}>
                      AES-256-GCM EPHEMERAL RAM
                    </span>
                    <span style={{ fontSize: 10, color: '#94A3B8' }}>{scanning ? 'Verifying in RAM…' : 'No Disk Storage'}</span>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>Scan Certificate (Camera or File)</div>
                  <div style={{ fontSize: 11.5, color: '#CBD5E1', marginBottom: 12 }}>
                    Active buffer: <span style={{ color: '#5EEAD4', fontFamily: 'var(--em-font-mono)' }}>{fileInfo.name}</span>
                  </div>
                  <div className="row gap-s">
                    <label className="btn sm" style={{ flex: 1, cursor: 'pointer' }}>
                      <Camera size={14} /> Camera / Upload
                      <input type="file" hidden accept=".pdf,.png,.jpg,.jpeg,.webp" capture="environment" onChange={onFilePick} />
                    </label>
                    <button
                      type="button"
                      className="btn glass sm"
                      onClick={() => setFileInfo({ name: 'Sample_Degree_Scan.pdf', mime: 'application/pdf', base64: btoa('%PDF-1.4\n% Ephemeral Frame\n%%EOF') })}
                    >
                      Sample PDF
                    </button>
                  </div>
                </div>

                <CustomSelect
                  id="mob-orig"
                  label="Issuing Country (18 Countries)"
                  value={originCountry}
                  onChange={setOriginCountry}
                  options={[
                    'India', 'United Kingdom', 'United States', 'Philippines', 'Pakistan',
                    'Canada', 'Australia', 'Germany', 'France', 'Spain', 'Italy', 'Denmark',
                    'Singapore', 'Russia', 'Egypt', 'Lebanon', 'South Africa', 'United Arab Emirates'
                  ]}
                />
                <div className="grid g2">
                  <CustomSelect
                    id="mob-dest"
                    label="Use Destination"
                    value={destinationCountry}
                    onChange={setDestinationCountry}
                    options={['United Arab Emirates', 'United Kingdom', 'United States', 'European Union', 'Saudi Arabia', 'Oman', 'Bahrain', 'Qatar', 'Kuwait', 'Canada', 'Australia']}
                  />
                  <CustomSelect
                    id="mob-em"
                    label="UAE Emirate"
                    value={emirate}
                    onChange={setEmirate}
                    options={['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Ras Al Khaimah', 'Fujairah', 'Umm Al Quwain']}
                  />
                </div>
                <CustomSelect
                  id="mob-dt"
                  label="Document Type"
                  value={docType}
                  onChange={setDocType}
                  options={[
                    { value: 'educational', label: 'Educational Degree / Diploma' },
                    { value: 'personal', label: 'Personal (Marriage / Birth / PCC)' },
                    { value: 'commercial', label: 'Corporate POA / Contract (AED 2,000 MOFA) · eDAS Inv AED 150' },
                    { value: 'translation', label: 'MOJ Certified Legal Translation (from AED 29/page)' },
                    { value: 'pro', label: 'PRO / Emirates ID / Golden Visa' },
                  ]}
                />
                <div className="field" style={{ marginBottom: 0 }}>
                  <label htmlFor="mob-req" style={{ fontSize: 12 }}>Describe your requirement</label>
                  <textarea
                    id="mob-req"
                    className="input"
                    style={{ minHeight: 62, fontSize: 12.5 }}
                    value={requirementText}
                    onChange={(e) => setRequirementText(e.target.value)}
                    placeholder="e.g. Need degree attested for Dubai employment visa, or just checking steps..."
                  />
                </div>
                <SpringToggle checked={hasQrCode} onChange={setHasQrCode} label="Certificate has digital QR code" />

                <button type="submit" data-testid="mobile-safe-scan-btn" className="btn" style={{ width: '100%' }} disabled={scanning}>
                  <ScanLine size={16} /> {scanning ? 'Encrypting in RAM & Wiping…' : 'Safe Scan & Compare Quotes ↗'}
                </button>
              </form>
            )}

            {appMode === 'client' && activeMobileTab === 'quotes' && (
              <div className="col" style={{ gap: 12 }}>
                {!result ? (
                  <div className="empty">
                    <p className="small muted">Run a Zero-Storage Safe Scan first to inspect steps and live quotes.</p>
                    <button type="button" className="btn sm" onClick={() => setActiveMobileTab('scan')}>Open Safe Scanner</button>
                  </div>
                ) : (
                  <>
                    <div style={{ background: '#F0FDFA', border: '1px solid #99F6E4', borderRadius: 12, padding: 12 }}>
                      <div className="row between">
                        <b style={{ fontSize: 12, color: '#09565A', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                          <ShieldCheck size={15} /> Zero-Storage Wipe Verified
                        </b>
                        <span className="badge green">0 B Stored</span>
                      </div>
                      <div className="tiny muted mt" style={{ fontFamily: 'var(--em-font-mono)' }}>
                        Wiped: {result.vault_receipt.bytes_zeroed} B · Proof: {result.vault_receipt.wipe_proof_sha256.slice(0, 14)}…
                      </div>
                    </div>

                    <div className="card flat" style={{ padding: 12 }}>
                      <b style={{ fontSize: 13 }}>Exact Steps ({result.requirement.origin_country} → {result.requirement.destination_country})</b>
                      <div className="col mt" style={{ gap: 6 }}>
                        {result.exact_steps.map((st) => (
                          <div key={st.step} className="row between tiny" style={{ borderBottom: '1px solid var(--em-border)', paddingBottom: 5 }}>
                            <span><b>{st.step}.</b> {st.title}</span>
                            <span className="muted">{st.est_days}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="card flat" style={{ padding: 12, borderColor: '#0B877D' }}>
                      <div className="row between">
                        <b style={{ fontSize: 13 }}>{result.quotes.emirattest_direct.provider_name}</b>
                        <b style={{ color: '#0B877D' }}>AED {result.quotes.emirattest_direct.total_aed}</b>
                      </div>
                      <div className="tiny muted mt">
                        <b>1. Fixed Govt:</b> AED {result.quotes.emirattest_direct.official_authority_charges_aed} · <b>2. Platform + VAT:</b> AED {(Number(result.quotes.emirattest_direct.service_charge_aed || 0) + Number(result.quotes.emirattest_direct.vat_5pct_aed || 0)).toFixed(2)} · <i>3. Optional pickup if requested: AED {result.quotes.emirattest_direct.courier_two_way_aed}</i>
                      </div>
                    </div>

                    {result.quotes.registered_agents.slice(0, 2).map((ag) => (
                      <div key={ag.provider_id} className="card flat" style={{ padding: 12 }}>
                        <div className="row between">
                          <b style={{ fontSize: 13 }}>{ag.provider_name}</b>
                          <b>AED {ag.total_aed}</b>
                        </div>
                        <div className="tiny muted mt">
                          1. Govt AED {ag.official_authority_charges_aed} · 2. Agent/Platform + VAT AED {(Number(ag.agent_service_charge_aed || 0) + Number(ag.platform_charge_aed || 0) + Number(ag.vat_5pct_aed || 0)).toFixed(2)} · <i>3. Optional pickup AED {ag.courier_two_way_aed}</i>
                        </div>
                      </div>
                    ))}

                    <div className="row gap-s">
                      <button type="button" className="btn secondary sm" style={{ flex: 1 }} onClick={chooseEducational}>
                        <BookOpen size={14} /> Educational Only
                      </button>
                      <button type="button" className="btn sm" style={{ flex: 1 }} onClick={() => nav(result.user_choices.proceed_mode.start_url)}>
                        Proceed <ArrowRight size={14} />
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}

            {appMode === 'client' && activeMobileTab === 'whatsapp' && (
              <div className="col" style={{ gap: 12 }}>
                <Card className="flat">
                  <h4 style={{ marginBottom: 6 }}>WhatsApp Zero-Storage Safe Scan (Menu 8)</h4>
                  <p className="tiny muted">Send <b>8</b> or <b>safe scan</b> to our bilingual English/Arabic WhatsApp bot. Attach a photo or type your requirement — it encrypts in RAM, wipes to 0 bytes, returns exact steps + Emirattest &amp; registered agent prices, and lets you reply <b>EDU</b> (educational only) or <b>PROCEED</b>.</p>
                  <Btn to="/whatsapp-demo" size="sm" style={{ width: '100%' }}>Open Bilingual WhatsApp Assistant ↗</Btn>
                </Card>
                <Card className="flat">
                  <h4 style={{ marginBottom: 6 }}>Native Android APK v2.0.0 &amp; iStore Coming Soon</h4>
                  <p className="tiny muted">Official signed Android APK (<span className="code">com.emirattest.app</span>, 1.82 MB) available now with real flags for 18 countries, 1 + 2 fee checker &amp; zero-storage Safe Scan. Apple App Store (iStore) coming soon.</p>
                </Card>
              </div>
            )}

            {/* ================= STAFF & PRO FIELD RUNNER MODE ================= */}
            {appMode === 'staff' && (
              <div className="col" style={{ gap: 12 }}>
                {!isStaffUser ? (
                  <Card className="flat" style={{ textAlign: 'center', padding: 20 }}>
                    <Lock size={28} color="#0B877D" style={{ marginBottom: 8 }} />
                    <h4 style={{ marginBottom: 6 }}>Emirattest Staff &amp; Field Runner Sign-In</h4>
                    <p className="tiny muted">
                      Operational pickup manifests, sealed pouch IDs, embassy counter queues and GPS shift attendance are strictly restricted to authenticated Emirattest staff, field runners, and vetted partners.
                    </p>
                    <Btn to="/login" state={{ from: '/mobile' }} size="sm" style={{ width: '100%' }}>
                      Sign In to Staff Mobile Cockpit →
                    </Btn>
                  </Card>
                ) : staffData.loading ? (
                  <Spinner />
                ) : (
                  <>
                    {activeMobileTab === 'runs' && (
                      <div className="col" style={{ gap: 10 }}>
                        <div className="row between">
                          <b style={{ fontSize: 13 }}>Active Counter Runs</b>
                          <Badge kind="green">{(staffData.data?.counter_runs || []).length}</Badge>
                        </div>
                        {(staffData.data?.counter_runs || []).map((r) => (
                          <div key={r.id} className="card flat" style={{ padding: 11 }}>
                            <div className="row between">
                              <b className="code" style={{ fontSize: 12 }}>{r.run_code}</b>
                              <Badge kind={r.status === 'in_progress' ? 'blue' : 'amber'}>{r.status}</Badge>
                            </div>
                            <div style={{ fontSize: 12.5, fontWeight: 700, marginTop: 3 }}>{r.authority_counter}</div>
                            <div className="tiny muted">{r.seal_bag_no} · {r.doc_count} docs · Float AED {r.official_float_aed}</div>
                            <button
                              type="button"
                              className="btn ghost sm mt"
                              style={{ width: '100%', fontSize: 11.5 }}
                              disabled={busyAct}
                              onClick={() => advanceStaffRun(r.id, r.status)}
                            >
                              Advance Status →
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeMobileTab === 'pickups' && (
                      <div className="col" style={{ gap: 10 }}>
                        <div className="row between">
                          <b style={{ fontSize: 13 }}>Assigned Sealed Pickups / Drops</b>
                          <Badge kind="blue">{(staffData.data?.tasks || []).length}</Badge>
                        </div>
                        {(staffData.data?.tasks || []).slice(0, 6).map((tk) => (
                          <div key={tk.id} className="card flat" style={{ padding: 11 }}>
                            <div className="row between">
                              <b className="code" style={{ fontSize: 12 }}>{tk.ref}</b>
                              <Badge kind="green">{tk.emirate || tk.pickup_emirate || 'UAE'}</Badge>
                            </div>
                            <div style={{ fontSize: 12.5, fontWeight: 700, marginTop: 3 }}>{tk.title}</div>
                            <div className="tiny muted">{tk.case_title}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeMobileTab === 'checkin' && (
                      <div className="col" style={{ gap: 10 }}>
                        <Card className="flat tint" style={{ padding: 14 }}>
                          <b style={{ fontSize: 13 }}>Live GPS &amp; Counter Shift Check-In</b>
                          <p className="tiny muted mt">Log active UAE Emirate location directly into Emirattest OS attendance ledger.</p>
                          <CustomSelect
                            id="staff-mob-em"
                            label="Active Emirate"
                            value={emirate}
                            onChange={setEmirate}
                            options={['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Ras Al Khaimah', 'Fujairah', 'Umm Al Quwain']}
                          />
                          <button type="button" className="btn sm mt" style={{ width: '100%' }} disabled={busyAct} onClick={staffCheckIn}>
                            <MapPin size={14} /> Check In Now
                          </button>
                        </Card>
                        <Btn to="/os" kind="secondary" size="sm" style={{ width: '100%' }}>Open Full Emirattest OS Desktop →</Btn>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </div>

          {/* Framer Floating Pill Bottom Dock (100% Matching Native Android v2.1.0) */}
          <div style={{ padding: '8px 10px 10px', background: 'rgba(244, 250, 255, 0.92)', borderTop: '1px solid #D8E6F3' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4, padding: 5, borderRadius: 16, background: '#FFFFFF', border: '1px solid #CFE3F5', boxShadow: '0 6px 18px rgba(15, 37, 68, 0.08)' }}>
              {(appMode === 'client'
                ? [['scan', 'Safe Scan', ScanLine], ['quotes', 'Steps & Costs', FileText], ['whatsapp', 'WhatsApp', MessageCircle]]
                : [['runs', 'Counter Runs', Stamp], ['pickups', 'Pickups', Truck], ['checkin', 'GPS Shift', UserCheck]]
              ).map(([k, lbl, Ic]) => {
                const isAct = activeMobileTab === k;
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setActiveMobileTab(k)}
                    style={{
                      border: 0,
                      borderRadius: 12,
                      background: isAct ? '#0F2544' : 'transparent',
                      padding: '8px 6px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 3,
                      fontSize: 11,
                      fontWeight: 700,
                      color: isAct ? '#FFFFFF' : '#475569',
                      cursor: 'pointer',
                      transition: 'background 0.16s, color 0.16s',
                    }}
                  >
                    <Ic size={17} color={isAct ? '#2DD4BF' : '#64748B'} />
                    {lbl}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT: Full Detailed Breakdown — Client Safe Scan Results OR Staff Field Overview */}
        <div className="col" style={{ gap: 20, minWidth: 0 }}>
          {appMode === 'staff' ? (
            <Card style={{ padding: 28 }}>
              <img src="/images/handover-sealed-pouch.webp" alt="Emirattest field courier delivering sealed security pouch in Dubai" width="1350" height="900" loading="lazy" decoding="async" className="editorial-feature-photo mb" style={{ height: 210 }} />
              <span className="eyebrow" style={{ marginBottom: 6 }}>EMIRATTEST STAFF, PRO &amp; FIELD RUNNER MOBILE APP</span>
              <h2>Native iOS &amp; Android Companion to Emirattest OS</h2>
              <p className="muted small">
                Built for Dubai, Abu Dhabi &amp; Northern Emirates field runners, MOFA/Embassy PROs, Amer coordinators, and vetted clearing partners. Protected by role-based JWT &amp; session security — zero internal data is ever exposed to unauthenticated devices.
              </p>
              <div className="grid g2 mt" style={{ gap: 14 }}>
                {[
                  ['1. Tamper-Evident Pouch Scan & Handover', 'Verify bag seal IDs at doorstep collection and capture dual-party digital custody receipts directly to SQLite.'],
                  ['2. Live MOFA, Embassy & Amer Counter Manifests', 'View assigned counter runs, official government fee float allocation, and update status in real time from Al Twar or Abu Dhabi Embassies.'],
                  ['3. GPS Shift Attendance & 7-Emirate Capacity', 'Check in from HQ, embassy queues, or field routes with live visibility inside the Emirattest OS Executive Desk.'],
                  ['4. Instant Bilingual WhatsApp Handoff Queue', 'Respond to escalated human-handoff client chats with full case context and zero password/OTP solicitation.'],
                ].map(([h, p]) => (
                  <Card key={h} className="flat tint">
                    <h4 style={{ marginBottom: 6 }}>{h}</h4>
                    <p className="small muted" style={{ margin: 0 }}>{p}</p>
                  </Card>
                ))}
              </div>
              <div className="row gap-s mt2">
                {isStaffUser ? (
                  <Btn to="/os" size="lg">Open Full Emirattest OS Command Suite ↗</Btn>
                ) : (
                  <Btn to="/login" state={{ from: '/os' }} size="lg">Staff Sign In to Emirattest OS ↗</Btn>
                )}
                <button type="button" className="btn secondary lg" onClick={() => switchMode('client')}>
                  Switch to Client Safe Scan Mode
                </button>
              </div>
            </Card>
          ) : !result ? (
            <Card style={{ padding: 28 }}>
              <img src="/images/mobile-safe-scan.webp" alt="Hands scanning a certificate via smartphone on travertine desk" width="1200" height="800" loading="lazy" decoding="async" className="editorial-feature-photo mb" style={{ height: 220 }} />
              <h2>Zero certificate storage. Complete pricing transparency.</h2>
              <div className="grid g2 mt" style={{ gap: 14 }}>
                {[
                  ['1. Encrypted Ephemeral RAM Only', 'Your scanned file is encrypted with a one-time AES-256-GCM key in volatile RAM, analyzed for document format and route, and explicitly zero-filled before the HTTP response finishes. Zero bytes ever touch disk or SQLite.'],
                  ['2. Exact Process For Your Requirement', 'Specify your issuing country (18 supported countries), destination (UAE Diplomatic legalisation or Hague Apostille) and purpose to receive the exact authority sequence and direct official links.'],
                  ['3. emirattest.com Direct (AED 39) & Registered Agents', 'Compare side-by-side itemised costs from emirattest.com Direct AND registered clearing agents — separating 1. Fixed Exact Government Fees (0% markup) + 2. Platform Fee & 5% VAT, with 3. Optional Pickup & Delivery only if requested.'],
                  ['4. Educational / DIY OR Proceed Freely', 'Choose "Educational / DIY Purpose Only" to print your checklist and leave with zero account or payment — OR click "Proceed" with your preferred registered agent under CBUAE split-escrow.'],
                ].map(([h, p]) => (
                  <Card key={h} className="flat tint">
                    <h4 style={{ marginBottom: 6 }}>{h}</h4>
                    <p className="small muted" style={{ margin: 0 }}>{p}</p>
                  </Card>
                ))}
              </div>

              {/* Android APK & iStore Status Strip */}
              <div className="row between mt2" style={{ padding: '14px 16px', background: '#F3F8FE', borderRadius: 12, border: '1px solid #D8E6F3', gap: 12 }}>
                <div>
                  <b style={{ fontSize: 13.5, display: 'block' }}>Android APK v2.1.0 Available Now · Apple App Store (iStore) Coming Soon</b>
                  <span className="tiny muted">Official signed Kotlin Android app (<span className="code">com.emirattest.app</span>, 1.82 MB) with 18 real country flags, 1 + 2 fee checker &amp; zero-storage Safe Scan.</span>
                </div>
                <button type="button" className="btn lg" onClick={runZeroStorageScan} disabled={scanning}>
                  <ScanLine size={17} /> Run safe check
                </button>
              </div>
            </Card>
          ) : (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="col" style={{ gap: 20 }}>
              {/* 1. Zero-Storage Cryptographic Wipe Receipt */}
              <Card style={{ borderColor: '#8DD9D2', background: '#F0FBF9' }}>
                <div className="row between">
                  <div className="row gap-s">
                    <ShieldCheck size={22} color="#0B877D" />
                    <div>
                      <h3 style={{ margin: 0, fontSize: 18 }}>Zero-Storage Encrypted Wipe Certificate</h3>
                      <div className="tiny muted">{result.vault_receipt.encryption} · {result.vault_receipt.file_signature_check}</div>
                    </div>
                  </div>
                  <Badge kind="green">0 Bytes Stored on Disk / DB</Badge>
                </div>
                <p className="small mt" style={{ marginBottom: 10 }}>{result.vault_receipt.privacy_guarantee}</p>
                <div className="grid g3 wipe-stats-grid">
                  <div className="card flat" style={{ padding: 10 }}>
                    <div className="tiny muted">Certificate Stored</div>
                    <b style={{ color: '#0B877D' }}>FALSE (0 Writes)</b>
                  </div>
                  <div className="card flat" style={{ padding: 10 }}>
                    <div className="tiny muted">RAM Bytes Zeroed</div>
                    <b><AnimatedNumber value={result.vault_receipt.bytes_zeroed} suffix=" bytes" /></b>
                  </div>
                  <div className="card flat" style={{ padding: 10 }}>
                    <div className="tiny muted">Wipe Proof SHA-256</div>
                    <b style={{ fontFamily: 'var(--em-font-mono)', fontSize: 11 }}>{result.vault_receipt.wipe_proof_sha256.slice(0, 18)}…</b>
                  </div>
                </div>
              </Card>

              {/* 2. Exact Step-by-Step Process */}
              <Card>
                <div className="row between mb">
                  <div>
                    <span className="eyebrow" style={{ marginBottom: 4 }}>EXACT PROCESS FOR YOUR REQUIREMENT</span>
                    <h3 style={{ margin: 0 }}>{result.requirement.origin_country} → {result.requirement.destination_country} ({result.requirement.doc_type})</h3>
                  </div>
                  <Badge kind={result.digital_bridge.courier_required ? 'green' : 'blue'}>{result.digital_bridge.badge}</Badge>
                </div>
                <div className="stages">
                  {result.exact_steps.map((st) => (
                    <div key={st.step} className="stage">
                      <span className="n">{st.step}</span>
                      <div>
                        <b>{st.title}</b>
                        <div className="tiny muted">{st.authority} · Est. {st.est_days}</div>
                      </div>
                      <span className="badge green" style={{ fontFamily: 'var(--em-font-mono)' }}>
                        {st.official_fee_aed ? `Official ~AED ${st.official_fee_aed}` : 'Included / N/A'}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="tiny muted mt"><b>2026 Regulatory Note:</b> {result.requirement.regulatory_note}</p>
              </Card>

              {/* 3. Transparent Side-by-Side Cost Table: Us (Emirattest Direct) + Registered Agents */}
              <Card>
              <span className="eyebrow" style={{ marginBottom: 4 }}>1. FIXED GOVT + 2. PLATFORM · 3. OPTIONAL PICKUP</span>
              <h3>Compare Emirattest Direct (AED 39) &amp; Registered Agents</h3>
                <p className="tiny muted">{result.quotes.cost_transparency_note}</p>

                <div className="tablewrap mt">
                  <table>
                    <thead>
                      <tr>
                        <th>Provider / Desk</th>
                        <th className="num">Official Govt (0%)</th>
                        <th className="num">Service / Agent</th>
                        <th className="num">Platform Fee</th>
                        <th className="num">5% VAT</th>
                        <th className="num">Optional Pickup</th>
                        <th className="num">Total AED</th>
                        <th>Select</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ background: selectedProvider === 'direct' ? '#F0FDFA' : '#F8FAFC' }}>
                        <td>
                          <b>{result.quotes.emirattest_direct.provider_name}</b>
                          <div className="tiny"><Badge kind="green">Direct Desk · {result.quotes.emirattest_direct.on_time_pct}% on-time</Badge></div>
                        </td>
                        <td className="num">AED {result.quotes.emirattest_direct.official_authority_charges_aed}</td>
                        <td className="num">AED {result.quotes.emirattest_direct.service_charge_aed}</td>
                        <td className="num"><b>AED 0</b></td>
                        <td className="num">AED {result.quotes.emirattest_direct.vat_5pct_aed}</td>
                        <td className="num">AED {result.quotes.emirattest_direct.courier_two_way_aed}</td>
                        <td className="num"><b style={{ color: '#0B877D', fontSize: 15 }}>AED {result.quotes.emirattest_direct.total_aed}</b></td>
                        <td>
                          <button type="button" className={`btn sm ${selectedProvider === 'direct' ? '' : 'ghost'}`} onClick={() => setSelectedProvider('direct')}>
                            {selectedProvider === 'direct' ? 'Selected ✓' : 'Choose'}
                          </button>
                        </td>
                      </tr>

                      {result.quotes.registered_agents.map((ag) => (
                        <tr key={ag.provider_id} style={{ background: selectedProvider === ag.provider_id ? '#F0FDFA' : undefined }}>
                          <td>
                            <b>{ag.provider_name}</b>
                            <div className="tiny muted">
                              Licence {ag.license_no} · {ag.rating}★ · {ag.on_time_pct}% on-time
                              {ag.sponsored && <> · <Badge kind="amber">Sponsored</Badge></>}
                            </div>
                          </td>
                          <td className="num">AED {ag.official_authority_charges_aed}</td>
                          <td className="num">AED {ag.agent_service_charge_aed}</td>
                          <td className="num">AED {ag.platform_charge_aed}</td>
                          <td className="num">AED {ag.vat_5pct_aed}</td>
                          <td className="num">AED {ag.courier_two_way_aed}</td>
                          <td className="num"><b>AED {ag.total_aed}</b></td>
                          <td>
                            <button type="button" className={`btn sm ${selectedProvider === ag.provider_id ? '' : 'ghost'}`} onClick={() => setSelectedProvider(ag.provider_id)}>
                              {selectedProvider === ag.provider_id ? 'Selected ✓' : 'Choose'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* 4. Explicit User Decision Bar: Educational Purpose Only vs Proceed */}
                <div
                  className="row between mt2"
                  style={{
                    background: '#0F2544',
                    color: '#fff',
                    padding: '18px 20px',
                    borderRadius: 14,
                    gap: 14,
                  }}
                >
                  <div>
                    <b style={{ fontSize: 15, display: 'block' }}>Your Choice — Proceed or Keep Purely Educational</b>
                    <span className="tiny" style={{ color: '#CBD5E1' }}>
                      Nothing is charged or stored unless you explicitly proceed. Official DIY links remain 100% free.
                    </span>
                  </div>
                  <div className="row gap-s">
                    <button
                      type="button"
                      data-testid="educational-only-btn"
                      className="btn glass sm"
                      onClick={chooseEducational}
                    >
                      <BookOpen size={15} /> Keep for Educational Purpose Only (Free)
                    </button>
                    <button
                      type="button"
                      className="btn sm"
                      onClick={() => nav(result.user_choices.proceed_mode.start_url)}
                    >
                      Proceed With Selected Desk <ArrowRight size={15} />
                    </button>
                  </div>
                </div>

                <AnimatePresence>
                  {decision === 'educational' && (
                    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt">
                      <Alert kind="good">
                        <div className="row between">
                          <div>
                            <b><CheckCircle2 size={15} style={{ verticalAlign: -2 }} /> Educational / DIY Mode Confirmed — 0 Bytes Stored, AED 0 Charged</b>
                            <div className="tiny mt">
                              Official direct portal: {result.official_links.map((u) => <a key={u} href={u} target="_blank" rel="noreferrer">{u}</a>)}
                            </div>
                          </div>
                          <button type="button" className="btn ghost sm" onClick={() => window.print()}>
                            <Printer size={14} /> Print Steps
                          </button>
                        </div>
                      </Alert>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
