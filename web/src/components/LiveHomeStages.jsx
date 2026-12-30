import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, BadgeCheck, Building2, Check, ChevronLeft, ChevronRight,
  Clock, FileCheck2, Fingerprint, Globe2, GraduationCap, HeartHandshake, Lock,
  Pause, Play, QrCode, ScanLine, ShieldCheck, Sparkles, Stamp
} from 'lucide-react';
import { COUNTRY_CORRIDORS, CorridorFlagPair, CountryFlag } from './CompetitorPlus.jsx';

/* ============================================================================
   1. BESPOKE ANIMATED CONSULAR HERO STAGE ("THE LIVING DIPLOMATIC LEDGER")
      Interactive parchment certificate folio with zero-storage RAM optical scan,
      physical stamp-drop choreography, real country flags & live 1 + 2 receipt.
   ============================================================================ */
const HERO_SCENARIOS = [
  {
    id: 'india-delhi',
    code: 'in',
    destCode: 'ae',
    tabLabel: 'India → UAE',
    docTitle: 'Bachelor of Engineering Degree',
    docSubtitle: 'University Transcript · MOHRE Skilled Work Visa',
    serial: 'IND-DEL-2026-8419',
    timeline: '5–8 working days',
    govtAed: 'AED 350',
    platformAed: 'AED 39',
    govtBreakdown: 'Notary + SDM + MEA + UAE Embassy & MOFA (Delhi)',
    routeSlug: 'educational-attestation',
    modeLabel: 'UNIFIED DELHI CHAIN',
    stamps: [
      { id: 'notary', label: 'Notary Public', sub: 'Origin Seal', tone: 'cerulean' },
      { id: 'sdm', label: 'SDM New Delhi', sub: 'State Auth', tone: 'indigo' },
      { id: 'mea', label: 'MEA New Delhi', sub: 'Foreign Affairs', tone: 'amber' },
      { id: 'mofa', label: 'UAE Embassy & MOFA', sub: 'Unified in Delhi', tone: 'emerald' },
    ],
    sealBadge: 'UAE MOFA CERTIFIED',
    hash: 'sha256:9f4a·8c2e·71b0',
  },
  {
    id: 'uae-digital',
    code: 'ae',
    destCode: 'ae',
    tabLabel: 'UAE MOFA',
    docTitle: 'UAE Police Clearance & Birth Certificate',
    docSubtitle: 'Paperless Electronic MOFA QR · No Paper Printing',
    serial: 'UAE-DIG-2026-3094',
    timeline: '~2 hours (Digital)',
    govtAed: 'AED 150',
    platformAed: 'AED 39',
    govtBreakdown: 'Official UAE MOFA Digital Attestation Tariff (0% Markup)',
    routeSlug: 'personal-attestation',
    modeLabel: 'PAPERLESS DIGITAL QR',
    stamps: [
      { id: 'ram', label: 'Zero-Storage Scan', sub: '0 Bytes Saved', tone: 'cerulean' },
      { id: 'rule', label: 'Digital Rule Check', sub: 'PDF Signature OK', tone: 'indigo' },
      { id: 'pay', label: 'Exact Govt Receipt', sub: 'AED 150 Fixed', tone: 'amber' },
      { id: 'qr', label: 'UAE MOFA e-QR', sub: 'Verified ~2 hrs', tone: 'emerald' },
    ],
    sealBadge: 'DIGITAL MOFA QR',
    hash: 'sha256:3c7d·19e4·a85f',
  },
  {
    id: 'uk-london',
    code: 'gb',
    destCode: 'ae',
    tabLabel: 'UK → UAE',
    docTitle: 'UK Marriage & University Degree',
    docSubtitle: 'FCDO Paper Legalisation · Dubai Family & Golden Visa',
    serial: 'GBR-LDN-2026-6120',
    timeline: '6–10 working days',
    govtAed: 'AED 316',
    platformAed: 'AED 39',
    govtBreakdown: 'UK FCDO + UAE Embassy London & UAE MOFA Unified',
    routeSlug: 'personal-attestation',
    modeLabel: 'LONDON UNIFIED',
    stamps: [
      { id: 'sol', label: 'UK Solicitor', sub: 'True Copy Check', tone: 'cerulean' },
      { id: 'fcdo', label: 'UK FCDO Office', sub: 'Paper Legalisation', tone: 'indigo' },
      { id: 'emb', label: 'UAE Embassy UK', sub: 'Consular Seal', tone: 'amber' },
      { id: 'mofa-uk', label: 'UAE MOFA Unified', sub: 'Cleared in London', tone: 'emerald' },
    ],
    sealBadge: 'UNIFIED CLEARANCE',
    hash: 'sha256:6b2e·50d1·4e9a',
  },
  {
    id: 'corp-poa',
    code: 'ae',
    destCode: 'ap',
    tabLabel: 'Corp POA',
    docTitle: 'Board Resolution & Power of Attorney',
    docSubtitle: 'MOJ Sworn Translation + Commercial MOFA Tariff',
    serial: 'UAE-CORP-2026-1182',
    timeline: '1–3 working days',
    govtAed: 'AED 2,000',
    platformAed: 'AED 39',
    govtBreakdown: 'Official UAE MOFA Commercial POA Tariff (AED 19 B2B)',
    routeSlug: 'commercial-attestation',
    modeLabel: 'CORPORATE DESK',
    stamps: [
      { id: 'moj', label: 'MOJ Translation', sub: 'AED 29 / page', tone: 'cerulean' },
      { id: 'notary-ae', label: 'Notary Public', sub: 'Corporate Exec', tone: 'indigo' },
      { id: 'chamber', label: 'Chamber / eDAS', sub: 'Trade Registry', tone: 'amber' },
      { id: 'mofa-c', label: 'UAE MOFA Corp', sub: 'AED 2,000 Exact', tone: 'emerald' },
    ],
    sealBadge: 'COMMERCIAL ATTESTED',
    hash: 'sha256:e41b·92c7·0d63',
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
    }, 5600);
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
      aria-label={ar ? 'عرض حي تفاعلي لمسار تصديق الشهادات' : 'Interactive animated certificate attestation workflow preview'}
    >
      {/* Top Interactive Corridor Selector Tabs */}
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
          title={paused ? 'Resume live preview' : 'Pause live preview'}
        >
          {paused ? <Play size={12} /> : <Pause size={12} />}
        </button>
      </div>

      {/* Main Physical-to-Digital Diplomatic Certificate Folio */}
      <div className="consular-folio-frame">
        {/* Subtle Engraved Architectural Guilloche SVG Watermark */}
        <svg className="consular-guilloche-bg" viewBox="0 0 480 280" fill="none" aria-hidden="true">
          <defs>
            <pattern id="em-ledger-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(4,129,196,0.065)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="480" height="280" fill="url(#em-ledger-grid)" />
          <path d="M16 32 V16 H32 M448 16 H464 V32 M16 248 V264 H32 M448 264 H464 V248" stroke="rgba(15,37,68,0.18)" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="408" cy="76" r="54" stroke="rgba(11,135,125,0.09)" strokeWidth="1" strokeDasharray="3 4" />
          <circle cx="408" cy="76" r="42" stroke="rgba(4,129,196,0.11)" strokeWidth="1" />
        </svg>

        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="consular-folio-content"
          >
            {/* Folio Header: Real Corridor Flags + Status Chip */}
            <div className="consular-folio-head">
              <div className="consular-folio-corridor">
                <CorridorFlagPair originCode={item.code} destCode={item.destCode} size="xs" />
                <span className="consular-mode-tag">{item.modeLabel}</span>
              </div>
              <span className="consular-zero-ram">
                <Lock size={11} /> RAM Pre-Check · 0 B Saved
              </span>
            </div>

            {/* Simulated Certificate Body + Scoped Optical Laser Sweep + Embossing Stamp */}
            <div className="consular-cert-sheet">
              {!prefersReduced && inView && (
                <motion.div
                  key={`scan-${item.id}`}
                  className="consular-scan-beam"
                  aria-hidden="true"
                  initial={{ y: 0, opacity: 0 }}
                  animate={{ y: [4, 96, 4], opacity: [0, 0.92, 0.92, 0] }}
                  transition={{ duration: 3.1, ease: [0.16, 1, 0.3, 1], repeat: Infinity, repeatDelay: 1.8 }}
                />
              )}
              <div className="consular-cert-meta">
                <span className="consular-cert-serial">{item.serial}</span>
                <h3>{item.docTitle}</h3>
                <p>{item.docSubtitle}</p>
                <div className="consular-cert-lines" aria-hidden="true">
                  <span style={{ width: '88%' }} />
                  <span style={{ width: '68%' }} />
                </div>
              </div>

              {/* Animated Circular Consular Embossing Seal (Custom Vector — Not Official Govt Emblem) */}
              <motion.div
                className="consular-emboss-seal"
                initial={prefersReduced ? { opacity: 1, scale: 1, rotate: -6 } : { opacity: 0, scale: 1.38, rotate: -18 }}
                animate={{ opacity: 1, scale: 1, rotate: -6 }}
                transition={{ duration: 0.42, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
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

            {/* 4-Stage Sequential Stamp Ledger */}
            <div className="consular-stamp-track" aria-label="Sequential attestation checkpoints">
              {item.stamps.map((st, sIdx) => (
                <motion.div
                  key={st.id}
                  className={`consular-stamp-node tone-${st.tone}`}
                  initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: 0.08 + sIdx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="consular-stamp-dot">
                    <Check size={11} strokeWidth={3} />
                  </div>
                  <b>{st.label}</b>
                  <small>{st.sub}</small>
                </motion.div>
              ))}
            </div>

            {/* Live Split 1 + 2 Official Receipt Strip */}
            <div className="consular-receipt-bar">
              <div className="consular-receipt-cols">
                <div className="consular-receipt-item">
                  <span>1. Fixed Govt</span>
                  <b>{item.govtAed}</b>
                </div>
                <div className="consular-receipt-plus" aria-hidden="true">+</div>
                <div className="consular-receipt-item accent">
                  <span>2. Platform</span>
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

            <div className="consular-hash-foot">
              <span><Fingerprint size={12} /> {item.hash}</span>
              <span className="consular-hash-note">{item.govtBreakdown}</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ============================================================================
   2. LIVE DUAL-TRACK MARQUEE DIRECTLY BELOW HERO SECTION
      Row 1: All 18 Real-Flag Country Corridors (clickable -> selects corridor)
      Row 2: Trending UAE Attestation Services, 1+2 Tariffs & Compliance Signals
      Pauses cleanly on hover/focus and converts to snap-scroll under reduced motion.
   ============================================================================ */
const MARQUEE_SIGNALS = [
  { icon: GraduationCap, label: 'Degree Certificate Attestation', badge: 'AED 150 MOFA + AED 39', tone: 'cerulean', to: '/services/educational-attestation' },
  { icon: HeartHandshake, label: 'Marriage & Birth Certificate', badge: 'Family & Spouse Visa', tone: 'rose', to: '/services/personal-attestation' },
  { icon: FileCheck2, label: 'MOJ Sworn Legal Translation', badge: 'AED 29 / page', tone: 'emerald', to: '/services/legal-translation' },
  { icon: ScanLine, label: 'Zero-Storage RAM Safe Scan', badge: '0 Bytes Stored', tone: 'indigo', to: '/mobile' },
  { icon: Building2, label: 'Commercial POA & eDAS 2.0', badge: 'AED 2,000 POA · AED 150 eDAS', tone: 'cerulean', to: '/services/commercial-attestation' },
  { icon: ShieldCheck, label: 'UAE MOFA Digital Paperless QR', badge: '~2 hrs Electronic', tone: 'emerald', to: '/countries#documents' },
  { icon: Globe2, label: 'Outbound Hague Apostille', badge: 'Single-Stage Routing', tone: 'amber', to: '/countries' },
  { icon: BadgeCheck, label: 'Corporate HR & B2B Desk', badge: 'AED 19 / packet', tone: 'indigo', to: '/business' },
  { icon: Fingerprint, label: 'SHA-256 Custody Seal', badge: 'Tamper-Evident Proof', tone: 'emerald', to: '/command-center' },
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
    <section className="marquee-band" aria-label="Live international attestation corridors and verified UAE tariffs">
      <div className="marquee-header wrap">
        <div className="marquee-live-pill">
          <span className="marquee-pulse-dot" aria-hidden="true" />
          <b>18 Live Corridors → UAE</b>
          <span>Click any flag for exact home-country + UAE MOFA steps &amp; 1 + 2 pricing</span>
        </div>
        <Link to="/countries" className="marquee-all-link">
          Compare all 18 countries <ArrowRight size={14} />
        </Link>
      </div>

      {/* Row 1: Real-Flag 18 Countries Marquee */}
      <div className="marquee-viewport">
        <div className="marquee-track track-forward">
          {[0, 1].map((dup) => (
            <div key={dup} className="marquee-group" aria-hidden={dup === 1}>
              {COUNTRY_CORRIDORS.map((c) => {
                const shortName = c.name.replace(' → UAE', '').replace('UAE MOFA & Hague Apostille', 'UAE MOFA');
                const priceTag = c.code === 'IN' ? 'AED 350 + 39'
                  : c.code === 'GB' ? 'AED 316 + 39'
                    : 'AED 150 MOFA + 39';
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
                      <small>{c.timeline} · {priceTag}</small>
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Reverse Service & Tariff Signals Marquee */}
      <div className="marquee-viewport secondary-row">
        <div className="marquee-track track-reverse">
          {[0, 1].map((dup) => (
            <div key={dup} className="marquee-group" aria-hidden={dup === 1}>
              {MARQUEE_SIGNALS.map((sig) => {
                const IconComp = sig.icon;
                return (
                  <Link
                    key={`${dup}-${sig.label}`}
                    to={sig.to}
                    tabIndex={dup === 1 ? -1 : 0}
                    className={`marquee-signal-pill tone-${sig.tone}`}
                  >
                    <span className="marquee-signal-ico"><IconComp size={14} /></span>
                    <b>{sig.label}</b>
                    <span className="marquee-signal-badge">{sig.badge}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   3. BESPOKE ANIMATED 4-STAGE CONSULAR WORKFLOW ILLUSTRATION
      Synchronized interactive step track + niche-specific animated SVG stage.
   ============================================================================ */
const PIPELINE_STAGES = [
  {
    num: '01',
    id: 'route',
    tone: 'cerulean',
    title: 'Choose Country & Document',
    short: 'Exact 1 + 2 Split',
    desc: 'Select from 18 countries and 12 certificate types to see exact fixed government receipts (0% markup) + AED 39 platform fee upfront.',
    metric: '0% Govt Markup',
    ctaLabel: 'Open Fee Calculator',
    ctaTo: '/calculator',
    icon: Globe2,
  },
  {
    num: '02',
    id: 'scan',
    tone: 'amber',
    title: 'Free Zero-Storage Safe Scan',
    short: '0 Bytes Retained',
    desc: 'Pre-check lamination, spelling drift, university accreditation, and paperless digital MOFA rules in volatile RAM before paying a dirham.',
    metric: 'AES-256-GCM RAM Only',
    ctaLabel: 'Try Free Safe Scan',
    ctaTo: '/mobile',
    icon: ScanLine,
  },
  {
    num: '03',
    id: 'stamps',
    tone: 'indigo',
    title: 'Embassy & UAE MOFA Filing',
    short: 'Verified Chain',
    desc: 'Origin authorities, UAE Embassy, and UAE MOFA cleared in order (e.g. India: Notary → SDM → MEA → UAE Embassy & MOFA together in Delhi).',
    metric: 'Live Milestone Alerts',
    ctaLabel: 'Inspect Country Chains',
    ctaTo: '/countries',
    icon: Stamp,
  },
  {
    num: '04',
    id: 'handover',
    tone: 'emerald',
    title: 'Verified QR & Custody Seal',
    short: 'SHA-256 Verified',
    desc: 'Receive your ready-to-use certificate via ~2-hour digital MOFA QR, Dubai desk pickup, or optional courier — backed by a SHA-256 custody hash.',
    metric: 'MOHRE · ICP · GDRFA Ready',
    ctaLabel: 'Verify Custody Seal',
    ctaTo: '/command-center',
    icon: FileCheck2,
  },
];

function WorkflowStageIllustration({ stageId, reduced }) {
  if (stageId === 'route') {
    return (
      <div className="wf-visual-card">
        <div className="wf-visual-top">
          <span className="wf-visual-pill cerulean">LIVE 1 + 2 LEDGER</span>
          <span className="wf-visual-code">NO HIDDEN PARTNER FEES</span>
        </div>
        <div className="wf-route-flags">
          <div className="wf-flag-bubble"><CountryFlag code="in" name="India" size="md" /><span>India</span></div>
          <svg viewBox="0 0 120 28" className="wf-route-connector" aria-hidden="true">
            <motion.path
              d="M6 14 H108"
              stroke="#0481C4"
              strokeWidth="2.5"
              strokeDasharray="6 5"
              strokeLinecap="round"
              animate={reduced ? undefined : { strokeDashoffset: [22, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
            />
            <path d="M102 8 L112 14 L102 20" fill="none" stroke="#0B877D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="wf-flag-bubble"><CountryFlag code="ae" name="UAE" size="md" /><span>UAE MOFA</span></div>
        </div>
        <div className="wf-ledger-rows">
          <div className="wf-ledger-row cerulean">
            <span><b>1.</b> Fixed Official Govt Receipts</span>
            <strong>AED 350</strong>
          </div>
          <div className="wf-ledger-row emerald">
            <span><b>2.</b> emirattest.com Platform Charge</span>
            <strong>AED 39</strong>
          </div>
          <div className="wf-ledger-row muted-opt">
            <span><b>3.</b> Pickup &amp; Delivery (Optional · OFF)</span>
            <strong>On Request</strong>
          </div>
        </div>
      </div>
    );
  }

  if (stageId === 'scan') {
    return (
      <div className="wf-visual-card">
        <div className="wf-visual-top">
          <span className="wf-visual-pill amber">ZERO-STORAGE RAM SCANNER</span>
          <span className="wf-visual-code">0 BYTES WRITTEN TO DISK</span>
        </div>
        <div className="wf-scanner-box">
          <div className="wf-scanner-doc">
            <span className="wf-doc-bar w80" />
            <span className="wf-doc-bar w60" />
            <span className="wf-doc-bar w72" />
            <span className="wf-doc-bar w48" />
          </div>
          {!reduced && (
            <motion.div
              className="wf-scanner-laser"
              aria-hidden="true"
              animate={{ y: [0, 82, 0] }}
              transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
          <div className="wf-scanner-checks">
            <span><Check size={13} /> Unlaminated Original OK</span>
            <span><Check size={13} /> Passport Name Match OK</span>
            <span><Check size={13} /> Paperless Rule Checked</span>
          </div>
        </div>
        <div className="wf-ram-wipe">
          <Lock size={13} />
          <span>RAM buffer cryptographically zeroed immediately after pre-check</span>
        </div>
      </div>
    );
  }

  if (stageId === 'stamps') {
    const stations = [
      { n: '1', label: 'Notary Public', sub: 'Origin attestation' },
      { n: '2', label: 'SDM New Delhi', sub: 'State verification' },
      { n: '3', label: 'MEA New Delhi', sub: 'Ministry seal' },
      { n: '4', label: 'UAE Embassy & MOFA', sub: 'Unified in Delhi' },
    ];
    return (
      <div className="wf-visual-card">
        <div className="wf-visual-top">
          <span className="wf-visual-pill indigo">CONSULAR STAMP CHAIN</span>
          <span className="wf-visual-code">REAL-TIME STEP TRACKING</span>
        </div>
        <div className="wf-stamps-chain">
          {stations.map((st, i) => (
            <motion.div
              key={st.n}
              className="wf-station-pill"
              initial={reduced ? { opacity: 1 } : { opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, delay: i * 0.08 }}
            >
              <span className="wf-station-num">{st.n}</span>
              <div>
                <b>{st.label}</b>
                <small>{st.sub}</small>
              </div>
              <span className="wf-station-ok"><BadgeCheck size={15} /></span>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="wf-visual-card">
      <div className="wf-visual-top">
        <span className="wf-visual-pill emerald">VERIFIED HANDOVER &amp; QR</span>
        <span className="wf-visual-code">TAMPER-EVIDENT CUSTODY</span>
      </div>
      <div className="wf-handover-grid">
        <div className="wf-qr-tile">
          <QrCode size={48} strokeWidth={1.6} color="#0F2544" />
          <span>UAE MOFA QR</span>
        </div>
        <div className="wf-handover-meta">
          <b>Ready for UAE Submission</b>
          <p>Accepted across MOHRE, ICP, GDRFA, Dubai Courts, Free Zones &amp; MOHESR.</p>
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
    const t = setInterval(() => setActive((v) => (v + 1) % PIPELINE_STAGES.length), 5000);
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
      {/* Animated Horizontal Progress Rail */}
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
          const isPast = idx < active;
          return (
            <button
              key={st.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              className={`wf-step-node tone-${st.tone} ${isCurrent ? 'active' : ''} ${isPast ? 'done' : ''}`}
              onClick={() => setActive(idx)}
            >
              <div className="wf-step-node-top">
                <span className="wf-step-icon"><IconComp size={18} /></span>
                <span className="wf-step-badge">{st.num}</span>
              </div>
              <h3>{st.title}</h3>
              <p>{st.desc}</p>
              <span className="wf-step-metric">{st.metric}</span>
            </button>
          );
        })}
      </div>

      {/* Synchronized Interactive Niche Illustration Stage */}
      <div className="wf-stage-split">
        <div className="wf-stage-copy">
          <span className={`wf-stage-tag tone-${current.tone}`}>
            STEP {current.num} · {current.short.toUpperCase()}
          </span>
          <h3>{current.title}</h3>
          <p>{current.desc}</p>
          <div className="wf-stage-actions">
            <Link to={current.ctaTo} className="ts-action-btn">
              <span>{current.ctaLabel}</span>
            </Link>
            <div className="wf-stage-arrows">
              <button
                type="button"
                className="carousel-nav-btn"
                aria-label="Previous workflow step"
                onClick={() => setActive((v) => (v - 1 + PIPELINE_STAGES.length) % PIPELINE_STAGES.length)}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                className="carousel-nav-btn"
                aria-label="Next workflow step"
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
   4. INTERACTIVE REAL-LIFE SCENARIO PHOTO CAROUSEL (FILTERABLE + SMOOTH SCROLL)
   ============================================================================ */
const SCENARIO_CARDS = [
  {
    id: 'mofa-desk',
    category: 'all',
    catGroup: 'employment',
    flag: 'in',
    destFlag: 'ae',
    photo: '/images/hero-dubai-attestation-desk.webp',
    badge: 'India → UAE Unified',
    title: 'Dubai Employment & Degree MOFA',
    price: 'AED 350 fixed govt + AED 39',
    summary: 'Notary → SDM Delhi → MEA → UAE Embassy & MOFA completed together in New Delhi for MOHRE visas.',
    to: '/calculator?service=educational-attestation',
  },
  {
    id: 'mohesr-grad',
    category: 'all',
    catGroup: 'employment',
    flag: 'gb',
    destFlag: 'ae',
    photo: '/images/mohesr-graduate-dubai.webp',
    badge: 'Golden Visa & Licensing',
    title: 'MOHESR Degree Equivalency',
    price: 'AED 99 Scoped + 0% Official Receipts',
    summary: 'Exact split between UAE MOFA legalisation, Primary Source Verification (PSV), and MOHESR portal.',
    to: '/countries#mohesr',
  },
  {
    id: 'family-reloc',
    category: 'all',
    catGroup: 'family',
    flag: 'ph',
    destFlag: 'ae',
    photo: '/images/scenario-family-relocation.webp',
    badge: 'Spouse & Newborn Visa',
    title: 'Marriage & Birth Certificates',
    price: 'AED 150 MOFA + AED 39',
    summary: 'Sponsor dependants in Dubai or Abu Dhabi — including ~2-hour paperless UAE digital MOFA QR.',
    to: '/services/personal-attestation',
  },
  {
    id: 'moj-trans',
    category: 'all',
    catGroup: 'corporate',
    flag: 'ae',
    destFlag: 'ae',
    photo: '/images/moj-legal-translator-desk.webp',
    badge: 'Ministry of Justice Sworn',
    title: 'MOJ Certified Legal Translation',
    price: 'AED 29 / page · AED 24 B2B',
    summary: 'Sworn Arabic ⇄ English translations accepted by Dubai Courts, ICP, GDRFA, and UAE ministries.',
    to: '/services/legal-translation',
  },
  {
    id: 'corp-legal',
    category: 'all',
    catGroup: 'corporate',
    flag: 'ae',
    destFlag: 'ap',
    photo: '/images/scenario-corporate-legal.webp',
    badge: 'Board & Commercial Desk',
    title: 'Corporate POA, MoA & eDAS 2.0',
    price: 'AED 2,000 POA · AED 150 eDAS + AED 39',
    summary: 'Company setup, commercial invoices, certificates of origin, and outbound Hague Apostilles.',
    to: '/services/commercial-attestation',
  },
  {
    id: 'hr-bulk',
    category: 'all',
    catGroup: 'corporate',
    flag: 'pk',
    destFlag: 'ae',
    photo: '/images/scenario-hr-onboarding.webp',
    badge: 'HR & PRO Agencies',
    title: 'Bulk Employee Visa Onboarding',
    price: 'AED 19 B2B Platform Fee',
    summary: 'CSV batch upload, isolated employee PDPL upload links, and one monthly UAE VAT tax invoice.',
    to: '/business',
  },
  {
    id: 'embassy-stamps',
    category: 'all',
    catGroup: 'family',
    flag: 'us',
    destFlag: 'ae',
    photo: '/images/corridor-embassy-stamps.webp',
    badge: '18 International Chains',
    title: 'Embassy & Consular Stamping',
    price: '0% Govt Markup · Verified Receipts',
    summary: 'Transparent origin-to-MOFA routes across India, UK, USA, Canada, Philippines, Pakistan & Europe.',
    to: '/countries',
  },
  {
    id: 'sealed-handover',
    category: 'all',
    catGroup: 'employment',
    flag: 'ae',
    destFlag: 'ae',
    photo: '/images/handover-sealed-pouch.webp',
    badge: 'Optional Doorstep Pickup',
    title: 'Tamper-Evident Handover & SHA-256',
    price: 'Desk Free · Optional Courier on Request',
    summary: 'Collect free from our Dubai desk or add optional insured UAE courier only when you choose.',
    to: '/command-center',
  },
];

const SCENARIO_FILTERS = [
  { id: 'all', label: 'All Scenarios (8)' },
  { id: 'employment', label: 'Degrees & Visas' },
  { id: 'family', label: 'Family & Embassies' },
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
    const step = Math.min(380, el.clientWidth * 0.84);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const cardW = 330;
    setActiveSlide(Math.min(visibleCards.length - 1, Math.max(0, Math.round(el.scrollLeft / cardW))));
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
          <button type="button" className="carousel-nav-btn" aria-label="Scroll scenarios left" onClick={() => scrollByCard(-1)}>
            <ChevronLeft size={17} />
          </button>
          <button type="button" className="carousel-nav-btn" aria-label="Scroll scenarios right" onClick={() => scrollByCard(1)}>
            <ChevronRight size={17} />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="scenario-carousel-track"
        onScroll={handleScroll}
        role="region"
        aria-label="Real-life UAE attestation scenarios"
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
              <div className="scenario-card-body">
                <h3>{card.title}</h3>
                <p>{card.summary}</p>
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
   5. REAL-WORLD UAE USE-CASE PLAYBOOK CAROUSEL (CLIENT & CORPORATE ROUTES)
   ============================================================================ */
const PLAYBOOK_ROUTES = [
  {
    id: 'ind-eng',
    flag: 'in',
    destFlag: 'ae',
    persona: 'Skilled Work Visa · Dubai',
    title: 'Indian B.Tech / MBA Degree',
    route: 'Notary → SDM Delhi → MEA → UAE Embassy & MOFA (Delhi)',
    govt: 'AED 350 fixed govt',
    platform: '+ AED 39 platform',
    time: '5–8 working days',
    to: '/calculator?service=educational-attestation',
    tone: 'cerulean',
  },
  {
    id: 'uk-family',
    flag: 'gb',
    destFlag: 'ae',
    persona: 'Family Sponsorship · Abu Dhabi',
    title: 'UK Marriage & Birth Pack',
    route: 'Solicitor → UK FCDO → UAE Embassy London & MOFA Unified',
    govt: 'AED 316 fixed govt',
    platform: '+ AED 39 platform',
    time: '6–10 working days',
    to: '/calculator?service=personal-attestation',
    tone: 'emerald',
  },
  {
    id: 'uae-pcc',
    flag: 'ae',
    destFlag: 'ae',
    persona: 'Paperless Express · All Emirates',
    title: 'Digital UAE PCC / Birth QR',
    route: 'Zero-Storage Check → Direct Electronic UAE MOFA QR',
    govt: 'AED 150 fixed govt',
    platform: '+ AED 39 platform',
    time: '~2 hours digital',
    to: '/calculator?service=personal-attestation',
    tone: 'indigo',
  },
  {
    id: 'ph-nurse',
    flag: 'ph',
    destFlag: 'ae',
    persona: 'DHA / DOH Healthcare Licensing',
    title: 'Philippines Degree & PSA Cert',
    route: 'CHED / PSA → DFA Manila → UAE Embassy Manila → MOFA',
    govt: 'AED 150 MOFA + origin',
    platform: '+ AED 39 platform',
    time: '8–12 working days',
    to: '/countries?code=PH',
    tone: 'amber',
  },
  {
    id: 'corp-poa-route',
    flag: 'ae',
    destFlag: 'ap',
    persona: 'Company Setup · Mainland & Free Zone',
    title: 'Commercial POA + MOJ Arabic',
    route: 'MOJ Sworn Translation → Notary → Commercial UAE MOFA',
    govt: 'AED 2,000 fixed govt',
    platform: '+ AED 39 direct / AED 19 B2B',
    time: '1–3 working days',
    to: '/services/commercial-attestation',
    tone: 'cerulean',
  },
  {
    id: 'eu-apostille',
    flag: 'de',
    destFlag: 'ap',
    persona: 'Outbound Study & Relocation',
    title: 'Single-Stage Hague Apostille',
    route: 'Verify Destination Treaty → Single Apostille Clearance',
    govt: 'Official treaty fee',
    platform: '+ AED 39 platform',
    time: '3–6 working days',
    to: '/countries?code=DE',
    tone: 'emerald',
  },
];

export function UseCasePlaybookCarousel() {
  const trackRef = useRef(null);

  const nudge = (dir) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 350, behavior: 'smooth' });
  };

  return (
    <div className="playbook-carousel-section">
      <div className="row between mb" style={{ alignItems: 'flex-end', gap: 16, marginBottom: 22 }}>
        <div>
          <span className="section-label-pill"><Sparkles size={13} /> READY-TO-RUN ROUTE CARDS</span>
          <h2 style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.35rem)', margin: '8px 0 0', color: '#0F2544' }}>
            Real UAE attestation journeys, priced upfront.
          </h2>
        </div>
        <div className="scenario-carousel-controls">
          <button type="button" className="carousel-nav-btn" aria-label="Previous playbook card" onClick={() => nudge(-1)}>
            <ChevronLeft size={17} />
          </button>
          <button type="button" className="carousel-nav-btn" aria-label="Next playbook card" onClick={() => nudge(1)}>
            <ChevronRight size={17} />
          </button>
        </div>
      </div>

      <div ref={trackRef} className="playbook-carousel-track" role="region" aria-label="Verified UAE attestation journey cards">
        {PLAYBOOK_ROUTES.map((rt) => (
          <Link key={rt.id} to={rt.to} className={`playbook-route-card tone-${rt.tone}`}>
            <div className="playbook-card-inner">
              <div className="playbook-card-head">
                <CorridorFlagPair originCode={rt.flag} destCode={rt.destFlag} size="xs" />
                <span className="playbook-time-pill"><Clock size={11} /> {rt.time}</span>
              </div>
              <span className="playbook-persona">{rt.persona}</span>
              <h3>{rt.title}</h3>
              <p className="playbook-chain-txt">{rt.route}</p>
              <div className="playbook-fee-footer">
                <div>
                  <b>{rt.govt}</b>
                  <small>{rt.platform}</small>
                </div>
                <span className="playbook-go-chip">Start <ArrowRight size={13} /></span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
