import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle, ArrowRight, BadgeCheck, CalendarClock, CheckCircle2,
  FileSearch, Lock, RefreshCw, ShieldAlert, ShieldCheck, XCircle
} from 'lucide-react';
import { api, get, post, del } from '../api.js';
import { useAuth } from '../auth.jsx';
import { useApi, Badge, Btn, Card, Alert, Spinner, useToast } from '../ui.jsx';
import {
  AnimatedNumber, CustomSelect, FramerSlider, ProgressIndicator,
  SegmentedControl, SpringToggle, TransitionPanel
} from '../components/ui21st.jsx';

// In-memory module cache so switching tabs in Verification Tools is 0ms instant
const TOOL_CACHE = new Map();

const TABS = [
  { value: 'benchmark', label: 'Market Comparison' },
  { value: 'preflight', label: '1. Pre-Submission Check' },
  { value: 'xray', label: '2. Fee Audit' },
  { value: 'digital', label: '3. Digital & Apostille' },
  { value: 'critical-path', label: '4. Timeline Planner' },
  { value: 'providers', label: '5. Licensed Partners' },
  { value: 'seal', label: '6. Seal & Domain Verify' },
];

const CELL_BADGE = {
  full: <span className="badge green">✓ Full</span>,
  partial: <span className="badge amber">◐ Partial</span>,
  none: <span className="badge red">✕ Gap</span>,
};

