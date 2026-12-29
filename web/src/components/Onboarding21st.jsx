import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, BadgeCheck, Building2, Check, ChevronLeft, ChevronRight,
  Clock, FileCheck2, Globe2, Info, ShieldCheck, Users, X
} from 'lucide-react';
import { post } from '../api.js';
import {
  AnimatedNumber, AnimatedTooltip, CorporateSpinner, CustomSelect, FilterTags,
  FramerSlider, Pagination, ProgressIndicator, RadioGroupCards,
  SegmentedControl, ShimmerSkeleton, SpringToggle, TransitionPanel
} from './ui21st.jsx';
import { CorridorFlagPair, CountryFlag, ORIGIN_NAME_TO_CODE } from './CompetitorPlus.jsx';

/* ============================================================================
   1. 3-Step Interactive Route & Cost Estimator (Connected to /api/public/estimate)
   ============================================================================ */
const CORRIDOR_OPTIONS = [
  { value: 'India', label: 'India → UAE (Delhi Unified Chain)', apostille: false, note: 'Notary → SDM New Delhi → MEA → UAE Embassy & UAE MOFA (both completed in Delhi)' },
  { value: 'Pakistan', label: 'Pakistan → UAE', apostille: false, note: 'HEC Online → MOFA Pakistan → UAE Embassy Unified' },
  { value: 'Philippines', label: 'Philippines → UAE', apostille: false, note: 'PSA / CHED → DFA → UAE Embassy Manila → UAE MOFA' },
  { value: 'United Kingdom', label: 'United Kingdom → UAE', apostille: false, note: 'Solicitor → FCDO → UAE Embassy London Unified' },
  { value: 'United States', label: 'United States → UAE', apostille: false, note: 'State Auth → US State Dept → UAE Mission Unified' },
  { value: 'Egypt', label: 'Egypt → UAE', apostille: false, note: 'Issuing Ministry → MOFA Egypt → UAE Embassy → UAE MOFA' },
  { value: 'Global Hague Apostille', label: 'UAE / International → Hague Apostille Destination', apostille: true, note: 'Single-stage Hague Apostille — bilateral embassy stamp bypassed' },
];

const SERVICE_OPTIONS = [
  { value: 'educational-attestation', label: 'Academic Credentials', desc: 'Degrees, diplomas & transcripts', reqCat: 'educational' },
  { value: 'personal-attestation', label: 'Civil & Personal', desc: 'Marriage, birth & PCC', reqCat: 'personal' },
  { value: 'commercial-attestation', label: 'Corporate & Trade', desc: 'POAs, resolutions & invoices', reqCat: 'commercial' },
  { value: 'legal-translation', label: 'MOJ Legal Translation', desc: 'From AED 29 / page', reqCat: 'translation' },
];

const EMIRATES_LIST = ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Ras Al Khaimah', 'Fujairah', 'Umm Al Quwain'];

