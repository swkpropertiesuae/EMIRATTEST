import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, BadgeCheck, Check, ChevronLeft, ChevronRight,
  Clock, FileCheck2, Fingerprint, Globe2, Lock, Pause, Play, QrCode,
  ScanLine, Stamp
} from 'lucide-react';
import { COUNTRY_CORRIDORS, CorridorFlagPair, CountryFlag } from './CompetitorPlus.jsx';

/* ============================================================================
   0. LIVING FLOATING BACKGROUND GRADIENTS (GPU-COMPOSITED · PALETTE-MATCHED)
   ============================================================================ */
export function FloatingGradientBackdrop({ variant = 'hero' }) {
  return (
    <div className={`ambient-float-layer variant-${variant}`} aria-hidden="true">
      <span className="ambient-orb orb-a" />
      <span className="ambient-orb orb-b" />
      <span className="ambient-orb orb-c" />
    </div>
  );
}

/* ============================================================================
   1. BESPOKE ANIMATED CONSULAR HERO STAGE (VISUAL-FIRST · ZERO CLUTTER)
   ============================================================================ */
const HERO_SCENARIOS = [
  {
    id: 'india-delhi',
    code: 'in',
    destCode: 'ae',
    tabLabel: 'India → UAE',
    docTitle: 'University Degree',
    docSubtitle: 'MOHRE Work Visa · Delhi Unified',
    serial: 'IND-DEL-8419',
    timeline: '5–8 days',
    govtAed: 'AED 350',
    platformAed: 'AED 39',
    routeSlug: 'educational-attestation',
    modeLabel: 'DELHI UNIFIED',
    stamps: [
      { id: 'notary', label: 'Notary', tone: 'cerulean' },
      { id: 'sdm', label: 'SDM Delhi', tone: 'indigo' },
      { id: 'mea', label: 'MEA India', tone: 'amber' },
      { id: 'mofa', label: 'Embassy + MOFA', tone: 'emerald' },
    ],
    sealBadge: 'UAE MOFA',
    hash: 'sha256:9f4a·8c2e',
  },
  {
    id: 'uae-digital',
    code: 'ae',
    destCode: 'ae',
    tabLabel: 'UAE MOFA',
    docTitle: 'Digital PCC & Birth',
    docSubtitle: 'Paperless Electronic MOFA QR',
    serial: 'UAE-DIG-3094',
    timeline: '~2 hrs',
    govtAed: 'AED 150',
    platformAed: 'AED 39',
    routeSlug: 'personal-attestation',
    modeLabel: 'PAPERLESS QR',
    stamps: [
      { id: 'ram', label: '0 B Scan', tone: 'cerulean' },
      { id: 'rule', label: 'PDF Valid', tone: 'indigo' },
      { id: 'pay', label: 'AED 150 Exact', tone: 'amber' },
      { id: 'qr', label: 'MOFA e-QR', tone: 'emerald' },
    ],
    sealBadge: 'DIGITAL QR',
    hash: 'sha256:3c7d·19e4',
  },
  {
    id: 'uk-london',
    code: 'gb',
    destCode: 'ae',
    tabLabel: 'UK → UAE',
    docTitle: 'UK Marriage & Degree',
    docSubtitle: 'FCDO + London Unified',
    serial: 'GBR-LDN-6120',
    timeline: '6–10 days',
    govtAed: 'AED 316',
    platformAed: 'AED 39',
    routeSlug: 'personal-attestation',
    modeLabel: 'LONDON UNIFIED',
    stamps: [
      { id: 'sol', label: 'Solicitor', tone: 'cerulean' },
      { id: 'fcdo', label: 'UK FCDO', tone: 'indigo' },
      { id: 'emb', label: 'UAE Embassy', tone: 'amber' },
      { id: 'mofa-uk', label: 'UAE MOFA', tone: 'emerald' },
    ],
    sealBadge: 'ATTESTED',
    hash: 'sha256:6b2e·50d1',
  },
  {
    id: 'corp-poa',
    code: 'ae',
    destCode: 'ap',
    tabLabel: 'Corp POA',
    docTitle: 'Commercial POA',
    docSubtitle: 'MOJ Arabic + MOFA Tariff',
    serial: 'UAE-POA-1182',
    timeline: '1–3 days',
    govtAed: 'AED 2,000',
    platformAed: 'AED 39',
    routeSlug: 'commercial-attestation',
    modeLabel: 'CORPORATE',
    stamps: [
      { id: 'moj', label: 'MOJ 29/pg', tone: 'cerulean' },
      { id: 'notary-ae', label: 'Notary', tone: 'indigo' },
      { id: 'chamber', label: 'eDAS / Trade', tone: 'amber' },
      { id: 'mofa-c', label: 'MOFA Corp', tone: 'emerald' },
    ],
    sealBadge: 'VERIFIED',
    hash: 'sha256:e41b·92c7',
  },
];