export function CommandCenter() {
  const [sp, setSp] = useSearchParams();
  const urlTab = TABS.some((t) => t.value === sp.get('tab')) ? sp.get('tab') : 'benchmark';
  const [tab, setTab] = useState(urlTab);
  const workspaceRef = useRef(null);
  const comp = useApi('/api/public/competitors');

  // Keep active tab synced whenever user navigates via header/footer ?tab=... links
  useEffect(() => {
    setTab(urlTab);
  }, [urlTab]);

  const switchTab = (next, scrollIntoView = false) => {
    setTab(next);
    setSp(next === 'benchmark' ? {} : { tab: next }, { replace: true });
    if (scrollIntoView && workspaceRef.current) {
      const top = workspaceRef.current.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  return (
    <div className="wrap section">
      <div className="row between mb" style={{ alignItems: 'flex-end', gap: 16 }}>
        <div>
          <h1 style={{ fontSize: 'clamp(26px, 3.2vw, 40px)', letterSpacing: '-0.03em', marginBottom: 8 }}>
            Verify every requirement. Audit every fee before you pay.
          </h1>
          <p className="muted" style={{ maxWidth: 720, margin: 0 }}>
            Live UAE and worldwide compliance tools — catching name mismatches and lamination before pickup, separating official receipts from agency margins, validating digital vs. physical routes, and verifying SHA-256 custody seals.
          </p>
        </div>
        <div className="row gap-s">
          <Btn to="/mobile" size="sm"><Lock size={14} /> Zero-Storage Check</Btn>
          <Btn to="/whatsapp-demo" kind="secondary" size="sm">WhatsApp Desk</Btn>
        </div>
      </div>

      <div ref={workspaceRef} id="verification-workspace" className="mb">
        <SegmentedControl ariaLabel="Verification tools modules" options={TABS} value={tab} onChange={(next) => switchTab(next, false)} />
      </div>

      <TransitionPanel activeIndex={tab}>
        {tab === 'benchmark' && <BenchmarkTab state={comp} onJump={(next) => switchTab(next, true)} />}
        {tab === 'preflight' && <PreflightTab />}
        {tab === 'xray' && <QuoteXrayTab />}
        {tab === 'digital' && <DigitalBridgeTab />}
        {tab === 'critical-path' && <CriticalPathTab />}
        {tab === 'providers' && <LiveProvidersTab />}
        {tab === 'seal' && <SealAndPhishingTab />}
      </TransitionPanel>
    </div>
  );
}

/* ---------------- 1. GLOBAL COMPETITOR BENCHMARK MATRIX ---------------- */
function BenchmarkTab({ state, onJump }) {
  if (state.error) {
    return (
      <Card>
        <Alert kind="bad">Unable to load verification matrix: {state.error.message}</Alert>
        <button type="button" className="btn sm" onClick={state.reload}><RefreshCw size={14} /> Retry</button>
      </Card>
    );
  }
  const data = state.data;
  if (!data) return <div className="empty"><Spinner /></div>;
  return (
    <div className="col" style={{ gap: 24 }}>
      <Card style={{ padding: 24 }}>
        <div className="row between mb">
          <div>
            <h2 style={{ marginBottom: 4 }}>Global Provider &amp; Transparency Comparison</h2>
            <p className="small muted" style={{ margin: 0 }}>{data.summary}</p>
          </div>
          <Badge kind="green">Updated {data.updated_on}</Badge>
        </div>
        <div className="mobile-scroll-hint">Swipe horizontally to compare all providers →</div>
        <div className="tablewrap benchmark-table">
          <table>
            <thead>
              <tr>
                <th>Verification &amp; Transparency Standard</th>
                {data.competitors.map((c) => (
                  <th key={c.id} style={c.highlight ? { background: '#F0FDFA', color: '#09565A' } : undefined}>
                    {c.name}
                    <div className="tiny" style={{ textTransform: 'none', fontWeight: 500, letterSpacing: 0 }}>{c.tier}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.matrix.map((row) => (
                <tr key={row.feature}>
                  <td>
                    <b style={{ fontSize: 13 }}>{row.feature}</b>
                    <div className="tiny muted">Addresses: {row.loophole}</div>
                  </td>
                  {data.competitors.map((c) => (
                    <td key={c.id} style={c.highlight ? { background: '#F8FAFC' } : undefined}>
                      {CELL_BADGE[row[c.id]] || row[c.id]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div>
        <h3 style={{ marginBottom: 14 }}>Six interactive verification &amp; compliance tools</h3>
        <div className="grid g3">
          {data.loopholes_cracked.map((item) => (
            <Card key={item.id} style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <div className="row between" style={{ marginBottom: 8 }}>
                <span className="kbd-chip">{item.code}</span>
                <Badge kind="green">Live Tool</Badge>
              </div>
              <h3 style={{ fontSize: 17 }}>{item.title}</h3>
              <p className="tiny muted" style={{ marginBottom: 8 }}><b>Common Issue:</b> {item.industry_pain}</p>
              <p className="small" style={{ color: '#0F2544', marginBottom: 14 }}><b>emirattest.com Control:</b> {item.emirattest_crack}</p>
              <button
                type="button"
                className="btn sm"
                style={{ marginTop: 'auto', width: '100%' }}
                onClick={() => onJump(item.tab)}
              >
                Open Verification Tool <ArrowRight size={14} />
              </button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- 2. ZERO-REJECTION PRE-FLIGHT DIAGNOSTIC ENGINE ---------------- */
function PreflightTab() {
  const [f, setF] = useState({
    passportName: 'Mohammed Rashid Al Mansoori',
    documentName: 'Muhammad Rashid',
    corridor: 'india-uae',
    docType: 'degree',
    isLaminated: true,
    hasDamagedSeal: false,
    hasTranscript: false,
    hasHomeEmbassyStamp: false,
    needsTranslation: false,
    mojCertifiedTranslation: true,
    docAgeDays: 15,
    passportMonthsLeft: 14,
  });
  const [res, setRes] = useState(() => TOOL_CACHE.get('preflight') || null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const runAudit = async (payload = f) => {
    setBusy(true);
    setErr('');
    try {
      const r = await post('/api/public/preflight-audit', payload);
      TOOL_CACHE.set('preflight', r.audit);
      setRes(r.audit);
    } catch (e) {
      setErr(e.message || 'Could not complete pre-flight audit. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    if (!TOOL_CACHE.has('preflight')) runAudit(f);
  }, []);

  return (
    <div className="grid g2 split-wide-right" style={{ alignItems: 'start', gap: 22 }}>
      <Card>
        <span className="eyebrow" style={{ marginBottom: 6 }}>STAGE 01 · PRE-SUBMISSION REJECTION AUDIT</span>
        <h3>Name Transliteration &amp; Physical Condition Check</h3>
        <p className="small muted">Identifies spelling discrepancies, lamination, missing transcripts, non-MOJ translations and 90-day PCC expiry before courier dispatch.</p>
        <div className="col" style={{ gap: 12 }}>
          <div className="field" style={{ marginBottom: 0 }}>
            <label htmlFor="pf-pp">Full Name on Passport Bio-Page</label>
            <input id="pf-pp" className="input" value={f.passportName} onChange={(e) => setF({ ...f, passportName: e.target.value })} />
          </div>
          <div className="field" style={{ marginBottom: 0 }}>
            <label htmlFor="pf-doc">Full Name Printed on Certificate</label>
            <input id="pf-doc" className="input" value={f.documentName} onChange={(e) => setF({ ...f, documentName: e.target.value })} />
          </div>
          <div className="grid g2">
            <CustomSelect
              id="pf-type"
              label="Document Type"
              value={f.docType}
              onChange={(v) => setF({ ...f, docType: v })}
              options={[
                { value: 'degree', label: 'University Degree' },
                { value: 'pcc', label: 'Police Clearance (90d)' },
                { value: 'marriage', label: 'Marriage / Birth' },
                { value: 'medical', label: 'Medical Report (60d)' },
                { value: 'commercial', label: 'Commercial / POA' },
              ]}
            />
            <CustomSelect
              id="pf-cor"
              label="Corridor"
              value={f.corridor}
              onChange={(v) => setF({ ...f, corridor: v })}
              options={[
                { value: 'india-uae', label: 'India → UAE' },
                { value: 'pakistan-uae', label: 'Pakistan → UAE' },
                { value: 'philippines-uae', label: 'Philippines → UAE' },
                { value: 'uk-uae', label: 'UK → UAE' },
                { value: 'us-uae', label: 'US → UAE' },
                { value: 'ksa-apostille', label: 'Hague Apostille Destination' },
              ]}
            />
          </div>
          <FramerSlider label="Document age since issue" value={f.docAgeDays} min={0} max={120} unit=" days" onChange={(v) => setF({ ...f, docAgeDays: v })} />
          <FramerSlider label="Passport validity remaining" value={f.passportMonthsLeft} min={2} max={60} unit=" mo" onChange={(v) => setF({ ...f, passportMonthsLeft: v })} />
          <SpringToggle checked={f.isLaminated} onChange={(v) => setF({ ...f, isLaminated: v })} label="Original certificate is plastic-laminated" hint="Top cause of instant embassy & MOFA rejection" />
          <SpringToggle checked={!f.hasTranscript} onChange={(v) => setF({ ...f, hasTranscript: !v })} label="Original academic transcript missing" />
          <SpringToggle checked={f.needsTranslation && !f.mojCertifiedTranslation} onChange={(v) => setF({ ...f, needsTranslation: v, mojCertifiedTranslation: !v })} label="Using non-MOJ standard translation" />
          <button type="button" className="btn" onClick={() => runAudit(f)} disabled={busy}>
            <FileSearch size={16} /> {busy ? 'Running Pre-Flight Audit…' : 'Run Live Pre-Flight Audit'}
          </button>
        </div>
      </Card>

      <Card style={{ borderColor: res?.verdict === 'READY_FOR_PICKUP' ? '#8DD9D2' : res?.verdict === 'FIX_BEFORE_COURIER' ? '#E9C679' : '#E5B4B4' }}>
        {err && (
          <Alert kind="bad">
            {err}{' '}
            <button type="button" className="btn ghost sm" style={{ marginInlineStart: 8 }} onClick={() => runAudit(f)}>Retry</button>
          </Alert>
        )}
        {res ? (
          <div className="col" style={{ gap: 14 }}>
            <div className="row between">
              <div>
                <div className="tiny muted">Audit Reference</div>
                <b style={{ fontFamily: 'var(--em-font-mono)', fontSize: 15 }}>{res.audit_ref}</b>
              </div>
              <Badge kind={res.verdict === 'READY_FOR_PICKUP' ? 'green' : res.verdict === 'FIX_BEFORE_COURIER' ? 'amber' : 'red'}>
                {res.verdict.replace(/_/g, ' ')}
              </Badge>
            </div>

            <div className="row between" style={{ background: '#F8FAFC', padding: 16, borderRadius: 12 }}>
              <div>
                <div className="tiny muted">Pre-Submission Readiness Score</div>
                <div style={{ fontSize: 34, fontWeight: 800, color: res.readiness_score >= 80 ? '#0B877D' : res.readiness_score >= 55 ? '#b7791f' : '#B91C1C' }}>
                  <AnimatedNumber value={res.readiness_score} suffix=" / 100" />
                </div>
              </div>
              {res.estimated_waste_prevented_aed > 0 && (
                <div style={{ textAlign: 'end' }}>
                  <div className="tiny muted">Avoided Re-Submission Cost</div>
                  <b style={{ fontSize: 18, color: '#0B877D' }}>~AED {res.estimated_waste_prevented_aed}</b>
                </div>
              )}
            </div>

            <ProgressIndicator value={res.readiness_score} max={100} label="Embassy & MOFA acceptance readiness" />

            <div className="small" style={{ background: '#F8FAFC', border: '1px solid var(--em-border)', borderRadius: 10, padding: 12 }}>
              <b>Name Transliteration Analysis:</b>{' '}
              <Badge kind={res.name_analysis.exact_match ? 'green' : res.name_analysis.phonetic_match ? 'amber' : 'red'}>
                {res.name_analysis.status.replace(/_/g, ' ')}
              </Badge>{' '}
              <span className="tiny muted">(Edit distance: {res.name_analysis.edit_distance})</span>
            </div>

            {res.blockers.map((b) => (
              <Alert key={b.code} kind="bad">
                <b><XCircle size={14} style={{ verticalAlign: -2 }} /> BLOCKER — {b.title}</b>
                <div className="tiny mt">{b.detail}</div>
              </Alert>
            ))}
            {res.warnings.map((w) => (
              <Alert key={w.code} kind="warn">
                <b><AlertTriangle size={14} style={{ verticalAlign: -2 }} /> WARNING — {w.title}</b>
                <div className="tiny mt">{w.detail}</div>
              </Alert>
            ))}

            <div>
              <h4 style={{ marginBottom: 6 }}>Exact Pre-Courier Fix Protocol</h4>
              <ul className="small" style={{ margin: 0, paddingInlineStart: 18 }}>
                {res.exact_fixes.map((fx) => <li key={fx} style={{ marginBottom: 6 }}>{fx}</li>)}
              </ul>
            </div>
          </div>
        ) : <Spinner />}
      </Card>
    </div>
  );
}

/* ---------------- 3. FEE TRANSPARENCY AUDIT ---------------- */
function QuoteXrayTab() {
  const [f, setF] = useState({
    corridorId: 'india-uae',
    docType: 'educational',
    docCount: 1,
    emirate: 'Dubai',
    competitorName: 'Third-Party Agency Quote',
    competitorQuoteAed: 1150,
    includesCourier: true,
  });
  const [res, setRes] = useState(() => TOOL_CACHE.get('xray') || null);
  const [err, setErr] = useState('');

  useEffect(() => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => {
      setErr('');
      api('/api/public/quote-xray', { method: 'POST', body: f, signal: ctrl.signal })
        .then((r) => { TOOL_CACHE.set('xray', r.xray); setRes(r.xray); })
        .catch((e) => { if (e?.name !== 'AbortError') setErr(e.message || 'Unable to calculate fee audit.'); });
    }, 160);
    return () => { clearTimeout(timer); ctrl.abort(); };
  }, [f]);

  return (
    <div className="grid g2 split-wide-right" style={{ alignItems: 'start', gap: 22 }}>
      <Card>
        <span className="eyebrow" style={{ marginBottom: 6 }}>STAGE 02 · FEE TRANSPARENCY AUDIT</span>
        <h3>Third-Party Quote Breakdown &amp; Margin Checker</h3>
        <p className="small muted">Enter any lump-sum quote from a typing centre or agency to separate statutory government pass-through charges from intermediary margins.</p>
        <div className="col" style={{ gap: 12 }}>
          <div className="field" style={{ marginBottom: 0 }}>
            <label htmlFor="xr-name">Competitor / Agency Name</label>
            <input id="xr-name" className="input" value={f.competitorName} onChange={(e) => setF({ ...f, competitorName: e.target.value })} />
          </div>
          <div className="field" style={{ marginBottom: 0 }}>
            <label htmlFor="xr-amt">Their Quoted Total (AED)</label>
            <input id="xr-amt" type="number" className="input" value={f.competitorQuoteAed} onChange={(e) => setF({ ...f, competitorQuoteAed: Number(e.target.value) })} />
          </div>
          <div className="grid g2">
            <CustomSelect
              id="xr-cor"
              label="Corridor"
              value={f.corridorId}
              onChange={(v) => setF({ ...f, corridorId: v })}
              options={[
                { value: 'india-uae', label: 'India → UAE' },
                { value: 'pakistan-uae', label: 'Pakistan → UAE' },
                { value: 'philippines-uae', label: 'Philippines → UAE' },
                { value: 'uk-uae', label: 'UK → UAE' },
                { value: 'us-uae', label: 'US → UAE' },
                { value: 'ksa-apostille', label: 'Hague Apostille Destination' },
              ]}
            />
            <CustomSelect
              id="xr-dt"
              label="Document Class"
              value={f.docType}
              onChange={(v) => setF({ ...f, docType: v })}
              options={[
                { value: 'educational', label: 'Educational (MOFA AED 150)' },
                { value: 'personal', label: 'Personal Civil (MOFA AED 150)' },
                { value: 'commercial', label: 'Corporate POA / Commercial (MOFA AED 2,000)' },
              ]}
            />
          </div>
          <FramerSlider label="Number of documents" value={f.docCount} min={1} max={10} unit=" doc(s)" onChange={(v) => setF({ ...f, docCount: v })} />
          <SpringToggle checked={f.includesCourier} onChange={(v) => setF({ ...f, includesCourier: v })} label="Includes two-way UAE sealed courier" />
        </div>
      </Card>

      <Card>
        {err && <Alert kind="bad">{err}</Alert>}
        {res ? (
          <div className="col" style={{ gap: 14 }}>
            <div className="row between">
              <div>
                <div className="tiny muted">Transparency Audit Verdict</div>
                <h3 style={{ margin: 0 }}>{res.transparency_grade}</h3>
              </div>
              <Badge kind={res.breakdown.savings_with_emirattest_aed > 120 ? 'red' : 'green'}>
                {res.breakdown.savings_with_emirattest_aed >= 0
                  ? `Save AED ${res.breakdown.savings_with_emirattest_aed}`
                  : 'Underquote Alert'}
              </Badge>
            </div>
            <Alert kind={res.transparency_grade.startsWith('A') ? 'good' : 'warn'}>{res.verdict_note}</Alert>
            <div className="mobile-scroll-hint">Swipe horizontally to compare all providers →</div>
        <div className="tablewrap benchmark-table">
              <table>
                <tbody>
                  <tr><td>Official Government Pass-Through (0% commission)</td><td className="num"><b>AED {res.breakdown.official_govt_pass_through_aed}</b></td></tr>
                  <tr><td>Two-Way UAE Sealed Courier ({res.emirate})</td><td className="num">AED {res.breakdown.actual_courier_two_way_aed}</td></tr>
                  <tr><td>Emirattest Fixed Coordination + 5% VAT</td><td className="num">AED {res.breakdown.emirattest_service_fee_aed + res.breakdown.emirattest_vat_5pct_aed}</td></tr>
                  <tr style={{ background: '#F0FDFA' }}><td><b>Emirattest Transparent Total</b></td><td className="num"><b style={{ color: '#0B877D' }}>AED {res.breakdown.emirattest_total_aed}</b></td></tr>
                  <tr><td>Quoted Total ({res.competitor_name})</td><td className="num"><b>AED {res.competitor_quote_aed}</b></td></tr>
                  <tr><td>Implied Intermediary Margin</td><td className="num"><b style={{ color: '#B91C1C' }}>AED {res.breakdown.implied_competitor_service_and_padding_aed} ({res.breakdown.markup_pct_over_official}%)</b></td></tr>
                </tbody>
              </table>
            </div>
            <div>
              <h4 style={{ marginBottom: 6 }}>CBUAE Circular 15/2021 Split-Escrow Milestones</h4>
              {res.escrow_milestones.map((m) => (
                <div key={m.milestone} className="tiny muted" style={{ padding: '5px 0', borderBottom: '1px solid var(--em-border)' }}>
                  <b style={{ color: '#0F2544' }}>{m.milestone}:</b> {m.release}
                </div>
              ))}
            </div>
          </div>
        ) : <Spinner />}
      </Card>
    </div>
  );
}

/* ---------------- 4. DIGITAL / e-APP / DATAFLOW BRIDGE ---------------- */
function DigitalBridgeTab() {
  const [f, setF] = useState({
    originCountry: 'United Kingdom',
    destinationCountry: 'United Arab Emirates',
    docClass: 'degree',
    hasQrCode: true,
  });
  const [res, setRes] = useState(() => TOOL_CACHE.get('digital') || null);
  const [err, setErr] = useState('');

  useEffect(() => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => {
      setErr('');
      api('/api/public/digital-bridge', { method: 'POST', body: f, signal: ctrl.signal })
        .then((r) => { TOOL_CACHE.set('digital', r.bridge); setRes(r.bridge); })
        .catch((e) => { if (e?.name !== 'AbortError') setErr(e.message || 'Unable to check routing eligibility.'); });
    }, 140);
    return () => { clearTimeout(timer); ctrl.abort(); };
  }, [f]);

  return (
    <div className="grid g2 split-wide-right" style={{ alignItems: 'start', gap: 22 }}>
      <Card>
        <span className="eyebrow" style={{ marginBottom: 6 }}>STAGE 03 · DIGITAL &amp; APOSTILLE ROUTING</span>
        <h3>Digital vs. Physical Legalisation Eligibility</h3>
        <p className="small muted">Verify whether your certificate clears digitally in ~2 hours with zero courier, qualifies for Hague e-Apostille worldwide, or requires diplomatic Embassy legalisation and MOHESR Primary Source Verification (PSV).</p>
        <div className="col" style={{ gap: 12 }}>
          <CustomSelect
            id="db-orig"
            label="Issuing Country"
            value={f.originCountry}
            onChange={(v) => setF({ ...f, originCountry: v })}
            options={['United Arab Emirates', 'United Kingdom', 'United States', 'India', 'Pakistan', 'Philippines', 'Egypt']}
          />
          <CustomSelect
            id="db-dest"
            label="Destination Country"
            value={f.destinationCountry}
            onChange={(v) => setF({ ...f, destinationCountry: v })}
            options={['United Arab Emirates', 'Saudi Arabia', 'Oman', 'Bahrain', 'Qatar', 'Kuwait', 'United Kingdom']}
          />
          <CustomSelect
            id="db-cls"
            label="Document Class"
            value={f.docClass}
            onChange={(v) => setF({ ...f, docClass: v })}
            options={[
              { value: 'degree', label: 'University Degree / Academic' },
              { value: 'healthcare_license', label: 'Healthcare License / Medical Degree (DHA/DOH)' },
              { value: 'civil', label: 'Birth / Marriage / Civil Record' },
              { value: 'pcc', label: 'Police Clearance Certificate' },
              { value: 'commercial', label: 'Commercial Invoice / POA' },
            ]}
          />
          <SpringToggle checked={f.hasQrCode} onChange={(v) => setF({ ...f, hasQrCode: v })} label="Document has native digital QR code / e-verification barcode" />
        </div>
      </Card>

      <Card style={{ borderColor: res?.courier_required ? '#8DD9D2' : '#B8CFFC' }}>
        {err && <Alert kind="bad">{err}</Alert>}
        {res ? (
          <div className="col" style={{ gap: 14 }}>
            <div className="row between">
              <Badge kind={res.courier_required ? 'green' : 'blue'}>{res.badge}</Badge>
              <Badge kind={res.courier_required ? 'amber' : 'green'}>
                {res.courier_required ? 'Physical Custody Needed' : 'Zero Courier Needed'}
              </Badge>
            </div>
            <div className="row between" style={{ background: '#F8FAFC', padding: 14, borderRadius: 10 }}>
              <div><div className="tiny muted">Estimated Turnaround</div><b>{res.turnaround}</b></div>
              <div style={{ textAlign: 'end' }}><div className="tiny muted">Routing Advantage</div><b style={{ color: '#0B877D', fontSize: 13 }}>{res.savings}</b></div>
            </div>
            {res.e_apostille_trap_alert && <Alert kind="bad"><b><ShieldAlert size={14} style={{ verticalAlign: -2 }} /> </b>{res.e_apostille_trap_alert}</Alert>}
            {res.dataflow_and_recognition_note && <Alert kind="info">{res.dataflow_and_recognition_note}</Alert>}
            <div>
              <h4>Verified Processing Sequence</h4>
              <div className="stages">
                {res.steps.map((st, idx) => (
                  <div key={st} className="stage">
                    <span className="n">{idx + 1}</span>
                    <b style={{ fontSize: 13.5 }}>{st}</b>
                    <CheckCircle2 size={16} color="#0B877D" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : <Spinner />}
      </Card>
    </div>
  );
}

/* ---------------- 5. CRITICAL-PATH SEQUENCER + SQLITE EXPIRY RADAR ---------------- */
const DOC_CHOICES = [
  ['degree', 'University Degree (8–15d)'],
  ['marriage', 'Marriage Certificate (6–12d)'],
  ['birth', 'Birth Certificate (6–12d)'],
  ['pcc', 'Police Clearance (90d expiry!)'],
  ['medical', 'Medical Fitness (60d expiry!)'],
  ['golden_visa_noc', 'Golden Visa Bank NOC (30d expiry!)'],
  ['commercial', 'Commercial POA / COO'],
];

function CriticalPathTab() {
  const { user } = useAuth();
  const toast = useToast();
  const defaultTarget = new Date(Date.now() + 85 * 86400000).toISOString().slice(0, 10);
  const [targetDate, setTargetDate] = useState(defaultTarget);
  const [docs, setDocs] = useState(['degree', 'marriage', 'pcc', 'golden_visa_noc']);
  const [expedited, setExpedited] = useState(false);
  const [plan, setPlan] = useState(() => TOOL_CACHE.get('critical-path') || null);
  const [err, setErr] = useState('');
  const radar = useApi(user ? '/api/account/expiry-radar' : null, [user]);

  useEffect(() => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => {
      setErr('');
      api('/api/public/critical-path', { method: 'POST', body: { targetDate, documents: docs, expedited }, signal: ctrl.signal })
        .then((r) => { TOOL_CACHE.set('critical-path', r.plan); setPlan(r.plan); })
        .catch((e) => { if (e?.name !== 'AbortError') setErr(e.message || 'Unable to build timeline plan.'); });
    }, 150);
    return () => { clearTimeout(timer); ctrl.abort(); };
  }, [targetDate, docs, expedited]);

  const toggleDoc = (k) => setDocs((prev) => prev.includes(k) ? (prev.length > 1 ? prev.filter((x) => x !== k) : prev) : [...prev, k]);

  const saveToRadar = async (item) => {
    if (!user) return toast('Sign in to save live Expiry Radar alerts to your account.', 'info');
    try {
      await post('/api/account/expiry-radar', {
        profile_name: user.name,
        doc_type: item.key,
        doc_label: item.label,
        issue_date: item.recommended_start,
        expiry_date: item.expires_on || targetDate,
        validity_days: item.validity_days || 90,
        notes: item.note,
      });
      toast(`Saved "${item.label}" to your Expiry Radar.`, 'good');
      radar.reload();
    } catch (e) {
      toast(e.message || 'Could not save alert.', 'bad');
    }
  };

  return (
    <div className="col" style={{ gap: 22 }}>
      <div className="grid g2 split-wide-right" style={{ alignItems: 'start', gap: 22 }}>
        <Card>
          <span className="eyebrow" style={{ marginBottom: 6 }}>STAGE 04 · VALIDITY WINDOW &amp; TIMELINE PLANNER</span>
          <h3>Critical-Path Multi-Document Sequencer</h3>
          <p className="small muted">Works backwards from your target UAE start/visa date so short-lived documents (PCC 90d, Medical 60d, Bank NOC 30d) never expire while slow HRD/HEC attestations run.</p>
          <div className="col" style={{ gap: 12 }}>
            <div className="field" style={{ marginBottom: 0 }}>
              <label htmlFor="cp-date">Target UAE Visa / Start Date</label>
              <input id="cp-date" type="date" className="input" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} />
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>Select documents in your packet</div>
              <div className="col" style={{ gap: 6 }}>
                {DOC_CHOICES.map(([k, label]) => (
                  <label key={k} className="check" style={{ marginBottom: 0 }}>
                    <input type="checkbox" checked={docs.includes(k)} onChange={() => toggleDoc(k)} />
                    <span className="small">{label}</span>
                  </label>
                ))}
              </div>
            </div>
            <SpringToggle checked={expedited} onChange={setExpedited} label="Expedited parallel coordination" />
          </div>
        </Card>

        <Card>
          {err && <Alert kind="bad">{err}</Alert>}
          {plan ? (
            <div className="col" style={{ gap: 14 }}>
              <div className="row between">
                <div>
                  <div className="tiny muted">Target {plan.target_date} ({plan.days_remaining} days left)</div>
                  <h3 style={{ margin: 0 }}>Critical Path: {plan.critical_path_days} days</h3>
                </div>
                <Badge kind={plan.feasibility === 'ON_TRACK' ? 'green' : plan.feasibility === 'TIGHT_PARALLEL_REQUIRED' ? 'amber' : 'red'}>
                  {plan.feasibility.replace(/_/g, ' ')} (Buffer {plan.buffer_days}d)
                </Badge>
              </div>
              {plan.cliff_alerts.map((al, i) => <Alert key={i} kind="warn"><b><CalendarClock size={14} style={{ verticalAlign: -2 }} /> </b>{al}</Alert>)}
              <div className="mobile-scroll-hint">Swipe horizontally to compare all providers →</div>
        <div className="tablewrap benchmark-table">
                <table>
                  <thead><tr><th>Document</th><th>Recommended Launch</th><th>Est. Finish</th><th>Validity Window</th><th /></tr></thead>
                  <tbody>
                    {plan.schedule.map((it) => (
                      <tr key={it.key}>
                        <td><b>{it.label}</b><div className="tiny muted">{it.note}</div></td>
                        <td style={{ fontFamily: 'var(--em-font-mono)', fontSize: 12 }}>{it.recommended_start}</td>
                        <td style={{ fontFamily: 'var(--em-font-mono)', fontSize: 12 }}>{it.projected_finish}</td>
                        <td>{it.validity_days ? <Badge kind="amber">{it.validity_days}d (exp {it.expires_on})</Badge> : <Badge kind="green">No expiry</Badge>}</td>
                        <td><button type="button" className="btn ghost sm" onClick={() => saveToRadar(it)}>+ Watch</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : <Spinner />}
        </Card>
      </div>

      {/* Live SQLite Expiry Radar */}
      <Card className="tint">
        <div className="row between">
          <div>
            <h3 style={{ margin: 0 }}>Persistent UAE Expiry & Compliance Radar (SQLite)</h3>
            <p className="tiny muted" style={{ margin: 0 }}>Tracks live PCC, Passport 6-month floor, and Golden Visa Bank NOC expirations across family & employee profiles.</p>
          </div>
          {!user && <Btn to="/login" size="sm">Sign in to Save Live Alerts →</Btn>}
        </div>
        {user && radar.data?.items?.length > 0 && (
          <div className="grid g3 mt">
            {radar.data.items.map((it) => (
              <Card key={it.id} className="flat">
                <div className="row between">
                  <b className="small">{it.profile_name}</b>
                  <Badge kind={it.urgency === 'critical' ? 'red' : it.urgency === 'warning' ? 'amber' : 'green'}>
                    {it.days_left}d left
                  </Badge>
                </div>
                <div style={{ fontWeight: 700, fontSize: 13.5, marginTop: 6 }}>{it.doc_label}</div>
                <div className="tiny muted mt">{it.notes}</div>
                <div className="row between mt">
                  <span className="tiny" style={{ fontFamily: 'var(--em-font-mono)' }}>Exp: {it.expiry_date}</span>
                  <button type="button" className="btn ghost sm" onClick={async () => { await del(`/api/account/expiry-radar/${it.id}`); radar.reload(); }}>Archive</button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

/* ---------------- 6. LIVE 5-GATE PROVIDER MARKETPLACE ---------------- */
function LiveProvidersTab() {
  const [f, setF] = useState({ serviceSlug: 'educational-attestation', emirate: 'Dubai', docCount: 1, apostille: false });
  const [res, setRes] = useState(() => TOOL_CACHE.get('providers') || null);
  const [err, setErr] = useState('');

  useEffect(() => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => {
      setErr('');
      api('/api/public/compare-providers', { method: 'POST', body: f, signal: ctrl.signal })
        .then((r) => { TOOL_CACHE.set('providers', r.comparison); setRes(r.comparison); })
        .catch((e) => { if (e?.name !== 'AbortError') setErr(e.message || 'Unable to load licensed partner comparison.'); });
    }, 140);
    return () => { clearTimeout(timer); ctrl.abort(); };
  }, [f]);

  const directOfficial = f.serviceSlug === 'commercial-attestation' ? 2000 : f.serviceSlug === 'legal-translation' ? 0 : 150;
  const directPlatform = f.serviceSlug === 'legal-translation' ? 29 : 39;
  const directVat = +(directPlatform * 0.05).toFixed(2);
  const directTotal = +(directOfficial + directPlatform + directVat).toFixed(2);
  const rankedList = res?.organic_ranked?.length > 0 ? res.organic_ranked : [
    {
      id: 'emirattest-direct',
      rank: 1,
      is_anchor_direct: true,
      delay_credit_shield: true,
      name: 'emirattest.com Direct Desk (Dubai)',
      bio: 'Direct DET Activity 8299003 (8299.85) document clearing desk. Official receipts billed at exact 0% markup + flat AED 39 platform fee (AED 19 B2B). Optional pickup only on request.',
      metrics: { on_time_pct: 99, feedback_avg: 4.9, lifetime_completed: 'Live' },
      quote: { coordination_fee_aed: directPlatform, vat_5pct_aed: directVat, official_pass_through_aed: directOfficial, total_aed: directTotal },
    },
  ];

  return (
    <div className="col" style={{ gap: 20 }}>
      <Card>
        <div className="row between" style={{ gap: 16 }}>
          <div>
            <span className="eyebrow" style={{ marginBottom: 4 }}>STAGE 05 · LICENSED CLEARING DIRECTORY</span>
            <h3 style={{ margin: 0 }}>Compare Emirattest Direct vs. Vetted Licensed Partners</h3>
          </div>
          <div className="row" style={{ gap: 10 }}>
            <CustomSelect
              id="lp-svc"
              value={f.serviceSlug}
              onChange={(v) => setF({ ...f, serviceSlug: v })}
              options={[
                { value: 'educational-attestation', label: 'Educational Attestation' },
                { value: 'personal-attestation', label: 'Personal Civil Attestation' },
                { value: 'commercial-attestation', label: 'Commercial Attestation' },
                { value: 'legal-translation', label: 'MOJ Legal Translation' },
              ]}
            />
            <CustomSelect
              id="lp-em"
              value={f.emirate}
              onChange={(v) => setF({ ...f, emirate: v })}
              options={['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Ras Al Khaimah', 'Fujairah']}
            />
          </div>
        </div>
        {res && <p className="tiny muted mt" style={{ marginBottom: 0 }}>{res.fairness_policy}</p>}
      </Card>

      {err && <Alert kind="bad">{err}</Alert>}
      {res ? (
        <>
          <div className="grid g3">
            {rankedList.map((p) => (
              <Card key={p.id} style={{ borderColor: p.is_anchor_direct ? '#0B877D' : '#D8E6F3', background: p.is_anchor_direct ? '#F7FCFB' : '#FFFFFF' }}>
                <div className="row between">
                  <Badge kind={p.is_anchor_direct ? 'green' : 'blue'}>#{p.rank} Direct Verified</Badge>
                  {p.delay_credit_shield && <Badge kind="green"><ShieldCheck size={12} /> Delay-Credit Shield</Badge>}
                </div>
                <h3 className="mt">{p.name}</h3>
                <p className="tiny muted">{p.bio}</p>
                <div className="row between small" style={{ background: '#F8FAFC', padding: '10px 12px', borderRadius: 10, margin: '12px 0' }}>
                  <div><div className="tiny muted">On-Time SLA</div><b>{p.metrics.on_time_pct ?? 98}%</b></div>
                  <div><div className="tiny muted">Rating</div><b>{p.metrics.feedback_avg ?? 4.9} ★</b></div>
                  <div><div className="tiny muted">Govt Markup</div><b>0%</b></div>
                </div>
                <div className="tiny muted">
                  1. Fixed Govt: <b>AED {p.quote.official_pass_through_aed}</b> · 2. Platform + 5% VAT: <b>AED {(p.quote.coordination_fee_aed + p.quote.vat_5pct_aed).toFixed(2)}</b>
                </div>
                <div className="row between mt">
                  <b style={{ fontSize: 19, color: '#0B877D' }}>AED {p.quote.total_aed}</b>
                  <Btn to={`/calculator?service=${f.serviceSlug}`} size="sm">Check Exact Quote →</Btn>
                </div>
              </Card>
            ))}
            {res.organic_ranked?.length === 0 && (
              <Card className="tint" style={{ display: 'flex', flexDirection: 'column' }}>
                <Badge kind="blue">5-Gate DET Vetted Network</Badge>
                <h3 className="mt">Apply as a Licensed UAE Partner</h3>
                <p className="small muted">DET-licensed typing centres, MOJ legal translators &amp; embassy clearing agencies join after trade-licence, UAE corporate bank, custody-SLA &amp; zero-markup receipt vetting.</p>
                <Btn to="/business" kind="secondary" size="sm" style={{ marginTop: 'auto' }}>Partner Onboarding →</Btn>
              </Card>
            )}
          </div>

          {res.sponsored_separate?.length > 0 && (
            <Card className="tint">
              <div className="row between mb">
                <b>Sponsored Placement (Explicitly Labelled — Excluded From Organic Ranking)</b>
                <Badge kind="amber">Sponsored Visibility</Badge>
              </div>
              {res.sponsored_separate.map((s) => (
                <div key={s.id} className="row between">
                  <div>
                    <b>{s.name}</b>
                    <div className="tiny muted">{s.disclosure}</div>
                  </div>
                  <div className="row gap-s">
                    <b>AED {s.quote.total_aed}</b>
                    <Btn to={`/app/new?service=${f.serviceSlug}`} kind="secondary" size="sm">View</Btn>
                  </div>
                </div>
              ))}
            </Card>
          )}
        </>
      ) : <Spinner />}
    </div>
  );
}

/* ---------------- 7. SHA-256 COMPLETION SEAL & ANTI-PHISHING VERIFIER ---------------- */
function SealAndPhishingTab() {
  const seals = useApi('/api/public/verify-seals');
  const [code, setCode] = useState('');
  const [sealRes, setSealRes] = useState(null);
  const [sealErr, setSealErr] = useState('');
  const [sealBusy, setSealBusy] = useState(false);
  const [urlInput, setUrlInput] = useState('https://mofa-uae-fast-pay.example/pay');
  const [linkRes, setLinkRes] = useState(() => TOOL_CACHE.get('link-verify') || null);
  const [linkErr, setLinkErr] = useState('');
  const [linkBusy, setLinkBusy] = useState(false);

  const checkSeal = async (c) => {
    const target = (typeof c === 'string' ? c : code).trim();
    if (!target) {
      setSealErr('Enter a seal code from your emirattest.com completion receipt (format: EMT-SEAL-26-000010).');
      setSealRes(null);
      return;
    }
    setCode(target);
    setSealErr('');
    setSealBusy(true);
    try {
      const r = await get(`/api/public/verify-seal/${encodeURIComponent(target)}`);
      setSealRes(r.seal);
    } catch (e) {
      setSealRes(null);
      setSealErr(e.message || 'No matching SHA-256 completion seal was found for that code.');
    } finally {
      setSealBusy(false);
    }
  };

  const checkUrl = async (e, overrideUrl) => {
    e?.preventDefault();
    const target = (typeof overrideUrl === 'string' ? overrideUrl : urlInput).trim();
    if (!target) {
      setLinkErr('Paste any URL to check whether it is an official UAE government or consular domain.');
      return;
    }
    if (typeof overrideUrl === 'string') setUrlInput(overrideUrl);
    setLinkErr('');
    setLinkBusy(true);
    try {
      const r = await post('/api/public/verify-link', { url: target });
      TOOL_CACHE.set('link-verify', r.result);
      setLinkRes(r.result);
    } catch (err) {
      setLinkErr(err.message || 'Unable to inspect that URL right now.');
    } finally {
      setLinkBusy(false);
    }
  };

  useEffect(() => {
    if (!TOOL_CACHE.has('link-verify')) checkUrl(null, urlInput);
  }, []);
  useEffect(() => {
    if (seals.data?.sample_seals?.[0] && !code) checkSeal(seals.data.sample_seals[0].code);
  }, [seals.data]);

  return (
    <div className="grid g2" style={{ alignItems: 'start', gap: 22 }}>
      <Card style={{ borderColor: '#8DD9D2' }}>
        <h3>Verify SHA-256 chain-of-custody seal</h3>
        <p className="small muted">HR teams, UAE banks and universities can verify authentic emirattest.com custody &amp; zero-markup receipt checksums without exposing any personal identity data.</p>
        <form onSubmit={(e) => { e.preventDefault(); checkSeal(); }} className="row mb" style={{ flexWrap: 'nowrap' }}>
          <input className="input" value={code} onChange={(e) => { setCode(e.target.value); if (sealErr) setSealErr(''); }} placeholder="EMT-SEAL-26-000010" />
          <button type="submit" className="btn" disabled={sealBusy}>{sealBusy ? 'Verifying…' : 'Verify'}</button>
        </form>
        {seals.data?.sample_seals?.length > 0 ? (
          <div className="row gap-s mb">
            <span className="tiny muted">Verified sample seals:</span>
            {seals.data.sample_seals.slice(0, 3).map((s) => (
              <button key={s.code} type="button" className="tag-pill" onClick={() => checkSeal(s.code)}>{s.code}</button>
            ))}
          </div>
        ) : (
          <p className="tiny muted mb">Seal codes are printed on every completed emirattest.com handover certificate and QR receipt.</p>
        )}
        {sealErr && <Alert kind="bad">{sealErr}</Alert>}
        {sealRes && (
          <div className="col gap-s" style={{ background: '#F0FDFA', border: '1px solid #99F6E4', borderRadius: 12, padding: 14 }}>
            <div className="row between">
              <b style={{ color: '#09565A', display: 'inline-flex', alignItems: 'center', gap: 6 }}><BadgeCheck size={17} /> Seal Cryptographically Valid</b>
              <Badge kind="green">{sealRes.case_ref}</Badge>
            </div>
            <div className="small"><b>Route:</b> {sealRes.route_title}</div>
            <div className="small"><b>Authority Receipts:</b> {sealRes.authority_refs.join(', ')} · <b>Stages Logged:</b> {sealRes.stages_completed}</div>
            <div className="small"><b>Official Pass-Through:</b> AED {sealRes.official_pass_through_aed} (0% markup) · <b>Platform Fee:</b> AED {sealRes.service_fee_aed}</div>
            <div className="tiny" style={{ fontFamily: 'var(--em-font-mono)', wordBreak: 'break-all', background: '#fff', padding: 8, borderRadius: 7 }}>
              SHA-256: {sealRes.custody_hash_sha256}
            </div>
            <div className="tiny muted">{sealRes.privacy_notice}</div>
          </div>
        )}
      </Card>

      <Card style={{ borderColor: '#E5B4B4' }}>
        <h3>Official UAE &amp; consular domain verifier</h3>
        <p className="small muted">Paste any payment link or attestation website URL to check against verified UAE government, consular and emirattest.com domains — blocking lookalike spoof scams.</p>
        <form onSubmit={checkUrl} className="row mb" style={{ flexWrap: 'nowrap' }}>
          <input className="input" value={urlInput} onChange={(e) => setUrlInput(e.target.value)} placeholder="https://mofa.gov.ae or suspicious link..." />
          <button type="submit" className="btn" disabled={linkBusy}>{linkBusy ? 'Checking…' : 'Inspect URL'}</button>
        </form>
        <div className="row gap-s mb">
          <button type="button" className="tag-pill" disabled={linkBusy} onClick={() => checkUrl(null, 'https://www.mofa.gov.ae/en/services/attestation')}>Test mofa.gov.ae</button>
          <button type="button" className="tag-pill" disabled={linkBusy} onClick={() => checkUrl(null, 'https://mofa-uae-fast-pay.example/pay')}>Test Fake Phishing Link</button>
        </div>
        {linkErr && <Alert kind="bad">{linkErr}</Alert>}
        {linkRes && (
          <Alert kind={linkRes.verdict === 'VERIFIED_OFFICIAL' ? 'good' : linkRes.verdict === 'HIGH_PHISHING_RISK' ? 'bad' : 'warn'}>
            <div className="row between" style={{ marginBottom: 6 }}>
              <b>{linkRes.label}</b>
              <Badge kind={linkRes.verdict === 'VERIFIED_OFFICIAL' ? 'green' : linkRes.verdict === 'HIGH_PHISHING_RISK' ? 'red' : 'amber'}>{linkRes.category}</Badge>
            </div>
            <div className="tiny"><b>Host:</b> {linkRes.host}</div>
            <div className="small mt">{linkRes.advice}</div>
          </Alert>
        )}
      </Card>
    </div>
  );
}