export function LivePreviewWizardForm({ ar = false }) {
  const nav = useNavigate();
  const [step, setStep] = useState(0);
  const [origin, setOrigin] = useState('India');
  const [serviceSlug, setServiceSlug] = useState('educational-attestation');
  const [docCount, setDocCount] = useState(1);
  const [includePickup, setIncludePickup] = useState(false);
  const [pickupEmirate, setPickupEmirate] = useState('Dubai');
  const [expedited, setExpedited] = useState(false);
  const [business, setBusiness] = useState(false);
  const [est, setEst] = useState(null);
  const [loading, setLoading] = useState(false);

  const selectedOrigin = CORRIDOR_OPTIONS.find((c) => c.value === origin) || CORRIDOR_OPTIONS[0];
  const selectedSvc = SERVICE_OPTIONS.find((s) => s.value === serviceSlug) || SERVICE_OPTIONS[0];

  useEffect(() => {
    let live = true;
    setLoading(true);
    post('/api/public/estimate', {
      serviceSlug,
      docCount,
      pickupEmirate: includePickup ? pickupEmirate : undefined,
      deliveryEmirate: includePickup ? pickupEmirate : undefined,
      expedited,
      apostille: selectedOrigin.apostille,
      business,
    })
      .then((r) => live && setEst(r.estimate))
      .catch(() => {})
      .finally(() => live && setLoading(false));
    return () => { live = false; };
  }, [serviceSlug, docCount, includePickup, pickupEmirate, expedited, selectedOrigin.apostille, business]);

  const stepLabels = ar
    ? ['1. المسار والمستند', '2. الاستلام والعدد', '3. ملخص التكلفة']
    : ['Step 1 of 3 · Route', 'Step 2 of 3 · Logistics', 'Step 3 of 3 · Estimate'];

  return (
    <aside className="wizard-card" aria-label="Interactive document route and cost estimator">
      <div className="row between" style={{ marginBottom: 10 }}>
        <b style={{ fontSize: 13.5, color: '#0F2544' }}>
          {ar ? 'تقدير المسار والرسوم الفوري' : 'Route & Fee Estimator'}
        </b>
        <span style={{ fontSize: 11.5, fontWeight: 700, color: '#0B877D' }}>{stepLabels[step]}</span>
      </div>

      <div className="wizard-step-dots" role="tablist" aria-label="Estimator steps">
        {[0, 1, 2].map((idx) => (
          <button
            key={idx}
            type="button"
            className="wizard-step-pill"
            onClick={() => setStep(idx)}
            aria-label={`Step ${idx + 1}`}
            style={{ border: 0, padding: 0, cursor: 'pointer' }}
          >
            <motion.i initial={false} animate={{ width: idx <= step ? '100%' : '0%' }} transition={{ duration: 0.2 }} />
          </button>
        ))}
      </div>

      <TransitionPanel activeIndex={step}>
        {step === 0 && (
          <div className="col" style={{ gap: 12 }}>
            <CustomSelect
              id="wiz-origin"
              label={ar ? 'مسار الدولة والوجهة' : 'Document jurisdiction route'}
              value={origin}
              onChange={setOrigin}
              options={CORRIDOR_OPTIONS.map((c) => ({ value: c.value, label: c.label }))}
            />
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6, color: '#0F2544' }}>
                {ar ? 'نوع المستند' : 'Document category'}
              </div>
              <RadioGroupCards name="Document category" value={serviceSlug} onChange={setServiceSlug} options={SERVICE_OPTIONS} />
            </div>
            <div className="tiny muted" style={{ background: '#F8FAFC', padding: '9px 11px', borderRadius: 8, border: '1px solid #E2E8F0' }}>
              <b style={{ color: '#0F2544' }}>Required Sequence:</b> {selectedOrigin.note}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="col" style={{ gap: 14 }}>
            <FramerSlider
              label={ar ? 'عدد المستندات' : 'Number of documents'}
              value={docCount}
              min={1}
              max={15}
              onChange={setDocCount}
              unit={docCount === 1 ? ' doc' : ' docs'}
            />
            <SpringToggle
              checked={includePickup}
              onChange={setIncludePickup}
              label="3. Add optional pickup & delivery (only if needed)"
              hint="Not required for digital MOFA or Dubai desk drop-off"
            />
            {includePickup && (
              <CustomSelect
                id="wiz-emirate"
                label={ar ? 'إمارة الاستلام والتسليم الاختياري' : 'Optional pickup & return emirate'}
                value={pickupEmirate}
                onChange={setPickupEmirate}
                options={EMIRATES_LIST}
              />
            )}
            <SpringToggle
              checked={business}
              onChange={setBusiness}
              label="Corporate / HR volume tariff"
              hint="AED 19 platform charge per packet for registered organisations"
            />
          </div>
        )}

        {step === 2 && (
          <div className="col" style={{ gap: 10 }}>
            {loading || !est ? (
              <div className="col gap-s">
                <ShimmerSkeleton height={20} />
                <ShimmerSkeleton height={16} width="78%" />
                <ShimmerSkeleton height={44} />
              </div>
            ) : (
              <>
                <div className="row between">
                  <b style={{ fontSize: 14 }}>{est.service.name_en}</b>
                  <span className="badge">Indicative Estimate</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <div style={{ background: '#F0F9FF', padding: '10px 12px', borderRadius: 10, border: '1px solid #BAE6FD' }}>
                    <div className="tiny muted">1. Fixed Govt Fees (0% markup)</div>
                    <div style={{ fontSize: 17, fontWeight: 800, color: '#0481C4' }}>
                      <AnimatedNumber value={est.pass_through_total} prefix="AED " decimals={2} />
                    </div>
                  </div>
                  <div style={{ background: '#ECFEFC', padding: '10px 12px', borderRadius: 10, border: '1px solid #99F6E4' }}>
                    <div className="tiny muted">2. Platform Fee + 5% VAT</div>
                    <div style={{ fontSize: 17, fontWeight: 800, color: '#0B877D' }}>
                      <AnimatedNumber value={est.subtotal_fee + est.vat} prefix="AED " decimals={2} />
                    </div>
                  </div>
                </div>
                {est.authority_estimate_days && (
                  <div className="tiny muted row gap-s">
                    <Clock size={13} color="#0B877D" />
                    <span>Estimated processing window: <b>{est.authority_estimate_days.min}–{est.authority_estimate_days.max} working days</b></span>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </TransitionPanel>

      <div className="wizard-summary-box" style={{ background: '#F4F7FC', borderColor: '#DCE4F0' }}>
        <div className="row between" style={{ flexWrap: 'nowrap', gap: 10 }}>
          <div>
            <div className="tiny muted">
              Emirattest Direct ({business ? 'AED 19 B2B' : 'AED 39 flat'}) + exact govt fees ({docCount} doc{docCount > 1 ? 's' : ''} · {pickupEmirate})
            </div>
            <div style={{ fontSize: 23, fontWeight: 800, letterSpacing: '-0.03em', color: '#0F2544' }}>
              {est ? <AnimatedNumber value={est.total} prefix="AED " decimals={2} /> : <CorporateSpinner label="Calculating..." />}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
            <span className="badge" style={{ background: '#FFFBEB', color: '#B4690E', borderColor: '#FDE68A', fontSize: 10.5 }}>
              Save ~AED 210+ vs agencies
            </span>
            <span className="badge green" style={{ fontSize: 10 }}>0% Govt Markup</span>
          </div>
        </div>
      </div>

      <div className="row between mt" style={{ gap: 8, flexWrap: 'nowrap' }}>
        {step > 0 ? (
          <button type="button" className="btn ghost sm" onClick={() => setStep((s) => s - 1)}>
            <ChevronLeft size={15} /> Back
          </button>
        ) : (
          <Link to={`/requirements?category=${selectedSvc.reqCat}`} className="small" style={{ fontWeight: 600 }}>
            Inspect route requirements →
          </Link>
        )}

        {step < 2 ? (
          <button type="button" className="btn sm" onClick={() => setStep((s) => s + 1)}>
            Continue <ChevronRight size={15} />
          </button>
        ) : (
          <button type="button" className="btn sm" onClick={() => nav(`/calculator?service=${serviceSlug}`)}>
            Itemised Breakdown <ArrowRight size={14} />
          </button>
        )}
      </div>
      <div className="tiny muted" style={{ marginTop: 10, lineHeight: 1.5 }}>
        Official authority fees separated at exact cost under UAE Decree-Law 14/2023. Final quotation reviewed before payment.
      </div>
    </aside>
  );
}

/* ============================================================================
   2. Linear 4-Stage Execution Pipeline + Pre-Collection Readiness Checklist
   ============================================================================ */
const PIPELINE_STAGES = [
  {
    num: '01',
    short: 'Verify',
    title: 'Route Mapping & Pre-Submission Audit',
    body: 'Confirm exact embassy legalisation or Hague Apostille stages based on issuing country and destination. Name spelling, lamination status, transcript completeness, and validity windows are verified before collection.',
    deliverable: 'Verified route checklist & readiness clearance',
    sla: 'Same business day (within 4 business hours)',
  },
  {
    num: '02',
    short: 'Quote',
    title: 'Itemised Quotation & Desk Selection',
    body: 'Review a fixed, line-by-line quotation separating official government pass-through charges (0% markup), courier legs, and coordination fees. Choose Emirattest Direct or an audited clearing partner before paying.',
    deliverable: 'Approved quotation with CBUAE split-payment protection',
    sla: 'Standard quotation issued within 1 business day',
  },
  {
    num: '03',
    short: 'Legalise',
    title: 'Sealed Collection & Authority Filing',
    body: 'Originals are sealed in numbered tamper-evident security pouches at pickup with dual-party handover proof. Every home-ministry, embassy, and UAE MOFA receipt is logged in real time.',
    deliverable: 'Tamper-evident custody log & official counter receipts',
    sla: 'Tracked live across web, mobile & WhatsApp',
  },
  {
    num: '04',
    short: 'Deliver',
    title: 'ID-Verified Return & Digital Verification Seal',
    body: 'Attested originals are returned directly to the authorised recipient with identity confirmation, accompanied by a permanent Completion Pack and zero-PII SHA-256 verification seal.',
    deliverable: 'Attested originals + verifiable digital Completion Pack',
    sla: 'Retained privately under UAE PDPL 45/2021 controls',
  },
];

const CHECKLIST_DEFAULT = [
  { id: 'orig', label: 'Original certificate is clean and unlaminated', note: 'Laminated originals cannot accept official embassy or MOFA stamps.' },
  { id: 'pass', label: 'Holder name matches passport bio-page spelling', note: 'Spelling variances are flagged prior to dispatch so affidavits can be prepared.' },
  { id: 'dest', label: 'Issuing jurisdiction and target country confirmed', note: 'Determines full diplomatic legalisation vs Hague Apostille routing.' },
  { id: 'addr', label: 'UAE collection address and recipient ID ready', note: 'Dual-party handover recorded in a numbered tamper-evident security pouch.' },
];

export function ExecutionPipelineShowcase() {
  const [active, setActive] = useState(0);
  const [checked, setChecked] = useState({ orig: true, pass: true, dest: false, addr: false });
  const doneCount = Object.values(checked).filter(Boolean).length;
  const stage = PIPELINE_STAGES[active];

  return (
    <div className="col" style={{ gap: 20 }}>
      <div className="pipeline-steps-nav" role="tablist" aria-label="Execution workflow stages">
        {PIPELINE_STAGES.map((st, idx) => (
          <button
            key={st.num}
            type="button"
            role="tab"
            aria-selected={active === idx}
            className={`pipeline-step-btn ${active === idx ? 'active' : ''}`}
            onClick={() => setActive(idx)}
          >
            <div className="pipeline-step-num">STAGE {st.num}</div>
            <b style={{ display: 'block', fontSize: 15, color: '#0F2544' }}>{st.short}</b>
            <span className="tiny muted" style={{ display: 'block', marginTop: 3 }}>{st.title}</span>
          </button>
        ))}
      </div>

      <div className="grid g2" style={{ gap: 20, alignItems: 'stretch' }}>
        <div className="card" style={{ padding: 26, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <TransitionPanel activeIndex={active}>
            <div>
              <div className="tiny" style={{ fontFamily: 'var(--em-font-mono)', fontWeight: 700, color: '#0B877D', marginBottom: 8 }}>
                EXECUTION STAGE {stage.num} OF 04 · {stage.short.toUpperCase()}
              </div>
              <h3 style={{ fontSize: 22, letterSpacing: '-0.025em', marginBottom: 10, color: '#0F2544' }}>{stage.title}</h3>
              <p className="muted" style={{ fontSize: 14.5, lineHeight: 1.72, marginBottom: 18 }}>{stage.body}</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 8, padding: '10px 12px' }}>
                  <div className="tiny muted">Stage Output</div>
                  <b style={{ fontSize: 12.5, color: '#0F2544' }}>{stage.deliverable}</b>
                </div>
                <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 8, padding: '10px 12px' }}>
                  <div className="tiny muted">Service Standard</div>
                  <b style={{ fontSize: 12.5, color: '#0B877D' }}>{stage.sla}</b>
                </div>
              </div>
            </div>
          </TransitionPanel>
          <div className="row between mt2" style={{ paddingTop: 14, borderTop: '1px solid #E2E8F0' }}>
            <button type="button" className="btn ghost sm" onClick={() => setActive((s) => (s + 3) % 4)}>
              <ChevronLeft size={15} /> Previous
            </button>
            <button type="button" className="btn sm" onClick={() => setActive((s) => (s + 1) % 4)}>
              Next Stage <ChevronRight size={15} />
            </button>
          </div>
        </div>

        <div className="card" style={{ padding: 26 }}>
          <div className="row between" style={{ marginBottom: 10 }}>
            <div>
              <div className="tiny" style={{ fontWeight: 700, color: '#0B877D', letterSpacing: '.08em', textTransform: 'uppercase' }}>Pre-Collection Readiness</div>
              <h3 style={{ margin: '4px 0 0', fontSize: 18 }}>Verify before courier pickup</h3>
            </div>
            <span className="badge green">{doneCount} / {CHECKLIST_DEFAULT.length} ready</span>
          </div>
          <ProgressIndicator value={doneCount} max={CHECKLIST_DEFAULT.length} label="Submission readiness" />
          <div className="col mt" style={{ gap: 8 }}>
            {CHECKLIST_DEFAULT.map((item) => {
              const on = !!checked[item.id];
              return (
                <label
                  key={item.id}
                  style={{
                    display: 'flex',
                    gap: 10,
                    alignItems: 'flex-start',
                    padding: '9px 12px',
                    borderRadius: 9,
                    border: `1px solid ${on ? '#99F6E4' : '#E2E8F0'}`,
                    background: on ? '#F0FDFA' : '#FFFFFF',
                    cursor: 'pointer',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={() => setChecked((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                    style={{ marginTop: 3, width: 16, height: 16, accentColor: '#0B877D' }}
                  />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#0F2544' }}>{item.label}</div>
                    <div className="tiny muted">{item.note}</div>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   3. Worldwide Document Corridors + Verified Official UAE Authority Fee Index
   ============================================================================ */
export function InteractiveChainBuilder({ intelligence }) {
  const [selectedCorridorId, setSelectedCorridorId] = useState('india-uae');
  const [routeFilter, setRouteFilter] = useState('all');
  const [tablePage, setTablePage] = useState(1);

  if (!intelligence) {
    return (
      <div className="card">
        <ShimmerSkeleton height={26} width="45%" />
        <div className="corridor-stage-grid">
          <ShimmerSkeleton height={104} />
          <ShimmerSkeleton height={104} />
          <ShimmerSkeleton height={104} />
        </div>
      </div>
    );
  }

  const corridors = intelligence.corridors || [];
  const active = corridors.find((c) => c.id === selectedCorridorId) || corridors[0];
  const jurisdictionList = (intelligence.gcc_apostille_split || []).filter((g) =>
    routeFilter === 'all' ? true : routeFilter === 'apostille' ? g.hague_member : !g.hague_member
  );

  const pageSize = 4;
  const totalPages = Math.ceil(corridors.length / pageSize);
  const pageRows = corridors.slice((tablePage - 1) * pageSize, tablePage * pageSize);

  return (
    <div className="col" style={{ gap: 24 }}>
      {/* Active Jurisdiction Chain Viewer */}
      <div className="card" style={{ padding: 26 }}>
        <div className="row between" style={{ marginBottom: 14 }}>
          <div>
            <span className="corp-eyebrow" style={{ marginBottom: 4 }}>VERIFIED AUTHORITY CHAINS</span>
            <h3 style={{ fontSize: 20, margin: 0 }}>Document Legalisation Sequence by Jurisdiction</h3>
          </div>
          <span className="badge">Updated {intelligence.updated_on}</span>
        </div>

        <div className="chain-corridor-pills" role="tablist" aria-label="Select document route">
          {corridors.map((c) => {
            const isSel = c.id === active.id;
            const flagCode = c.code === 'SA' ? 'sa' : (ORIGIN_NAME_TO_CODE[c.origin] || (c.code || 'in').toLowerCase());
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={isSel}
                className={`chain-corridor-pill ${isSel ? 'active' : ''}`}
                onClick={() => setSelectedCorridorId(c.id)}
              >
                <CountryFlag code={flagCode} name={c.origin} size="xs" />
                <span>{c.code === 'SA' ? 'Hague Apostille Desk' : `${c.origin} → UAE`}</span>
              </button>
            );
          })}
        </div>

        <TransitionPanel activeIndex={active.id}>
          <div className="corridor-stage-grid">
            {active.stages.map((st, idx) => (
              <div key={st.step} className={`corridor-stage-card colorful-stage-${(idx % 4) + 1}`}>
                <div className="row between" style={{ marginBottom: 8 }}>
                  <span className="tiny muted" style={{ fontWeight: 700 }}>Stage {st.step}</span>
                  <span className="badge green" style={{ fontFamily: 'var(--em-font-mono)' }}>~AED {st.fee_aed}</span>
                </div>
                <b style={{ display: 'block', fontSize: 13.5, marginBottom: 4, color: '#0F2544' }}>{st.name}</b>
                <div className="tiny muted" style={{ marginBottom: 8 }}>{st.authority}</div>
                <div className="tiny" style={{ fontWeight: 700, color: '#0B877D' }}>Est. {st.days}</div>
              </div>
            ))}
          </div>

          <div className="row between mt" style={{ background: '#F8FAFD', border: '1px solid #D8E2EE', borderRadius: 10, padding: '14px 16px', gap: 16 }}>
            <div style={{ maxWidth: 740 }}>
              <div className="row gap-s" style={{ marginBottom: 4 }}>
                <Info size={14} color="#0B877D" />
                <b style={{ fontSize: 13, color: '#0F2544' }}>Regulatory Desk Note ({active.origin} → {active.destination})</b>
              </div>
              <p className="small muted" style={{ margin: 0 }}>{active.regulatory_note}</p>
            </div>
            <div style={{ textAlign: 'end', flexShrink: 0 }}>
              <div className="tiny muted">Official Pass-Through + Emirattest Fee</div>
              <div style={{ fontSize: 17, fontWeight: 800, color: '#0F2544', fontVariantNumeric: 'tabular-nums' }}>
                AED {active.official_pass_through_aed} <span className="muted" style={{ fontWeight: 500 }}>+</span>{' '}
                <span style={{ color: '#0B877D' }}>AED {active.emirattest_service_aed}</span>
              </div>
              <div className="tiny muted">Std {active.turnaround_standard} · Priority {active.turnaround_express}</div>
            </div>
          </div>
        </TransitionPanel>
      </div>

      {/* Worldwide Diplomatic Legalisation vs Hague Apostille Reference */}
      <div className="card" style={{ padding: 26 }}>
        <div className="row between">
          <div>
            <h3 style={{ fontSize: 20, margin: 0 }}>Diplomatic legalisation vs. Hague Apostille jurisdictions</h3>
          </div>
          <FilterTags
            selected={routeFilter}
            onToggle={setRouteFilter}
            tags={[
              { value: 'all', label: 'All Reference Jurisdictions' },
              { value: 'non-apostille', label: 'Full Diplomatic Legalisation' },
              { value: 'apostille', label: 'Hague Apostille Members' },
            ]}
          />
        </div>
        <p className="small muted mt" style={{ marginBottom: 4 }}>
          From our Dubai &amp; Abu Dhabi operations desk, Emirattest routes documents inbound into the UAE and outbound to destinations worldwide — distinguishing jurisdictions requiring full bilateral embassy legalisation from Hague Apostille countries.
        </p>
        <div className="gcc-split-grid">
          {jurisdictionList.map((g) => (
            <div
              key={g.code}
              className="card flat gcc-flag-card"
              style={{
                background: g.code === 'AE' ? '#ECFEFC' : g.hague_member ? '#EFF6FF' : '#FFFFFF',
                borderColor: g.code === 'AE' ? '#0B877D' : g.hague_member ? '#93C5FD' : '#CBD5E1',
                borderTopWidth: 3,
                borderTopColor: g.code === 'AE' ? '#0B877D' : g.hague_member ? '#1D4ED8' : '#0481C4',
              }}
            >
              <div className="row between" style={{ marginBottom: 10, gap: 8 }}>
                <div className="row gap-s" style={{ alignItems: 'center' }}>
                  <CountryFlag code={g.code} name={g.country} size="sm" />
                  <b style={{ fontSize: 14.5, color: '#0F2544' }}>{g.country}</b>
                </div>
                <span className={`badge ${g.hague_member ? 'blue' : 'green'}`}>
                  {g.hague_member ? 'Hague Apostille' : 'Diplomatic Route'}
                </span>
              </div>
              <p className="small muted" style={{ marginBottom: 10 }}>{g.summary}</p>
              <div className="tiny" style={{ fontFamily: 'var(--em-font-mono)', color: '#0F2544' }}>
                MOFA Personal: <b>AED {g.official_mofa_personal_aed}</b> · Commercial: <b>AED {g.official_mofa_commercial_aed}</b>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* UAE Monthly Document Price Index + Official Authority Reference Schedule */}
      <div className="card" style={{ padding: 26 }}>
        <div className="row between mb">
          <div>
            <h3 style={{ fontSize: 20, margin: 0 }}>UAE monthly document fee index (AED)</h3>
          </div>
          <AnimatedTooltip text="Emirattest applies 0% commission to official pass-through authority fees per CBUAE Circular 15/2021.">
            <span className="badge green" style={{ cursor: 'help' }}>
              <ShieldCheck size={13} /> 0% Markup on Official Fees
            </span>
          </AnimatedTooltip>
        </div>

        <div className="mobile-scroll-hint">Swipe horizontally to view all AED fees →</div>
        <div className="tablewrap">
          <table>
            <thead>
              <tr>
                <th>Corridor</th>
                <th>Route Type</th>
                <th className="num">Official Govt Pass-Through</th>
                <th className="num">Dubai Market All-In Range</th>
                <th className="num">Emirattest Fixed Fee</th>
                <th>Estimated Window</th>
              </tr>
            </thead>
            <tbody>
              {pageRows.map((row) => {
                const origCode = ORIGIN_NAME_TO_CODE[row.origin] || (row.code || 'in').toLowerCase();
                const destCode = ORIGIN_NAME_TO_CODE[row.destination] || 'ae';
                return (
                  <tr key={row.id}>
                    <td>
                      <div className="row gap-s" style={{ alignItems: 'center', flexWrap: 'nowrap' }}>
                        <CorridorFlagPair originCode={origCode} destCode={destCode} size="xs" />
                        <b>{row.origin} → {row.destination}</b>
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${row.hague_applicable_for_uae ? 'blue' : 'green'}`}>
                        {row.hague_applicable_for_uae ? 'Hague Apostille' : 'Embassy + MOFA'}
                      </span>
                    </td>
                    <td className="num">AED {row.official_pass_through_aed}</td>
                    <td className="num muted">AED {row.market_service_range_aed}</td>
                    <td className="num"><b style={{ color: '#0B877D' }}>AED {row.emirattest_service_aed}</b></td>
                    <td className="small">{row.turnaround_standard}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <Pagination page={tablePage} totalPages={totalPages} onChange={setTablePage} />

        {/* Verified UAE Official Authority Pass-Through Schedule */}
        <div className="mt2" style={{ borderTop: '1px solid #D8E2EE', paddingTop: 18 }}>
          <div className="row between mb" style={{ gap: 10 }}>
            <b style={{ fontSize: 14, color: '#0F2544' }}>Verified UAE official authority &amp; market reference schedule (0% markup on govt fees)</b>
            <span className="tiny muted">Verified Dec 2026 · mofa.gov.ae · dubailand.gov.ae · icp.gov.ae · mohesr.gov.ae · dubaipolice.gov.ae</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(215px, 1fr))', gap: 10 }}>
            {[
              ['UAE MOFA Personal / Degree', 'AED 150', 'Per doc (Degree + Transcript = 2 docs)', '#0481C4', '#F0F9FF'],
              ['UAE MOFA Invoice / COO (eDAS 2.0)', 'AED 150', 'Dubai Chamber COO = AED 100', '#0B877D', '#ECFEFC'],
              ['UAE MOFA Corporate POA / MoA', 'AED 2,000', 'Notary AED 120 + MoJ AED 100', '#1D4ED8', '#EFF6FF'],
              ['MOJ Certified Legal Translation', 'AED 29 / pg', 'Arabic ⇄ English (Volume AED 24/pg)', '#E11D48', '#FFF1F2'],
              ['India → UAE Full Delhi Chain', 'AED 350', 'Notary + SDM + MEA + UAE Embassy & MOFA in Delhi', '#D97706', '#FFFBEB'],
              ['MoHESR Degree Equivalency', 'AED 350 + 100', 'MOHESR PSV + Bachelor', '#4F46E5', '#EEF2FF'],
              ['Emirates ID Renewal (2-Yr ICP)', 'AED 300', 'AED 100/yr + AED 100 Smart Services', '#0481C4', '#F0F9FF'],
              ['Dubai Police Clearance (PCC)', 'AED 220', 'UAE Residents · AED 320 Abroad', '#059669', '#ECFDF5'],
              ['Family Visa Renewal (2-Yr Adult)', 'AED 1,037', 'GDRFA + Medical (Child ~AED 764)', '#E11D48', '#FFF1F2'],
              ['Golden Visa 10-Yr (DLD Property)', 'AED 9,884.75', 'Incl. DLD, 10-yr EID AED 1,153 & Med', '#D97706', '#FFFBEB'],
              ['Golden Visa 10-Yr (Salary Track)', 'AED 3,800–4,800', 'GDRFA + 10-yr EID + Medical', '#1D4ED8', '#EFF6FF'],
            ].map(([lbl, amt, sub, tone, tint]) => (
              <div key={lbl} style={{ padding: '11px 13px', borderRadius: 10, background: tint, border: `1px solid ${tone}33`, borderTop: `3px solid ${tone}` }}>
                <div className="tiny" style={{ fontWeight: 700, color: '#334155' }}>{lbl}</div>
                <div style={{ fontSize: 16.5, fontWeight: 800, color: tone, margin: '3px 0', fontVariantNumeric: 'tabular-nums' }}>{amt}</div>
                <div className="tiny muted">{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   4. Clean Corporate Governance Seal Card (Zero Spinning Conic Gimmick)
   ============================================================================ */
export function GovernanceComplianceCard({ compliance }) {
  const items = compliance || [
    { code: 'DET-8299003', title: 'Documents Clearing Services Framework (8299.85)' },
    { code: 'CBUAE-RPSCS', title: 'CBUAE Circular 15/2021 Split-Payment Escrow' },
    { code: 'LAW-14-2023', title: 'UAE Digital Commerce Law — Zero Hidden Surcharges' },
    { code: 'PDPL-45-2021', title: 'UAE PDPL Encrypted Document Vault' },
  ];

  return (
    <div className="governance-card">
      <div className="row between" style={{ marginBottom: 12 }}>
        <div className="row gap-s">
          <BadgeCheck size={19} color="#0B877D" />
          <b style={{ fontSize: 15, color: '#0F2544' }}>UAE Statutory Governance &amp; Accountability</b>
        </div>
        <span className="badge green">Private Facilitator</span>
      </div>
      <div className="col" style={{ gap: 8 }}>
        {items.map((it) => (
          <div key={it.code} className="row between" style={{ padding: '8px 10px', borderRadius: 8, background: '#F8FAFC', border: '1px solid #E2E8F0', gap: 8, flexWrap: 'nowrap' }}>
            <div style={{ fontSize: 12.5, fontWeight: 600, color: '#0F2544' }}>{it.title}</div>
            <span className="kbd-chip" style={{ flexShrink: 0 }}>{it.code}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   5. Live Chain-of-Custody Progression Card
   ============================================================================ */
const SAMPLE_CUSTODY = [
  { stage: 'Sealed Pickup (Dubai)', owner: 'Emirattest Field Courier', status: 'Completed', kind: 'green' },
  { stage: 'Issuing Embassy Counter Filing', owner: 'Emirattest Direct Desk', status: 'Receipt Logged', kind: 'green' },
  { stage: 'UAE MOFA Attestation (AED 150)', owner: 'Authority Counter', status: 'In Progress', kind: 'blue' },
  { stage: 'ID-Verified Sealed Return', owner: 'Authorised Recipient', status: 'Scheduled', kind: 'amber' },
];

export function CardStatusListTracker() {
  return (
    <div className="status-list-card">
      <div className="row between" style={{ marginBottom: 8 }}>
        <b style={{ fontSize: 14, color: '#0F2544' }}>Chain-of-Custody Audit Trail</b>
        <span className="badge">Dual-Party Proof</span>
      </div>
      {SAMPLE_CUSTODY.map((row) => (
        <div key={row.stage} className="status-list-row">
          <FileCheck2 size={16} color={row.kind === 'green' ? '#0B877D' : row.kind === 'blue' ? '#1D4ED8' : '#B45309'} />
          <div className="grow">
            <div style={{ fontSize: 13, fontWeight: 700, color: '#0F2544' }}>{row.stage}</div>
            <div className="tiny muted">{row.owner}</div>
          </div>
          <span className={`badge ${row.kind}`}>{row.status}</span>
        </div>
      ))}
    </div>
  );
}

/* ============================================================================
   6. Clean Corporate Intake Dialog Modal (Exact Uploaded Logo)
   ============================================================================ */
const WELCOME_TRACKS = [
  { id: 'ind', title: 'Academic & Personal Attestation', desc: 'Degrees, marriage, birth & PCC legalised into or out of the UAE worldwide.', to: '/requirements', icon: Globe2 },
  { id: 'fam', title: 'Family Residency & UAE Golden Visa', desc: 'Spouse/dependant sponsorship and AED 2M property Bank NOC documentation.', to: '/services/golden-visa', icon: ShieldCheck },
  { id: 'biz', title: 'Corporate HR, Legal & Agency Workspace', desc: 'Bulk CSV intake, role approval limits, consolidated billing & scoped API.', to: '/business', icon: Building2 },
  { id: 'prt', title: 'Licensed Partner & Clearing Network', desc: 'Apply to join our vetted UAE document clearing & translation network.', to: '/register', icon: Users },
];

export function WelcomeOnboardingModal({ open, onClose }) {
  const [selected, setSelected] = useState('ind');
  const nav = useNavigate();
  const track = WELCOME_TRACKS.find((t) => t.id === selected) || WELCOME_TRACKS[0];

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-back"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
          style={{ zIndex: 130 }}
        >
          <motion.div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label="Start with emirattest.com"
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            style={{ width: 'min(620px, 100%)', padding: 26 }}
          >
            <div className="row between" style={{ marginBottom: 14 }}>
              <img src="/brand/logo-light.webp" alt="emirattest.com" style={{ height: 34, width: 'auto' }} />
              <button type="button" className="btn ghost sm" onClick={onClose} aria-label="Close dialog"><X size={16} /></button>
            </div>
            <h2 style={{ fontSize: 22, letterSpacing: '-0.025em', marginBottom: 6 }}>Select your document requirement</h2>
            <p className="small muted">Go straight to verified country stages, official fee schedules, or corporate onboarding.</p>

            <div className="col mt" style={{ gap: 8 }}>
              {WELCOME_TRACKS.map((t) => {
                const IconComp = t.icon;
                const active = t.id === selected;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelected(t.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 14,
                      padding: '12px 14px',
                      borderRadius: 10,
                      border: `1.5px solid ${active ? '#0B877D' : '#E2E8F0'}`,
                      background: active ? '#F0FDFA' : '#FFFFFF',
                      textAlign: 'start',
                      cursor: 'pointer',
                    }}
                  >
                    <div className="mega-item-icon"><IconComp size={17} /></div>
                    <div className="grow">
                      <b style={{ display: 'block', fontSize: 13.5, color: '#0F2544' }}>{t.title}</b>
                      <span className="tiny muted">{t.desc}</span>
                    </div>
                    {active && <Check size={17} color="#0B877D" />}
                  </button>
                );
              })}
            </div>

            <div className="row between mt2">
              <button type="button" className="btn ghost sm" onClick={onClose}>
                <ChevronLeft size={15} /> Back
              </button>
              <button type="button" className="btn" onClick={() => { onClose(); nav(track.to); }}>
                Continue <ArrowUpRight size={15} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