export function ConsularHeroStage({ ar = false }) {
  const nav = useNavigate();
  const stageRef = useRef(null);
  const inView = useInView(stageRef, { amount: 0.25 });
  const prefersReduced = useReducedMotion();

  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (prefersReduced || paused || !inView) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SCENARIOS.length);
    }, 6200);
    return () => clearInterval(timer);
  }, [prefersReduced, paused, inView]);

  const item = HERO_SCENARIOS[activeIdx];

  return (
    <div
      ref={stageRef}
      className="consular-stage-shell"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      aria-label={ar ? 'مسار تصديق الشهادات الحي' : 'Live animated certificate attestation preview'}
    >
      <div className="consular-stage-tabs" role="tablist" aria-label="Sample attestation routes">
        {HERO_SCENARIOS.map((sc, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={sc.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`consular-tab-btn ${active ? 'active' : ''}`}
              onClick={() => setActiveIdx(idx)}
            >
              <CountryFlag code={sc.code} name={sc.tabLabel} size="xs" />
              <span>{sc.tabLabel}</span>
            </button>
          );
        })}
        <button
          type="button"
          className="consular-pause-btn"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Resume animation' : 'Pause animation'}
        >
          {paused ? <Play size={12} /> : <Pause size={12} />}
        </button>
      </div>

      <div className="consular-folio-frame">
        <svg className="consular-guilloche-bg" viewBox="0 0 480 260" fill="none" aria-hidden="true">
          <defs>
            <pattern id="em-ledger-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(4,129,196,0.065)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="480" height="260" fill="url(#em-ledger-grid)" />
          <path d="M16 32 V16 H32 M448 16 H464 V32 M16 228 V244 H32 M448 244 H464 V228" stroke="rgba(15,37,68,0.16)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>

        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="consular-folio-content"
          >
            <div className="consular-folio-head">
              <div className="consular-folio-corridor">
                <CorridorFlagPair originCode={item.code} destCode={item.destCode} size="xs" />
                <span className="consular-mode-tag">{item.modeLabel}</span>
              </div>
              <span className="consular-zero-ram">
                <Lock size={11} /> 0 B Stored
              </span>
            </div>

            <div className="consular-cert-sheet">
              {!prefersReduced && inView && (
                <motion.div
                  key={`scan-${item.id}`}
                  className="consular-scan-beam"
                  aria-hidden="true"
                  initial={{ y: 0, opacity: 0 }}
                  animate={{ y: [4, 92, 4], opacity: [0, 0.9, 0.9, 0] }}
                  transition={{ duration: 3.4, ease: [0.16, 1, 0.3, 1], repeat: Infinity, repeatDelay: 2.0 }}
                />
              )}
              <div className="consular-cert-meta">
                <span className="consular-cert-serial">{item.serial}</span>
                <h3>{item.docTitle}</h3>
                <p>{item.docSubtitle}</p>
                <div className="consular-cert-lines" aria-hidden="true">
                  <span style={{ width: '82%' }} />
                  <span style={{ width: '58%' }} />
                </div>
              </div>

              <motion.div
                className="consular-emboss-seal"
                initial={prefersReduced ? { opacity: 1, scale: 1, rotate: -6 } : { opacity: 0, scale: 1.36, rotate: -18 }}
                animate={{ opacity: 1, scale: 1, rotate: -6 }}
                transition={{ duration: 0.42, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              >
                <svg viewBox="0 0 100 100" className="consular-seal-svg" aria-hidden="true">
                  <motion.circle
                    cx="50" cy="50" r="44"
                    fill="rgba(11,135,125,0.08)"
                    stroke="#0B877D"
                    strokeWidth="2.2"
                    strokeDasharray="4 2.5"
                    initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <circle cx="50" cy="50" r="35" fill="none" stroke="#0481C4" strokeWidth="1.4" />
                  <motion.path
                    d="M36 51 L46 61 L65 40"
                    fill="none"
                    stroke="#0B877D"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.36, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
                  />
                </svg>
                <span className="consular-seal-caption">{item.sealBadge}</span>
              </motion.div>
            </div>

            <div className="consular-stamp-track" aria-label="Attestation stages">
              {item.stamps.map((st, sIdx) => (
                <motion.div
                  key={st.id}
                  className={`consular-stamp-node tone-${st.tone}`}
                  initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: 0.06 + sIdx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="consular-stamp-dot">
                    <Check size={11} strokeWidth={3} />
                  </div>
                  <b>{st.label}</b>
                </motion.div>
              ))}
            </div>

            <div className="consular-receipt-bar">
              <div className="consular-receipt-cols">
                <div className="consular-receipt-item">
                  <span>1. Govt</span>
                  <b>{item.govtAed}</b>
                </div>
                <div className="consular-receipt-plus" aria-hidden="true">+</div>
                <div className="consular-receipt-item accent">
                  <span>2. Fee</span>
                  <b>{item.platformAed}</b>
                </div>
                <div className="consular-receipt-time">
                  <Clock size={12} />
                  <span>{item.timeline}</span>
                </div>
              </div>
              <button
                type="button"
                className="consular-receipt-cta"
                onClick={() => nav(`/calculator?service=${item.routeSlug}`)}
              >
                <span>Quote</span>
                <ArrowUpRight size={14} />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ============================================================================
   2. SLOW SERENE DUAL-TRACK MARQUEE:
      Row 1 (125s): 18 Real-Flag Corridors
      Row 2 (105s): Legally Safe Architectural Department Monogram Seals
      (Custom neutral icons — NO official UAE falcon or trademarked govt emblems!)
   ============================================================================ */
function DepartmentCrest({ glyph, color }) {
  return (
    <svg viewBox="0 0 36 36" className="dept-crest-svg" aria-hidden="true">
      <rect x="1.5" y="1.5" width="33" height="33" rx="9" fill={`${color}14`} stroke={`${color}55`} strokeWidth="1.2" />
      {glyph === 'arch' && (
        <g stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 26 H27 M11 26 V16 M18 26 V14 M25 26 V16 M9 15 L18 10 L27 15" />
        </g>
      )}
      {glyph === 'scales' && (
        <g stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 9 V26 M13 26 H23 M11 13 H25 M11 13 L8.5 19 H13.5 Z M25 13 L22.5 19 H27.5 Z" />
        </g>
      )}
      {glyph === 'cap' && (
        <g stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 15 L18 10 L28 15 L18 20 Z M12 17.5 V23 C12 24.5 24 24.5 24 23 V17.5" />
        </g>
      )}
      {glyph === 'shield' && (
        <g stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 9 L26 12.5 V18.5 C26 23 22.5 26 18 27.5 C13.5 26 10 23 10 18.5 V12.5 Z" />
          <path d="M14.5 18.5 L17 21 L22 15.5" />
        </g>
      )}
      {glyph === 'globe' && (
        <g stroke={color} strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="18" r="8.5" />
          <ellipse cx="18" cy="18" rx="4" ry="8.5" />
          <path d="M10 18 H26" />
        </g>
      )}
      {glyph === 'stamp' && (
        <g stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="18" r="8.5" strokeDasharray="3 2" />
          <path d="M14.5 18.5 L17 21 L22 15.5" />
        </g>
      )}
    </svg>
  );
}

const AUTHORITY_DEPARTMENTS = [
  { code: 'ae', short: 'UAE MOFA', role: 'Attestation & eDAS', glyph: 'arch', color: '#0481C4', to: '/services/personal-attestation' },
  { code: 'ae', short: 'UAE MOJ', role: 'Legal Translation', glyph: 'scales', color: '#0B877D', to: '/services/legal-translation' },
  { code: 'ae', short: 'MOHESR', role: 'Degree Equivalency', glyph: 'cap', color: '#4F46E5', to: '/countries#mohesr' },
  { code: 'ae', short: 'MOHRE', role: 'Work Visa Filing', glyph: 'shield', color: '#0284C7', to: '/services/educational-attestation' },
  { code: 'ae', short: 'ICP · GDRFA', role: 'Residency & Family', glyph: 'shield', color: '#0F766E', to: '/services/personal-attestation' },
  { code: 'in', short: 'MEA · SDM India', role: 'Delhi Unified Chain', glyph: 'stamp', color: '#D97706', to: '/countries?code=IN' },
  { code: 'gb', short: 'UK FCDO', role: 'London Legalisation', glyph: 'arch', color: '#1D4ED8', to: '/countries?code=GB' },
  { code: 'us', short: 'US Dept. of State', role: 'Federal Auth', glyph: 'arch', color: '#1E40AF', to: '/countries?code=US' },
  { code: 'ph', short: 'DFA · PSA Manila', role: 'Civil & CHED', glyph: 'stamp', color: '#0481C4', to: '/countries?code=PH' },
  { code: 'pk', short: 'HEC · MOFA PK', role: 'Degree & NADRA', glyph: 'cap', color: '#059669', to: '/countries?code=PK' },
  { code: 'ca', short: 'Global Affairs CA', role: 'Ottawa Auth', glyph: 'globe', color: '#B91C1C', to: '/countries?code=CA' },
  { code: 'au', short: 'DFAT Australia', role: 'Canberra Auth', glyph: 'globe', color: '#0369A1', to: '/countries?code=AU' },
  { code: 'ap', short: 'Hague Apostille', role: 'Outbound Treaty', glyph: 'globe', color: '#4338CA', to: '/countries' },
];

export function CorridorMarqueeBand({ onPickCountry }) {
  const nav = useNavigate();

  const handleCountryClick = (code) => {
    if (onPickCountry) {
      onPickCountry(code);
      const el = document.getElementById('country-corridors');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      nav(`/countries?code=${code}`);
    }
  };

  return (
    <section className="marquee-band" aria-label="International attestation corridors and official submission departments">
      <div className="marquee-header wrap">
        <div className="marquee-live-pill">
          <span className="marquee-pulse-dot" aria-hidden="true" />
          <b>18 Corridors &amp; Submission Authorities</b>
        </div>
        <Link to="/countries" className="marquee-all-link">
          All 18 countries <ArrowRight size={14} />
        </Link>
      </div>

      {/* Row 1: Slow Serene Real-Flag Corridors (125s) */}
      <div className="marquee-viewport">
        <div className="marquee-track track-forward">
          {[0, 1].map((dup) => (
            <div key={dup} className="marquee-group" aria-hidden={dup === 1}>
              {COUNTRY_CORRIDORS.map((c) => {
                const shortName = c.name.replace(' → UAE', '').replace('UAE MOFA & Hague Apostille', 'UAE MOFA');
                const priceTag = c.code === 'IN' ? 'AED 350 + 39'
                  : c.code === 'GB' ? 'AED 316 + 39'
                    : 'AED 150 + 39';
                return (
                  <button
                    key={`${dup}-${c.code}`}
                    type="button"
                    tabIndex={dup === 1 ? -1 : 0}
                    className="marquee-country-pill"
                    onClick={() => handleCountryClick(c.code)}
                  >
                    <CountryFlag code={c.code} name={shortName} size="sm" />
                    <span className="marquee-country-meta">
                      <b>{shortName} → UAE</b>
                      <small>{priceTag}</small>
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Slow Serene Legally Safe Department Monogram Badges (105s Reverse) */}
      <div className="marquee-viewport secondary-row">
        <div className="marquee-track track-reverse">
          {[0, 1].map((dup) => (
            <div key={dup} className="marquee-group" aria-hidden={dup === 1}>
              {AUTHORITY_DEPARTMENTS.map((dept) => (
                <Link
                  key={`${dup}-${dept.short}`}
                  to={dept.to}
                  tabIndex={dup === 1 ? -1 : 0}
                  className="marquee-dept-card"
                >
                  <DepartmentCrest glyph={dept.glyph} color={dept.color} />
                  <span className="marquee-dept-copy">
                    <b>{dept.short}</b>
                    <small>{dept.role}</small>
                  </span>
                  <CountryFlag code={dept.code} size="xs" />
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="marquee-legal-foot wrap">
        <span>Independent private facilitator (DET 8299003 / 8299.85). Authority names denote filing offices only — no government emblem or endorsement implied.</span>
      </div>
    </section>
  );
}

/* ============================================================================
   3. LIVE ANIMATED VISUAL WORKFLOW DIAGRAM (MINIMAL WORDS · SCHEMATIC FIRST)
   ============================================================================ */
const PIPELINE_STAGES = [
  {
    num: '01',
    id: 'route',
    tone: 'cerulean',
    title: 'Select Country',
    metric: '1 + 2 Split · 0% Markup',
    ctaLabel: 'Fee Calculator',
    ctaTo: '/calculator',
    icon: Globe2,
  },
  {
    num: '02',
    id: 'scan',
    tone: 'amber',
    title: '0 B Safe Scan',
    metric: 'RAM Pre-Check',
    ctaLabel: 'Free Safe Scan',
    ctaTo: '/mobile',
    icon: ScanLine,
  },
  {
    num: '03',
    id: 'stamps',
    tone: 'indigo',
    title: 'Embassy & MOFA',
    metric: '4-Stage Chain',
    ctaLabel: 'Country Chains',
    ctaTo: '/countries',
    icon: Stamp,
  },
  {
    num: '04',
    id: 'handover',
    tone: 'emerald',
    title: 'QR & Custody',
    metric: 'SHA-256 Seal',
    ctaLabel: 'Verify Seal',
    ctaTo: '/command-center',
    icon: FileCheck2,
  },
];

function WorkflowStageIllustration({ stageId, reduced }) {
  if (stageId === 'route') {
    return (
      <div className="wf-visual-card">
        <div className="wf-route-flags">
          <div className="wf-flag-bubble"><CountryFlag code="in" name="India" size="md" /><span>Origin</span></div>
          <svg viewBox="0 0 140 28" className="wf-route-connector" aria-hidden="true">
            <motion.path
              d="M6 14 H126"
              stroke="#0481C4"
              strokeWidth="2.5"
              strokeDasharray="6 5"
              strokeLinecap="round"
              animate={reduced ? undefined : { strokeDashoffset: [22, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
            />
            <path d="M120 8 L130 14 L120 20" fill="none" stroke="#0B877D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="wf-flag-bubble"><CountryFlag code="ae" name="UAE" size="md" /><span>UAE MOFA</span></div>
        </div>
        <div className="wf-ledger-rows">
          <div className="wf-ledger-row cerulean"><span><b>1.</b> Fixed Govt Receipts</span><strong>AED 350</strong></div>
          <div className="wf-ledger-row emerald"><span><b>2.</b> Platform Charge</span><strong>AED 39</strong></div>
          <div className="wf-ledger-row muted-opt"><span><b>3.</b> Pickup (Optional)</span><strong>OFF</strong></div>
        </div>
      </div>
    );
  }

  if (stageId === 'scan') {
    return (
      <div className="wf-visual-card">
        <div className="wf-scanner-box">
          <div className="wf-scanner-doc">
            <span className="wf-doc-bar w80" />
            <span className="wf-doc-bar w60" />
            <span className="wf-doc-bar w72" />
          </div>
          {!reduced && (
            <motion.div
              className="wf-scanner-laser"
              aria-hidden="true"
              animate={{ y: [0, 74, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
          <div className="wf-scanner-checks">
            <span><Check size={13} /> Original Unlaminated</span>
            <span><Check size={13} /> Name Match OK</span>
            <span><Check size={13} /> Digital MOFA Check</span>
          </div>
        </div>
        <div className="wf-ram-wipe">
          <Lock size={13} />
          <span>AES-256-GCM RAM · 0 Bytes Stored</span>
        </div>
      </div>
    );
  }

  if (stageId === 'stamps') {
    const stations = [
      { n: '1', label: 'Notary Public' },
      { n: '2', label: 'SDM New Delhi' },
      { n: '3', label: 'MEA New Delhi' },
      { n: '4', label: 'UAE Embassy & MOFA' },
    ];
    return (
      <div className="wf-visual-card">
        <div className="wf-stamps-chain">
          {stations.map((st, i) => (
            <motion.div
              key={st.n}
              className="wf-station-pill"
              initial={reduced ? { opacity: 1 } : { opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, delay: i * 0.08 }}
            >
              <span className="wf-station-num">{st.n}</span>
              <b>{st.label}</b>
              <span className="wf-station-ok"><BadgeCheck size={15} /></span>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="wf-visual-card">
      <div className="wf-handover-grid">
        <div className="wf-qr-tile">
          <QrCode size={48} strokeWidth={1.6} color="#0F2544" />
          <span>MOFA e-QR</span>
        </div>
        <div className="wf-handover-meta">
          <b>MOHRE · ICP · GDRFA Ready</b>
          <div className="wf-hash-badge">
            <Fingerprint size={13} />
            <code>SHA-256 · VERIFIED</code>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ConsularWorkflowPipeline() {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.2 });
  const prefersReduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (prefersReduced || paused || !inView) return undefined;
    const t = setInterval(() => setActive((v) => (v + 1) % PIPELINE_STAGES.length), 5400);
    return () => clearInterval(t);
  }, [prefersReduced, paused, inView]);

  const current = PIPELINE_STAGES[active];

  return (
    <div
      ref={ref}
      className="wf-pipeline-shell"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="wf-rail" role="tablist" aria-label="4-step attestation workflow">
        <div className="wf-rail-line" aria-hidden="true">
          <motion.div
            className="wf-rail-fill"
            animate={{ scaleX: (active + 1) / PIPELINE_STAGES.length }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
        {PIPELINE_STAGES.map((st, idx) => {
          const IconComp = st.icon;
          const isCurrent = idx === active;
          return (
            <button
              key={st.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              className={`wf-step-node compact tone-${st.tone} ${isCurrent ? 'active' : ''}`}
              onClick={() => setActive(idx)}
            >
              <div className="wf-step-node-top">
                <span className="wf-step-icon"><IconComp size={18} /></span>
                <span className="wf-step-badge">{st.num}</span>
              </div>
              <h3>{st.title}</h3>
              <span className="wf-step-metric">{st.metric}</span>
            </button>
          );
        })}
      </div>

      <div className="wf-stage-split">
        <div className="wf-stage-copy">
          <span className={`wf-stage-tag tone-${current.tone}`}>
            STEP {current.num} · {current.metric.toUpperCase()}
          </span>
          <h3>{current.title}</h3>
          <div className="wf-stage-actions">
            <Link to={current.ctaTo} className="ts-action-btn">
              <span>{current.ctaLabel}</span>
            </Link>
            <div className="wf-stage-arrows">
              <button
                type="button"
                className="carousel-nav-btn"
                aria-label="Previous step"
                onClick={() => setActive((v) => (v - 1 + PIPELINE_STAGES.length) % PIPELINE_STAGES.length)}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                className="carousel-nav-btn"
                aria-label="Next step"
                onClick={() => setActive((v) => (v + 1) % PIPELINE_STAGES.length)}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <WorkflowStageIllustration stageId={current.id} reduced={prefersReduced} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ============================================================================
   4. VISUAL PHOTO SCENARIO CAROUSEL (CLEAN IMAGES · REAL FLAGS · ZERO WALLS OF TEXT)
   ============================================================================ */
const SCENARIO_CARDS = [
  {
    id: 'mofa-desk',
    catGroup: 'employment',
    flag: 'in',
    destFlag: 'ae',
    photo: '/images/hero-dubai-attestation-desk.webp',
    badge: 'Delhi Unified',
    title: 'Degree Certificate Attestation',
    price: 'AED 350 + AED 39',
    to: '/calculator?service=educational-attestation',
  },
  {
    id: 'mohesr-grad',
    catGroup: 'employment',
    flag: 'gb',
    destFlag: 'ae',
    photo: '/images/mohesr-graduate-dubai.webp',
    badge: 'Golden Visa',
    title: 'MOHESR Degree Equivalency',
    price: 'AED 99 + 0% Official',
    to: '/countries#mohesr',
  },
  {
    id: 'family-reloc',
    catGroup: 'family',
    flag: 'ph',
    destFlag: 'ae',
    photo: '/images/scenario-family-relocation.webp',
    badge: 'Family Visa',
    title: 'Marriage & Birth Attestation',
    price: 'AED 150 + AED 39',
    to: '/services/personal-attestation',
  },
  {
    id: 'moj-trans',
    catGroup: 'corporate',
    flag: 'ae',
    destFlag: 'ae',
    photo: '/images/moj-legal-translator-desk.webp',
    badge: 'MOJ Sworn',
    title: 'MOJ Legal Translation',
    price: 'AED 29 / page',
    to: '/services/legal-translation',
  },
  {
    id: 'corp-legal',
    catGroup: 'corporate',
    flag: 'ae',
    destFlag: 'ap',
    photo: '/images/scenario-corporate-legal.webp',
    badge: 'Corporate',
    title: 'Commercial POA & eDAS 2.0',
    price: 'AED 2,000 POA · AED 150 eDAS',
    to: '/services/commercial-attestation',
  },
  {
    id: 'hr-bulk',
    catGroup: 'corporate',
    flag: 'pk',
    destFlag: 'ae',
    photo: '/images/scenario-hr-onboarding.webp',
    badge: 'HR B2B Desk',
    title: 'Bulk Visa Onboarding',
    price: 'AED 19 B2B Fee',
    to: '/business',
  },
  {
    id: 'embassy-stamps',
    catGroup: 'family',
    flag: 'us',
    destFlag: 'ae',
    photo: '/images/corridor-embassy-stamps.webp',
    badge: '18 Corridors',
    title: 'Embassy & MOFA Stamping',
    price: '0% Govt Markup',
    to: '/countries',
  },
  {
    id: 'sealed-handover',
    catGroup: 'employment',
    flag: 'ae',
    destFlag: 'ae',
    photo: '/images/handover-sealed-pouch.webp',
    badge: 'SHA-256 Seal',
    title: 'Verified Handover & QR',
    price: 'Desk Free · Optional Courier',
    to: '/command-center',
  },
];

const SCENARIO_FILTERS = [
  { id: 'all', label: 'All (8)' },
  { id: 'employment', label: 'Degrees' },
  { id: 'family', label: 'Family' },
  { id: 'corporate', label: 'Corporate & MOJ' },
];

export function ScenarioShowcaseCarousel() {
  const scrollerRef = useRef(null);
  const [filter, setFilter] = useState('all');
  const [activeSlide, setActiveSlide] = useState(0);

  const visibleCards = filter === 'all'
    ? SCENARIO_CARDS
    : SCENARIO_CARDS.filter((c) => c.catGroup === filter);

  const scrollByCard = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.min(340, el.clientWidth * 0.82);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setActiveSlide(Math.min(visibleCards.length - 1, Math.max(0, Math.round(el.scrollLeft / 316))));
  };

  useEffect(() => {
    if (scrollerRef.current) scrollerRef.current.scrollTo({ left: 0, behavior: 'auto' });
    setActiveSlide(0);
  }, [filter]);

  return (
    <div className="scenario-carousel-wrap">
      <div className="scenario-carousel-toolbar">
        <div className="scenario-filter-pills" role="tablist" aria-label="Filter UAE attestation scenarios">
          {SCENARIO_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              className={`scenario-filter-pill ${filter === f.id ? 'active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="scenario-carousel-controls">
          <button type="button" className="carousel-nav-btn" aria-label="Previous scenario" onClick={() => scrollByCard(-1)}>
            <ChevronLeft size={17} />
          </button>
          <button type="button" className="carousel-nav-btn" aria-label="Next scenario" onClick={() => scrollByCard(1)}>
            <ChevronRight size={17} />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="scenario-carousel-track"
        onScroll={handleScroll}
        role="region"
        aria-label="UAE attestation scenarios"
      >
        {visibleCards.map((card) => (
          <Link key={card.id} to={card.to} className="scenario-carousel-card">
            <div className="scenario-card-inner">
              <div className="scenario-card-media">
                <img src={card.photo} alt={card.title} width="640" height="400" loading="lazy" decoding="async" />
                <div className="scenario-card-media-scrim" />
                <div className="scenario-card-top-badges">
                  <CorridorFlagPair originCode={card.flag} destCode={card.destFlag} size="xs" dark />
                  <span className="scenario-card-badge">{card.badge}</span>
                </div>
              </div>
              <div className="scenario-card-body compact">
                <h3>{card.title}</h3>
                <div className="scenario-card-foot">
                  <b>{card.price}</b>
                  <span className="scenario-card-arrow"><ArrowUpRight size={16} /></span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="carousel-dots" aria-hidden="true">
        {visibleCards.map((c, idx) => (
          <span key={c.id} className={`carousel-dot ${idx === activeSlide ? 'active' : ''}`} />
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   5. COMPACT VISUAL ROUTE PLAYBOOK CAROUSEL (FLAGS · NODES · 1 + 2 TARIFF)
   ============================================================================ */
const PLAYBOOK_ROUTES = [
  {
    id: 'ind-eng',
    flag: 'in',
    destFlag: 'ae',
    title: 'Indian Degree',
    nodes: ['Notary', 'SDM', 'MEA', 'Delhi MOFA'],
    govt: 'AED 350',
    platform: '+ AED 39',
    time: '5–8d',
    to: '/calculator?service=educational-attestation',
  },
  {
    id: 'uk-family',
    flag: 'gb',
    destFlag: 'ae',
    title: 'UK Marriage & Birth',
    nodes: ['Solicitor', 'FCDO', 'London MOFA'],
    govt: 'AED 316',
    platform: '+ AED 39',
    time: '6–10d',
    to: '/calculator?service=personal-attestation',
  },
  {
    id: 'uae-pcc',
    flag: 'ae',
    destFlag: 'ae',
    title: 'Digital UAE PCC',
    nodes: ['0 B Scan', 'MOFA e-QR'],
    govt: 'AED 150',
    platform: '+ AED 39',
    time: '~2 hrs',
    to: '/calculator?service=personal-attestation',
  },
  {
    id: 'ph-nurse',
    flag: 'ph',
    destFlag: 'ae',
    title: 'Philippines Degree',
    nodes: ['CHED', 'DFA', 'Embassy', 'MOFA'],
    govt: 'AED 150+',
    platform: '+ AED 39',
    time: '8–12d',
    to: '/countries?code=PH',
  },
  {
    id: 'corp-poa-route',
    flag: 'ae',
    destFlag: 'ap',
    title: 'Commercial POA',
    nodes: ['MOJ 29/pg', 'Notary', 'MOFA'],
    govt: 'AED 2,000',
    platform: '+ AED 39',
    time: '1–3d',
    to: '/services/commercial-attestation',
  },
  {
    id: 'eu-apostille',
    flag: 'de',
    destFlag: 'ap',
    title: 'Hague Apostille',
    nodes: ['Check', 'Single Apostille'],
    govt: 'Official',
    platform: '+ AED 39',
    time: '3–6d',
    to: '/countries?code=DE',
  },
];

export function UseCasePlaybookCarousel() {
  const trackRef = useRef(null);

  const nudge = (dir) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <div className="playbook-carousel-section">
      <div className="row between mb" style={{ alignItems: 'flex-end', gap: 16, marginBottom: 18 }}>
        <h2 style={{ fontSize: 'clamp(1.55rem, 2.5vw, 2.15rem)', margin: 0, color: '#0F2544' }}>
          Popular attestation routes
        </h2>
        <div className="scenario-carousel-controls">
          <button type="button" className="carousel-nav-btn" aria-label="Previous route" onClick={() => nudge(-1)}>
            <ChevronLeft size={17} />
          </button>
          <button type="button" className="carousel-nav-btn" aria-label="Next route" onClick={() => nudge(1)}>
            <ChevronRight size={17} />
          </button>
        </div>
      </div>

      <div ref={trackRef} className="playbook-carousel-track" role="region" aria-label="Popular UAE attestation routes">
        {PLAYBOOK_ROUTES.map((rt) => (
          <Link key={rt.id} to={rt.to} className="playbook-route-card">
            <div className="playbook-card-inner compact">
              <div className="playbook-card-head">
                <CorridorFlagPair originCode={rt.flag} destCode={rt.destFlag} size="xs" />
                <span className="playbook-time-pill"><Clock size={11} /> {rt.time}</span>
              </div>
              <h3>{rt.title}</h3>
              <div className="playbook-node-chips">
                {rt.nodes.map((n, i) => (
                  <span key={n} className="playbook-node-chip">
                    {i > 0 && <i aria-hidden="true">→</i>}
                    {n}
                  </span>
                ))}
              </div>
              <div className="playbook-fee-footer">
                <div>
                  <b>{rt.govt}</b>
                  <small>{rt.platform}</small>
                </div>
                <span className="playbook-go-chip">Quote <ArrowRight size={13} /></span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
