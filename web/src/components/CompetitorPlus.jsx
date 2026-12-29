import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  AlertTriangle, ArrowLeft, ArrowRight, BadgeCheck, Check, CheckCircle2,
  Clock, FileText, Globe2, Info, Search, ShieldCheck, Smartphone
} from 'lucide-react';
import { AnimatedNumber, SegmentedControl, TransitionPanel } from './ui21st.jsx';

/* ============================================================================
   REAL PHOTOGRAPHIC COUNTRY FLAGS (Locally Bundled Silk-Lit WebP Flags)
   ============================================================================ */
export const FLAG_FILES = {
  in: '/images/flags/in.webp',
  gb: '/images/flags/gb.webp',
  us: '/images/flags/us.webp',
  ca: '/images/flags/ca.webp',
  au: '/images/flags/au.webp',
  ph: '/images/flags/ph.webp',
  pk: '/images/flags/pk.webp',
  de: '/images/flags/de.webp',
  fr: '/images/flags/fr.webp',
  es: '/images/flags/es.webp',
  it: '/images/flags/it.webp',
  dk: '/images/flags/dk.webp',
  sg: '/images/flags/sg.webp',
  ru: '/images/flags/ru.webp',
  eg: '/images/flags/eg.webp',
  lb: '/images/flags/lb.webp',
  za: '/images/flags/za.webp',
  ae: '/images/flags/ae.webp',
  sa: '/images/flags/sa.webp',
  om: '/images/flags/om.webp',
  bh: '/images/flags/bh.webp',
  qa: '/images/flags/qa.webp',
  kw: '/images/flags/kw.webp',
};

export const ORIGIN_NAME_TO_CODE = {
  India: 'in',
  'United Kingdom': 'gb',
  UK: 'gb',
  'United States': 'us',
  USA: 'us',
  Canada: 'ca',
  Australia: 'au',
  Philippines: 'ph',
  Pakistan: 'pk',
  Germany: 'de',
  France: 'fr',
  Spain: 'es',
  Italy: 'it',
  Denmark: 'dk',
  Singapore: 'sg',
  Russia: 'ru',
  Egypt: 'eg',
  Lebanon: 'lb',
  'South Africa': 'za',
  UAE: 'ae',
  'United Arab Emirates': 'ae',
  'Saudi Arabia': 'sa',
  Oman: 'om',
  Bahrain: 'bh',
  Qatar: 'qa',
  Kuwait: 'kw',
  'Global Hague Apostille': 'ap',
};

export function CountryFlag({ code = 'ae', name = '', size = 'md', className = '' }) {
  const key = String(code || '').toLowerCase();
  const dims = size === 'xs' ? { w: 22, h: 15 } : size === 'sm' ? { w: 30, h: 20 } : size === 'lg' ? { w: 48, h: 32 } : { w: 40, h: 27 };

  if (key === 'ap' || !FLAG_FILES[key]) {
    return (
      <span className={`flag-stack-multi flag-size-${size} ${className}`} aria-label={name || 'Worldwide Hague Apostille'}>
        <img src={FLAG_FILES.gb} alt="" width="30" height="20" loading="lazy" decoding="async" />
        <img src={FLAG_FILES.de} alt="" width="30" height="20" loading="lazy" decoding="async" />
        <img src={FLAG_FILES.us} alt="" width="30" height="20" loading="lazy" decoding="async" />
      </span>
    );
  }

  return (
    <span className={`country-flag-frame flag-size-${size} ${className}`}>
      <img
        src={FLAG_FILES[key]}
        alt={name ? `${name} flag` : `${key.toUpperCase()} flag`}
        width={dims.w}
        height={dims.h}
        loading="lazy"
        decoding="async"
        className="country-flag-img"
      />
    </span>
  );
}

export function CorridorFlagPair({ originCode = 'in', destCode = 'ae', size = 'sm', dark = false, label }) {
  return (
    <span className={`corridor-flag-pair ${dark ? 'on-dark' : ''}`}>
      <CountryFlag code={originCode} size={size} />
      <ArrowRight size={13} className="corridor-pair-arrow" />
      <CountryFlag code={destCode} size={size} />
      {label && <span className="corridor-pair-label">{label}</span>}
    </span>
  );
}

/* ============================================================================
   SHARED MOTION CHOREOGRAPHY (Respects prefers-reduced-motion via MotionConfig)
   ============================================================================ */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });
  return <motion.div aria-hidden="true" className="scroll-progress-bar" style={{ scaleX }} />;
}

export function RevealSection({ children, className = '', delay = 0, id }) {
  return (
    <motion.div
      id={id}
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ============================================================================
   1. COLORFUL FRAMER-GRADE HERO MINIMUM-CHARGE CALCULATOR + REAL FLAG DOCK
      Strictly highlights:
        1. Fixed exact government charges (0% markup)
        2. emirattest.com platform charge (+5% UAE VAT on platform fee only)
      3. Pickup & delivery is OFF by default — strictly optional if client needs it.
   ============================================================================ */
const HERO_TRACKS = [
  {
    id: 'india-uae',
    flag: 'in',
    destFlag: 'ae',
    accent: 'cerulean',
    label: 'India → UAE (Full Delhi Chain)',
    shortLabel: 'India → UAE',
    serviceSlug: 'educational-attestation',
    govtLabel: 'Notary + SDM Delhi + MEA + UAE Embassy Delhi & UAE MOFA (both completed in Delhi)',
    govtAed: 350,
    platformLabel: 'emirattest.com direct packet (up to 5 docs)',
    platformAed: 39,
    routeNote: 'Complete India-to-UAE chain (Notary → SDM → MEA → UAE Embassy & MOFA unified in New Delhi) · 0% govt markup',
  },
  {
    id: 'mofa-only',
    flag: 'ae',
    destFlag: 'ae',
    accent: 'emerald',
    label: 'UAE MOFA Only',
    shortLabel: 'UAE MOFA',
    serviceSlug: 'personal-attestation',
    govtLabel: 'UAE MOFA official personal / academic stamp',
    govtAed: 150,
    platformLabel: 'emirattest.com direct packet (up to 5 docs)',
    platformAed: 39,
    routeNote: 'For documents already carrying UAE Embassy stamps or eligible UAE digital certificates · 0% markup',
  },
  {
    id: 'uk-uae',
    flag: 'gb',
    destFlag: 'ae',
    accent: 'cobalt',
    label: 'UK → UAE Unified',
    shortLabel: 'UK → UAE',
    serviceSlug: 'educational-attestation',
    govtLabel: 'UK FCDO Paper Legalisation + UAE Embassy London & UAE MOFA Unified',
    govtAed: 316,
    platformLabel: 'emirattest.com direct packet (up to 5 docs)',
    platformAed: 39,
    routeNote: 'Solicitor → UK FCDO → UAE Embassy London & UAE MOFA unified legalisation · 0% govt markup',
  },
  {
    id: 'commercial',
    flag: 'ae',
    destFlag: 'ap',
    accent: 'indigo',
    label: 'Commercial / POA',
    shortLabel: 'Commercial POA',
    serviceSlug: 'commercial-attestation',
    govtLabel: 'UAE MOFA official commercial / corporate POA fee',
    govtAed: 2000,
    platformLabel: 'emirattest.com direct packet (up to 5 docs)',
    platformAed: 39,
    routeNote: 'MOFA corporate POA, MoA & board resolution official tariff · 0% markup',
  },
  {
    id: 'edas',
    flag: 'ae',
    destFlag: 'ae',
    accent: 'amber',
    label: 'eDAS Invoice / COO',
    shortLabel: 'eDAS 2.0',
    serviceSlug: 'commercial-attestation',
    govtLabel: 'UAE MOFA eDAS 2.0 digital commercial invoice / COO',
    govtAed: 150,
    platformLabel: 'emirattest.com direct coordination',
    platformAed: 39,
    routeNote: 'Digital UAE MOFA eDAS 2.0 trade attestation · no physical pickup needed',
  },
  {
    id: 'b2b',
    flag: 'ae',
    destFlag: 'ae',
    accent: 'teal',
    label: 'Corporate B2B',
    shortLabel: 'Corporate B2B',
    serviceSlug: 'personal-attestation',
    govtLabel: 'UAE MOFA official personal / academic stamp',
    govtAed: 150,
    platformLabel: 'emirattest.com B2B volume platform charge',
    platformAed: 19,
    routeNote: 'HR, typing centre & agency volume desk · fixed exact official receipts',
  },
  {
    id: 'moj',
    flag: 'ae',
    destFlag: 'ae',
    accent: 'rose',
    label: 'MOJ Translation',
    shortLabel: 'MOJ Translation',
    serviceSlug: 'legal-translation',
    govtLabel: 'Official government attestation fee',
    govtAed: 0,
    platformLabel: 'MOJ sworn Arabic ⇄ English translation (per page)',
    platformAed: 29,
    routeNote: 'Sworn UAE Ministry of Justice certified translation · digital PDF & stamped hardcopy',
  },
];

const HERO_FLAG_QUICKBAR = [
  { code: 'in', label: 'India', tag: 'SDM + Delhi Unified' },
  { code: 'gb', label: 'UK', tag: 'FCDO + London' },
  { code: 'us', label: 'USA', tag: 'State Dept + DC' },
  { code: 'ph', label: 'Philippines', tag: 'PSA + DFA' },
  { code: 'pk', label: 'Pakistan', tag: 'HEC + MOFA' },
  { code: 'ca', label: 'Canada', tag: 'GAC + Ottawa' },
  { code: 'au', label: 'Australia', tag: 'DFAT + Canberra' },
  { code: 'de', label: 'Germany', tag: 'BfAA + Berlin' },
  { code: 'fr', label: 'France', tag: 'MEAE + Paris' },
  { code: 'sg', label: 'Singapore', tag: 'SAL + MFA' },
  { code: 'eg', label: 'Egypt', tag: 'MFA + Cairo' },
  { code: 'ae', label: 'UAE MOFA', tag: 'AED 150 Fixed' },
];

const OPTIONAL_COURIER_BY_EMIRATE = {
  Dubai: 19,
  Sharjah: 25,
  Ajman: 29,
  'Abu Dhabi': 35,
  'Umm Al Quwain': 39,
  'Ras Al Khaimah': 45,
  Fujairah: 45,
};

export function HeroFlagQuickStrip({ onSelectCountry }) {
  const nav = useNavigate();
  return (
    <div className="hero-flag-dock" aria-label="Popular international corridors with real flags">
      <div className="hero-flag-dock-head">
        <span className="hero-flag-dock-dot" aria-hidden="true" />
        <b>Live Global Corridors → UAE</b>
        <span className="hero-flag-dock-sub">Click any flag to inspect exact home-country + UAE MOFA steps</span>
      </div>
      <div className="hero-flag-strip">
        {HERO_FLAG_QUICKBAR.map((item) => (
          <motion.button
            key={item.code}
            type="button"
            className="hero-flag-chip"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            onClick={() => {
              if (onSelectCountry) {
                onSelectCountry(item.code.toUpperCase());
              } else {
                nav(`/countries?code=${item.code.toUpperCase()}`);
              }
            }}
          >
            <CountryFlag code={item.code} name={item.label} size="sm" />
            <span className="hero-flag-chip-txt">
              <b>{item.label}</b>
              <small>{item.tag}</small>
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

export function HeroMinimumCalculator({ ar = false }) {
  const nav = useNavigate();
  const [trackId, setTrackId] = useState('india-uae');
  const [needPickup, setNeedPickup] = useState(false);
  const [emirate, setEmirate] = useState('Dubai');

  const track = HERO_TRACKS.find((t) => t.id === trackId) || HERO_TRACKS[0];
  const vatAed = +(track.platformAed * 0.05).toFixed(2);
  const minTotal = +(track.govtAed + track.platformAed + vatAed).toFixed(2);
  const optionalCourierTwoWay = needPickup ? OPTIONAL_COURIER_BY_EMIRATE[emirate] * 2 : 0;
  const grandTotal = +(minTotal + optionalCourierTwoWay).toFixed(2);

  return (
    <motion.div
      className="hero-min-calc framer-glass-card"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Minimum charge transparent calculator"
    >
      <div className="hero-min-calc-ribbon" aria-hidden="true" />

      <div className="hero-min-calc-head">
        <div>
          <span className="hero-min-kicker">
            {ar ? 'حاسبة الحد الأدنى للرسوم الشفافة' : 'MINIMUM CHARGE CALCULATOR · ZERO PARTNER PROCESSING FEES'}
          </span>
          <h2>
            {ar ? '1. الرسوم الحكومية الثابتة + 2. رسوم منصة إيميراتست فقط' : '1. Fixed exact government charges + 2. emirattest.com platform charge'}
          </h2>
        </div>
        <span className="hero-min-verified">
          <BadgeCheck size={14} /> {ar ? 'فوترة حكومية فعلية بدون زيادة' : '0% government fee markup'}
        </span>
      </div>

      <div className="hero-track-pills" role="tablist" aria-label="Document fee schedule">
        {HERO_TRACKS.map((tr) => {
          const active = tr.id === trackId;
          return (
            <button
              key={tr.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`hero-track-pill ${active ? 'active' : ''}`}
              onClick={() => setTrackId(tr.id)}
            >
              {active && (
                <motion.span
                  layoutId="hero-min-track-pill"
                  className="hero-track-pill-bg"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <span className="hero-track-pill-txt">
                <CountryFlag code={tr.flag} size="xs" />
                <span>{tr.shortLabel}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="hero-min-grid">
        <div className="hero-min-lines">
          {/* LINE 1: FIXED EXACT GOVERNMENT CHARGE (CERULEAN SKY GLASS) */}
          <div className="hero-min-row featured cerulean">
            <span className="hero-min-num cerulean">1</span>
            <div className="hero-min-row-copy">
              <b>Fixed exact government charges</b>
              <span>{track.govtLabel} · 0% markup</span>
            </div>
            <div className="hero-min-row-val cerulean">
              <AnimatedNumber value={track.govtAed} prefix="AED " decimals={2} />
            </div>
          </div>

          {/* LINE 2: EMIRATTEST PLATFORM CHARGE (EMERALD MINT GLASS) */}
          <div className="hero-min-row featured emerald">
            <span className="hero-min-num teal">2</span>
            <div className="hero-min-row-copy">
              <b>emirattest.com platform charge</b>
              <span>{track.platformLabel} (+AED {vatAed.toFixed(2)} UAE 5% VAT strictly on platform fee)</span>
            </div>
            <div className="hero-min-row-val teal">
              <AnimatedNumber value={track.platformAed} prefix="AED " decimals={2} />
            </div>
          </div>

          {/* LINE 3: OPTIONAL PICKUP & DELIVERY (CLIENT REQUIREMENT ONLY — NOT PROMOTED) */}
          <div className={`hero-min-row optional ${needPickup ? 'enabled' : ''}`}>
            <span className="hero-min-num muted">3</span>
            <div className="hero-min-row-copy">
              <label className="hero-optional-check">
                <input
                  type="checkbox"
                  checked={needPickup}
                  onChange={(e) => setNeedPickup(e.target.checked)}
                />
                <span>
                  <b>Pickup &amp; delivery</b> <em>(optional — only if you need collection)</em>
                </span>
              </label>
              <AnimatePresence initial={false}>
                {needPickup ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ overflow: 'hidden', marginTop: 8 }}
                  >
                    <div className="row gap-s" style={{ alignItems: 'center' }}>
                      <span className="tiny muted">Your Emirate (pickup + return):</span>
                      <select
                        aria-label="Select Emirate for optional pickup and delivery"
                        className="hero-mini-select"
                        value={emirate}
                        onChange={(e) => setEmirate(e.target.value)}
                      >
                        {Object.keys(OPTIONAL_COURIER_BY_EMIRATE).map((em) => (
                          <option key={em} value={em}>{em}</option>
                        ))}
                      </select>
                    </div>
                  </motion.div>
                ) : (
                  <span className="tiny muted">Not required for digital MOFA / Dubai desk drop-off — added only on client request.</span>
                )}
              </AnimatePresence>
            </div>
            <div className="hero-min-row-val muted">
              {needPickup ? (
                <AnimatedNumber value={optionalCourierTwoWay} prefix="+AED " decimals={2} />
              ) : (
                <span className="hero-opt-tag">Optional</span>
              )}
            </div>
          </div>
        </div>

        {/* Vibrant Framer Gradient Minimum Total Card */}
        <div className="hero-min-summary">
          <div>
            <div className="row between" style={{ alignItems: 'center', marginBottom: 10 }}>
              <div className="hero-min-summary-label">
                {needPickup ? 'Total (1 + 2 + optional 3)' : 'Minimum charge (1 + 2 only)'}
              </div>
              <CorridorFlagPair originCode={track.flag} destCode={track.destFlag} size="xs" dark />
            </div>
            <div className="hero-min-total">
              <AnimatedNumber value={grandTotal} prefix="AED " decimals={2} />
            </div>
            <p className="hero-min-note">
              {track.routeNote}. {needPickup ? `Includes optional ${emirate} two-way collection.` : 'Incl. 5% UAE VAT strictly on platform charge.'}
            </p>
          </div>
          <div className="hero-min-cta-col">
            <button
              type="button"
              className="ts-action-btn vibrant"
              style={{ width: '100%' }}
              onClick={() => nav(`/calculator?service=${track.serviceSlug}`)}
            >
              <span>Full route &amp; country quote</span>
            </button>
            <Link to="/mobile" className="ts-outline-btn" style={{ width: '100%' }}>
              Free zero-storage document scan
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ============================================================================
   2. 18-COUNTRY GLOBAL ATTESTATION CORRIDOR HUB WITH REAL PHOTO FLAGS
      Complete home-country & UAE MOFA chains with zero third-party brand names.
   ============================================================================ */
const REGION_THEME = {
  All: { bg: '#0F2544', soft: '#EFF6FF', border: '#BFDBFE', text: '#0F2544', pillBg: '#0F2544' },
  'South Asia': { bg: '#D97706', soft: '#FFFBEB', border: '#FCD34D', text: '#B45309', pillBg: '#D97706' },
  'UK & Europe': { bg: '#1D4ED8', soft: '#EFF6FF', border: '#93C5FD', text: '#1D4ED8', pillBg: '#1D4ED8' },
  'North America & Oceania': { bg: '#0284C7', soft: '#F0F9FF', border: '#7DD3FC', text: '#0369A1', pillBg: '#0284C7' },
  'Asia-Pacific': { bg: '#059669', soft: '#ECFDF5', border: '#6EE7B7', text: '#047857', pillBg: '#059669' },
  'Middle East & Africa': { bg: '#0B877D', soft: '#ECFEFC', border: '#5EEAD4', text: '#0F766E', pillBg: '#0B877D' },
  'Outbound Apostille': { bg: '#4F46E5', soft: '#EEF2FF', border: '#A5B4FC', text: '#4338CA', pillBg: '#4F46E5' },
};

export const COUNTRY_CORRIDORS = [
  {
    code: 'IN',
    name: 'India → UAE',
    region: 'South Asia',
    photo: '/images/hero-dubai-attestation-desk.webp',
    timeline: '6–12 working days (SDM Delhi unified flow)',
    mofaInUaeDays: 'Completed together in New Delhi',
    fixedGovtUae: 'AED 350 total (Notary + SDM Delhi + MEA + UAE Embassy Delhi AED 150 + UAE MOFA in Delhi AED 150)',
    platformFee: 'AED 39 Direct (up to 5 docs) · AED 19 B2B',
    steps: [
      'Notary Public Attestation (India) — confirms original document authenticity',
      'Sub-Divisional Magistrate (SDM), New Delhi — fast state-level authentication (or State HRD / Home Dept. only where specifically mandated)',
      'Ministry of External Affairs (MEA), New Delhi — central Indian government authentication',
      'UAE Embassy New Delhi + UAE MOFA (Both Completed Together in New Delhi) — unified diplomatic legalisation & UAE MOFA stamp in one Delhi cycle',
    ],
    rejectionTrap: 'Indian universities with UAE branch campuses (e.g., Amity, BITS Pilani, Anna, Bangalore, Mangalore, Punjab) are accredited in India and still require Indian authority attestation. Never laminate original certificates; include full transcripts for degrees.',
    serviceSlug: 'educational-attestation',
  },
  {
    code: 'GB',
    name: 'United Kingdom → UAE',
    region: 'UK & Europe',
    photo: '/images/global-apostille-network.webp',
    timeline: '8–16 working days',
    mofaInUaeDays: 'Unified with UAE Embassy London or 1–2 days in UAE',
    fixedGovtUae: 'UK Solicitor + FCDO Paper Apostille (£45 exact) + UAE Embassy London & UAE MOFA unified (~AED 316)',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'UK Solicitor or Notary Public Certification (verifies academic / copy authenticity)',
      'UK FCDO Paper Apostille / Legalisation (Foreign, Commonwealth & Development Office)',
      'UAE Embassy London Unified Attestation (covers Embassy legalisation + UAE MOFA)',
      'Final UAE MOFA verification (if physical sticker is separately requested in UAE)',
    ],
    rejectionTrap: 'Degrees studied at UK university branch campuses inside the UAE (e.g., Middlesex, Heriot-Watt, Bolton) are UK-awarded and still require UK attestation. Standalone UK e-Apostilles without the UAE Embassy stamp are rejected inside the UAE.',
    serviceSlug: 'educational-attestation',
  },
  {
    code: 'US',
    name: 'United States → UAE',
    region: 'North America & Oceania',
    photo: '/images/corridor-embassy-stamps.webp',
    timeline: '15–35 working days (US federal queue)',
    mofaInUaeDays: 'Unified with UAE Embassy DC or 1–2 days in UAE',
    fixedGovtUae: 'State Secretary of State + US Dept. of State ($20 exact) + UAE Embassy DC & UAE MOFA',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'US Notary Public & County Clerk (where required by the issuing state)',
      'Secretary of State Authentication (issuing US state; skipped for federal FBI PCC)',
      'US Department of State Authentication (Washington, D.C.)',
      'UAE Embassy Washington, D.C. Unified Legalisation + UAE MOFA',
    ],
    rejectionTrap: 'USA is a Hague member, but UAE is NOT: an Apostille alone is invalid in UAE. Federal records (FBI background check) go straight to US Dept. of State, while state-issued degrees and civil records require Secretary of State authentication first.',
    serviceSlug: 'educational-attestation',
  },
  {
    code: 'CA',
    name: 'Canada → UAE',
    region: 'North America & Oceania',
    photo: '/images/global-apostille-network.webp',
    timeline: '12–28 working days',
    mofaInUaeDays: '1–2 working days once in UAE',
    fixedGovtUae: 'Provincial / Global Affairs Canada + UAE Embassy Ottawa + UAE MOFA (AED 150)',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'Canadian Notary Public Certification (academic / corporate / copies)',
      'Provincial Competent Authority or Global Affairs Canada (GAC) Authentication',
      'UAE Embassy Ottawa Legalisation',
      'UAE MOFA Final Attestation',
    ],
    rejectionTrap: 'Even after Canada joined the Hague Convention, UAE requires diplomatic legalisation: Canadian certificates must receive UAE Embassy Ottawa authentication before UAE MOFA.',
    serviceSlug: 'educational-attestation',
  },
  {
    code: 'AU',
    name: 'Australia → UAE',
    region: 'North America & Oceania',
    photo: '/images/mohesr-graduate-dubai.webp',
    timeline: '10–20 working days',
    mofaInUaeDays: '1–2 working days once in UAE',
    fixedGovtUae: 'DFAT Authentication official tariff + UAE Embassy Canberra + UAE MOFA (AED 150)',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'University Registrar Verification (degrees) or Australian Notary Public (other docs)',
      'Notarization with signed and sealed Notary Public certificate',
      'DFAT Authentication (Department of Foreign Affairs and Trade — request Authentication, not Apostille)',
      'UAE Embassy Canberra Legalisation → UAE MOFA Final Attestation',
    ],
    rejectionTrap: 'Always request a DFAT Authentication certificate (non-Hague destination) rather than a Hague Apostille, otherwise the UAE Embassy in Canberra may decline to legalise the document.',
    serviceSlug: 'educational-attestation',
  },
  {
    code: 'PH',
    name: 'Philippines → UAE',
    region: 'South Asia',
    photo: '/images/mohesr-graduate-dubai.webp',
    timeline: '10–20 working days',
    mofaInUaeDays: '1–2 working days once in UAE',
    fixedGovtUae: 'DFA official tariff + UAE Embassy Manila + UAE MOFA (AED 150)',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'PSA Security Paper (birth/marriage) or CHED CAV Verification (educational degrees)',
      'Department of Foreign Affairs (DFA) Manila Authentication',
      'UAE Embassy Manila Legalisation',
      'UAE MOFA Final Attestation',
    ],
    rejectionTrap: 'Old NSO civil certificates are rejected; obtain fresh PSA Security Paper (SECPA) first and ensure the UAE Embassy Manila stamp is applied after DFA.',
    serviceSlug: 'personal-attestation',
  },
  {
    code: 'PK',
    name: 'Pakistan → UAE',
    region: 'South Asia',
    photo: '/images/hero-dubai-attestation-desk.webp',
    timeline: '10–22 working days',
    mofaInUaeDays: 'Unified with UAE Mission or 1–2 days in UAE',
    fixedGovtUae: 'HEC / IBCC + MOFA Pakistan official tariff + UAE Embassy & UAE MOFA Unified (~AED 316)',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'HEC Online Verification (university degrees) / IBCC (school) / NADRA MRC (marriage)',
      'MOFA Pakistan Attestation (Islamabad / Karachi / Lahore)',
      'UAE Embassy Islamabad / Consulate Karachi Unified Portal (+ UAE MOFA)',
      'Final UAE MOFA verification where applicable',
    ],
    rejectionTrap: 'Handwritten Nikah Namas without a NADRA computerized Marriage Registration Certificate (MRC) or missing HEC QR verification trigger embassy holds.',
    serviceSlug: 'educational-attestation',
  },
  {
    code: 'DE',
    name: 'Germany → UAE',
    region: 'UK & Europe',
    photo: '/images/global-apostille-network.webp',
    timeline: '12–25 working days',
    mofaInUaeDays: '1–2 working days once in UAE',
    fixedGovtUae: 'State Authority + BfAA Federal Legalisation + UAE Embassy Berlin + UAE MOFA (AED 150)',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'University Registrar Certified Copy (must be signed by Registrar & less than 6 months old!)',
      'German State Authority / District Court Pre-Authentication (Beglaubigung)',
      'Federal Office for Foreign Affairs (BfAA — Endbeglaubigung) & UAE Embassy Berlin',
      'UAE MOFA Attestation + UAE MOJ Sworn Legal Translation (German → Arabic/English)',
    ],
    rejectionTrap: 'Critical rule for German degrees: you cannot submit just the plain original diploma — your German university Registrar must issue a signed certified copy under 6 months old for superlegalisation.',
    serviceSlug: 'legal-translation',
  },
  {
    code: 'FR',
    name: 'France → UAE',
    region: 'UK & Europe',
    photo: '/images/moj-legal-translator-desk.webp',
    timeline: '10–20 working days',
    mofaInUaeDays: '1–2 working days once in UAE',
    fixedGovtUae: 'Notary / Mairie + French MEAE + UAE Embassy Paris + UAE MOFA (AED 150)',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'Notary Public / Mairie / Chamber of Commerce Certification in France',
      'French Ministry of Foreign Affairs (MEAE) Legalisation',
      'UAE Embassy Paris Legalisation',
      'UAE MOFA Attestation + UAE MOJ Sworn Legal Translation (French → Arabic/English)',
    ],
    rejectionTrap: 'French civil status extracts (Acte de naissance / mariage) older than 3 months are routinely rejected — request a fresh extract before MEAE legalisation.',
    serviceSlug: 'legal-translation',
  },
  {
    code: 'ES',
    name: 'Spain → UAE',
    region: 'UK & Europe',
    photo: '/images/corridor-embassy-stamps.webp',
    timeline: '12–22 working days',
    mofaInUaeDays: '1–2 working days once in UAE',
    fixedGovtUae: 'Spanish Ministry of Justice / MFA + UAE Embassy Madrid + UAE MOFA (AED 150)',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'Spanish Ministry of Education / Notary Public / Ministry of Justice Verification',
      'Spanish Ministry of Foreign Affairs (MAEC) Legalisation (non-Hague route for UAE)',
      'UAE Embassy Madrid Legalisation',
      'UAE MOFA Attestation + UAE MOJ Sworn Translation (Spanish → English/Arabic)',
    ],
    rejectionTrap: 'A Spanish Hague Apostille alone is NOT accepted in the UAE; original Spanish certificates require Ministry of Justice + Spanish MFA + UAE Embassy Madrid legalisation plus certified translation.',
    serviceSlug: 'legal-translation',
  },
  {
    code: 'IT',
    name: 'Italy → UAE',
    region: 'UK & Europe',
    photo: '/images/global-apostille-network.webp',
    timeline: '12–24 working days',
    mofaInUaeDays: '1–2 working days once in UAE',
    fixedGovtUae: 'Prefettura / Procura della Repubblica + UAE Embassy Rome + UAE MOFA (AED 150)',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'Issuing Italian University / Municipality / Chamber of Commerce Certification',
      'Prefettura or Procura della Repubblica Legalisation (non-Hague stamp)',
      'UAE Embassy Rome Legalisation',
      'UAE MOFA Attestation + UAE MOJ Sworn Translation (Italian → English/Arabic)',
    ],
    rejectionTrap: 'Ensure the Prefettura / Procura applies standard diplomatic legalisation rather than a Hague Apostille, and pair with MOJ-certified translation for UAE ministries.',
    serviceSlug: 'legal-translation',
  },
  {
    code: 'DK',
    name: 'Denmark → UAE',
    region: 'UK & Europe',
    photo: '/images/corridor-embassy-stamps.webp',
    timeline: '10–18 working days',
    mofaInUaeDays: '1–2 working days once in UAE',
    fixedGovtUae: 'Danish MFA Legalisation + UAE Embassy Copenhagen + UAE MOFA (AED 150)',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'Danish Ministry of Education or Local Notary Verification',
      'Ministry of Foreign Affairs of Denmark Authentication',
      'UAE Embassy Copenhagen Legalisation',
      'UAE MOFA Final Attestation (no personal presence in Denmark required)',
    ],
    rejectionTrap: 'Danish documents require local ratification followed by UAE Embassy Copenhagen superlegalisation before UAE MOFA — an Apostille alone is not valid inside the UAE.',
    serviceSlug: 'educational-attestation',
  },
  {
    code: 'SG',
    name: 'Singapore → UAE',
    region: 'Asia-Pacific',
    photo: '/images/mohesr-graduate-dubai.webp',
    timeline: '8–16 working days',
    mofaInUaeDays: '1–2 working days once in UAE',
    fixedGovtUae: 'Notary + Singapore Academy of Law + MFA Singapore + UAE Embassy + UAE MOFA (AED 150)',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'Singapore Notary Public & Ministry of Education (for educational certificates)',
      'Singapore Academy of Law (SAL) Authentication',
      'Ministry of Foreign Affairs (MFA) Singapore & UAE Embassy Singapore',
      'UAE MOFA Final Attestation (personal presence in Singapore not required)',
    ],
    rejectionTrap: 'Private diplomas and corporate instruments in Singapore must pass Singapore Academy of Law authentication before MFA and UAE Embassy Singapore.',
    serviceSlug: 'educational-attestation',
  },
  {
    code: 'RU',
    name: 'Russia → UAE',
    region: 'UK & Europe',
    photo: '/images/moj-legal-translator-desk.webp',
    timeline: '14–28 working days',
    mofaInUaeDays: '1–2 working days once in UAE',
    fixedGovtUae: 'Russian MOJ / MFA Legalisation + UAE Embassy Moscow + UAE MOFA (AED 150)',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'Notarized Certified Translation + Archive Certificate (required for Russian degrees)',
      'Ministry of Justice & Ministry of Foreign Affairs of the Russian Federation',
      'UAE Embassy Moscow Superlegalisation',
      'UAE MOFA Final Attestation (no personal travel to Russia required)',
    ],
    rejectionTrap: 'Russian university degrees require an official university archive confirmation certificate alongside notarized translation prior to Russian MFA and UAE Embassy Moscow legalisation.',
    serviceSlug: 'educational-attestation',
  },
  {
    code: 'EG',
    name: 'Egypt → UAE',
    region: 'Middle East & Africa',
    photo: '/images/moj-legal-translator-desk.webp',
    timeline: '7–16 working days',
    mofaInUaeDays: '1–2 working days once in UAE',
    fixedGovtUae: 'Egyptian MFA + UAE Embassy Cairo (AED 150) + UAE MOFA (AED 150)',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'Issuing Egyptian Ministry / Supreme Council of Universities Verification',
      'Ministry of Foreign Affairs Egypt Authentication',
      'UAE Embassy Cairo Legalisation',
      'UAE MOFA Final Attestation',
    ],
    rejectionTrap: 'Arabic civil and academic originals are accepted directly by UAE federal authorities without English translation unless a private employer specifically requests an English MOJ translation.',
    serviceSlug: 'personal-attestation',
  },
  {
    code: 'LB',
    name: 'Lebanon → UAE',
    region: 'Middle East & Africa',
    photo: '/images/hero-dubai-attestation-desk.webp',
    timeline: '10–20 working days',
    mofaInUaeDays: '1–2 working days once in UAE',
    fixedGovtUae: 'Lebanese MFA + UAE Embassy Beirut + UAE MOFA (AED 150)',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'Competent Local Ministry Verification in Lebanon (Education / Interior / Justice)',
      'Ministry of Foreign Affairs and Emigrants Lebanon Authentication',
      'UAE Embassy Beirut Superlegalisation',
      'UAE MOFA Final Attestation (Lebanon is non-Hague — Apostille does not apply)',
    ],
    rejectionTrap: 'Lebanon is not a member of the Hague Apostille Convention; every academic, marriage, birth, or commercial document requires complete Beirut ministry + UAE Embassy superlegalisation.',
    serviceSlug: 'personal-attestation',
  },
  {
    code: 'ZA',
    name: 'South Africa → UAE',
    region: 'Middle East & Africa',
    photo: '/images/corridor-embassy-stamps.webp',
    timeline: '15–28 working days',
    mofaInUaeDays: '1–2 working days once in UAE',
    fixedGovtUae: 'SAQA / DIRCO Pretoria + UAE Embassy Pretoria + UAE MOFA (AED 150)',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'SAQA / High Court Notary (degrees) or Unabridged DHA Certificate (birth/marriage)',
      'DIRCO Legalisation (Pretoria — request Authentication Certificate)',
      'UAE Embassy Pretoria Legalisation',
      'UAE MOFA Final Attestation',
    ],
    rejectionTrap: 'Abridged South African birth or marriage certificates are rejected for UAE family visas; always obtain the Unabridged DHA certificate before DIRCO legalisation.',
    serviceSlug: 'personal-attestation',
  },
  {
    code: 'AP',
    name: 'Outbound → Hague Apostille Worldwide',
    region: 'Outbound Apostille',
    photo: '/images/global-apostille-network.webp',
    timeline: '3–10 working days (jurisdiction-dependent)',
    mofaInUaeDays: 'Single-stage where Apostille accepted',
    fixedGovtUae: 'Exact competent authority Apostille tariff (0% markup)',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'Confirm destination country is an active 1961 Hague Apostille Convention signatory',
      'Notarisation / Local Competent Authority Authentication',
      'Single-Stage Hague Apostille Issuance (bilateral embassy legalisation bypassed)',
      'Optional Sworn Legal Translation if destination language differs',
    ],
    rejectionTrap: 'Verify whether your destination authority accepts an electronic e-Apostille or mandates a physical paper Apostille ribbon before ordering.',
    serviceSlug: 'educational-attestation',
  },
];

const REGIONS = ['All', 'South Asia', 'UK & Europe', 'North America & Oceania', 'Asia-Pacific', 'Middle East & Africa', 'Outbound Apostille'];

export function CountryCorridorHub({ compact = false, externalCode = null }) {
  const nav = useNavigate();
  const [region, setRegion] = useState('All');
  const [query, setQuery] = useState('');
  const [selectedCode, setSelectedCode] = useState(externalCode || 'IN');

  useEffect(() => {
    if (externalCode && COUNTRY_CORRIDORS.some((c) => c.code === externalCode)) {
      setRegion('All');
      setQuery('');
      setSelectedCode(externalCode);
    }
  }, [externalCode]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COUNTRY_CORRIDORS.filter((c) => {
      if (region !== 'All' && c.region !== region) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.region.toLowerCase().includes(q) ||
        c.steps.some((s) => s.toLowerCase().includes(q)) ||
        c.rejectionTrap.toLowerCase().includes(q)
      );
    });
  }, [region, query]);

  const active = filtered.find((c) => c.code === selectedCode) || filtered[0] || COUNTRY_CORRIDORS[0];
  const rTheme = REGION_THEME[active.region] || REGION_THEME.All;

  return (
    <div className="country-hub" id="country-corridors">
      <div className="row between" style={{ alignItems: 'flex-end', gap: 20, marginBottom: 24 }}>
        <div>
          <span className="eyebrow colorful-eyebrow" style={{ marginBottom: 6 }}>GLOBAL CORRIDOR REGISTRY · 18 JURISDICTIONS</span>
          <h2 style={{ fontSize: 'clamp(1.85rem, 3vw, 2.75rem)', margin: 0, color: '#0F2544', maxWidth: '22ch' }}>
            Exact home-country &amp; UAE MOFA process by country.
          </h2>
        </div>
        <div className="country-search-wrap">
          <Search size={15} color="#0481C4" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search India, SDM, UK, USA, Germany, Singapore..."
            aria-label="Filter attestation countries"
          />
        </div>
      </div>

      <div className="country-region-bar" role="tablist" aria-label="Filter by region">
        {REGIONS.map((rg) => {
          const isAct = region === rg;
          const th = REGION_THEME[rg] || REGION_THEME.All;
          return (
            <button
              key={rg}
              type="button"
              role="tab"
              aria-selected={isAct}
              className={`country-region-btn ${isAct ? 'active' : ''}`}
              style={isAct ? { background: th.pillBg, borderColor: th.pillBg, color: '#FFFFFF' } : undefined}
              onClick={() => setRegion(rg)}
            >
              {!isAct && <span className="region-dot" style={{ background: th.pillBg }} />}
              {rg}
            </button>
          );
        })}
      </div>

      <div className="country-hub-grid">
        <div className="country-list" role="listbox" aria-label="Supported jurisdictions">
          {filtered.map((c) => {
            const isSel = active.code === c.code;
            const cTheme = REGION_THEME[c.region] || REGION_THEME.All;
            return (
              <button
                key={c.code}
                type="button"
                role="option"
                aria-selected={isSel}
                className={`country-item ${isSel ? 'active' : ''}`}
                style={isSel ? { borderColor: cTheme.bg, background: cTheme.soft } : undefined}
                onClick={() => setSelectedCode(c.code)}
              >
                <CountryFlag code={c.code} name={c.name} size="md" />
                <div style={{ textAlign: 'start', minWidth: 0 }}>
                  <b>{c.name}</b>
                  <span>
                    <i className="country-region-dot" style={{ background: cTheme.bg }} />
                    {c.region} · {c.timeline.split(' ')[0]} days
                  </span>
                </div>
                <ArrowRight size={15} className="country-arrow" style={isSel ? { color: cTheme.bg } : undefined} />
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className="tiny muted" style={{ padding: 16 }}>
              No corridor matched "{query}". Try India, UK, USA, Germany, Singapore, Canada, or Apostille.
            </div>
          )}
        </div>

        <TransitionPanel activeIndex={active.code}>
          <div className="country-detail-card">
            <div className="country-detail-hero">
              <img
                src={active.photo}
                alt={`${active.name} document legalisation`}
                width="1600"
                height="900"
                loading="lazy"
                decoding="async"
              />
              <div className="country-detail-scrim" />
              <div className="country-detail-head">
                <div className="row gap-s" style={{ alignItems: 'center', marginBottom: 8 }}>
                  <CorridorFlagPair
                    originCode={active.code === 'AP' ? 'ae' : active.code.toLowerCase()}
                    destCode={active.code === 'AP' ? 'ap' : 'ae'}
                    size="sm"
                    dark
                  />
                  <span className="country-badge" style={{ background: rTheme.bg, marginBottom: 0 }}>
                    {active.region}
                  </span>
                </div>
                <h3>{active.name}</h3>
                <p><Clock size={13} /> End-to-end window: <b>{active.timeline}</b> · MOFA leg: {active.mofaInUaeDays}</p>
              </div>
            </div>

            <div className="country-detail-body">
              <div className="country-price-pair">
                <div className="country-price-box cerulean">
                  <span className="tiny" style={{ color: '#0369A1', fontWeight: 700 }}>1. Fixed exact government charges (0% markup)</span>
                  <b>{active.fixedGovtUae}</b>
                </div>
                <div className="country-price-box teal">
                  <span className="tiny" style={{ color: '#0F766E', fontWeight: 700 }}>2. emirattest.com platform charge</span>
                  <b>{active.platformFee}</b>
                </div>
              </div>

              <h4 style={{ margin: '18px 0 10px', fontSize: 14.5, color: '#0F2544' }}>Mandatory step-by-step authentication chain</h4>
              <ol className="country-chain-list colorful-steps">
                {active.steps.map((st, idx) => (
                  <li key={st} className={`step-tone-${idx + 1}`}>
                    <span>0{idx + 1}</span>
                    <div>{st}</div>
                  </li>
                ))}
              </ol>

              <div className="country-trap-box">
                <AlertTriangle size={16} color="#D97706" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <b>Critical jurisdiction rule:</b> {active.rejectionTrap}
                </div>
              </div>

              <div className="row between mt" style={{ gap: 10 }}>
                <div className="row gap-s">
                  <button
                    type="button"
                    className="ts-action-btn"
                    onClick={() => nav(`/calculator?service=${active.serviceSlug}`)}
                  >
                    <span>Calculate 1 + 2 minimum cost</span>
                  </button>
                  <Link to="/command-center?tab=preflight" className="ts-outline-btn">
                    Check readiness
                  </Link>
                </div>
                {compact && (
                  <Link to="/countries" style={{ fontSize: 13.5, fontWeight: 700, color: '#0481C4' }}>
                    Open all 18 countries &amp; 12 document guides →
                  </Link>
                )}
              </div>
            </div>
          </div>
        </TransitionPanel>
      </div>
    </div>
  );
}

/* ============================================================================
   3. COLOR-CODED 12-DOCUMENT ATTESTATION PROCESS ENCYCLOPEDIA
      Every major personal, educational, civil, legal & commercial document type
      + 2026 UAE MOFA Paperless Digital Rule callout.
   ============================================================================ */
const DOC_CATEGORY_THEME = {
  Educational: { color: '#0481C4', soft: '#F0F9FF', border: '#BAE6FD', grad: 'linear-gradient(135deg, #0481C4 0%, #1D4ED8 100%)' },
  'Personal & Family': { color: '#E11D48', soft: '#FFF1F2', border: '#FECDD3', grad: 'linear-gradient(135deg, #E11D48 0%, #F43F5E 100%)' },
  'Personal & Legal': { color: '#6D28D9', soft: '#F5F3FF', border: '#DDD6FE', grad: 'linear-gradient(135deg, #6D28D9 0%, #4F46E5 100%)' },
  Employment: { color: '#0B877D', soft: '#ECFEFC', border: '#99F6E4', grad: 'linear-gradient(135deg, #0B877D 0%, #059669 100%)' },
  'Residency & Security': { color: '#D97706', soft: '#FFFBEB', border: '#FDE68A', grad: 'linear-gradient(135deg, #D97706 0%, #EA580C 100%)' },
  'Legal & Courts': { color: '#1D4ED8', soft: '#EFF6FF', border: '#BFDBFE', grad: 'linear-gradient(135deg, #1D4ED8 0%, #1E40AF 100%)' },
  'Corporate & Trade': { color: '#047857', soft: '#ECFDF5', border: '#A7F3D0', grad: 'linear-gradient(135deg, #047857 0%, #0B877D 100%)' },
  Notarization: { color: '#4338CA', soft: '#EEF2FF', border: '#C7D2FE', grad: 'linear-gradient(135deg, #4338CA 0%, #6366F1 100%)' },
};

export const DOCUMENT_PROCESSES = [
  {
    id: 'degree',
    label: 'Degree Certificate',
    category: 'Educational',
    govtFee: 'AED 150 UAE MOFA (India full Delhi chain: AED 350 fixed exact govt)',
    platformFee: 'AED 39 Direct (up to 5 docs) · AED 19 B2B',
    purposes: ['UAE employment visa & MOHRE labour contract', 'Skilled occupational level classification', '10-Year UAE Golden Visa & MOHESR recognition', 'Higher education admission in UAE universities'],
    requiredDocs: ['Original unlaminated university degree parchment', 'Original complete academic mark-sheets / transcripts', 'Clear passport bio-page copy of certificate holder', 'Prior attestation stamps (if partially completed)'],
    steps: [
      'Home-country notarisation / university verification (India: Notary → SDM New Delhi or State HRD)',
      'Origin Foreign Ministry authentication (MEA India / UK FCDO / US Dept. of State / DFAT / GAC)',
      'UAE Embassy legalisation in issuing country (India: completed together with UAE MOFA in Delhi)',
      'UAE MOFA final attestation (or separate MOHESR PSV recognition if required for licensing)',
    ],
    specialNote: 'Graduates of UAE branch campuses of foreign universities (Indian or UK-accredited campuses in Dubai/RAK) still require home-country attestation because the degree is issued by the parent foreign university.',
    serviceSlug: 'educational-attestation',
  },
  {
    id: 'diploma',
    label: 'Diploma Certificate',
    category: 'Educational',
    govtFee: 'AED 150 UAE MOFA (India full Delhi chain: AED 350 fixed exact govt)',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    purposes: ['Technical, engineering, healthcare & vocational job visas', 'Professional trade licensing & employer HR compliance', 'Bridging programs & further studies in the UAE'],
    requiredDocs: ['Original unlaminated diploma certificate', 'Semester mark-sheets / transcript copies', 'Passport copy of the holder'],
    steps: [
      'Issuing institution / local Notary verification in home country',
      'State authentication (SDM New Delhi / State Board / Home Dept.)',
      'Home Foreign Ministry (MEA / FCDO / MFA) authentication',
      'UAE Embassy legalisation + UAE MOFA final stamp (both done in Delhi for India)',
    ],
    specialNote: 'Confirm whether your diploma was awarded by an accredited national board/university before submission so embassy verification clears smoothly.',
    serviceSlug: 'educational-attestation',
  },
  {
    id: 'marriage',
    label: 'Marriage Certificate',
    category: 'Personal & Family',
    govtFee: 'AED 150 UAE MOFA (India full Delhi chain: AED 350 fixed exact govt)',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    purposes: ['Sponsoring spouse on a UAE residence visa', 'Adding spouse name to passport & family medical insurance', 'Hospital maternity admission in the UAE', 'Applying for newborn child passport & residency'],
    requiredDocs: ['Original government-registered marriage certificate (unlaminated)', 'Passport copies of both husband and wife', 'Previous embassy stamps (if applicable)'],
    steps: [
      'Home-country notarisation & SDM / State Home Dept. authentication',
      'Origin Foreign Ministry (MEA / FCDO / DFA / State Dept.) authentication',
      'UAE Embassy legalisation in country of marriage',
      'UAE MOFA final attestation (+ MOJ sworn Arabic translation if non-Arabic/English)',
    ],
    specialNote: 'Exact name spelling across the marriage certificate and both spouses’ passports is strictly checked by UAE immigration (ICP/GDRFA).',
    serviceSlug: 'personal-attestation',
  },
  {
    id: 'birth',
    label: 'Birth Certificate',
    category: 'Personal & Family',
    govtFee: 'AED 150 UAE MOFA (Digital or Physical)',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    purposes: ['Sponsoring children on UAE family residence visas', 'UAE school admission & medical insurance enrollment', 'Child passport registration & citizenship filings'],
    requiredDocs: ['Original municipal/government birth certificate (or official digital PDF if online-issued)', 'Passport copies of child and parents', 'Emirates ID copy of sponsoring parent (if in UAE)'],
    steps: [
      'Check issuance format: digitally issued UAE birth certificates MUST use paperless online MOFA attestation',
      'For foreign paper birth certificates: Home Notary / SDM / Home Dept. authentication',
      'Home Foreign Ministry (MEA / MFA) → UAE Embassy in country of birth',
      'UAE MOFA final attestation (completed together in Delhi for Indian certificates)',
    ],
    specialNote: 'Paperless MOFA Rule: If a birth certificate was issued digitally online, do NOT print it for a paper MOFA stamp — it must be attested electronically via UAE MOFA’s digital system.',
    serviceSlug: 'personal-attestation',
  },
  {
    id: 'divorce',
    label: 'Divorce Decree',
    category: 'Personal & Legal',
    govtFee: 'AED 150 UAE MOFA (+ home-country chain if foreign)',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    purposes: ['Updating marital status & name change on passport/Emirates ID', 'Obtaining a Singleness / No-Impediment Certificate for remarriage', 'Updating insurance beneficiaries & child custody/court records'],
    requiredDocs: ['Original court-issued Final Divorce Judgment / Decree Absolute', 'Passport copies of the applicant', 'Court seal & registrar signature clearly visible'],
    steps: [
      'Court Registrar & Notary Public verification in home country',
      'Home Ministry of Justice / SDM & Foreign Ministry (MEA / MFA)',
      'UAE Embassy / Consulate legalisation in issuing country',
      'UAE MOFA final attestation + UAE MOJ Sworn Arabic Legal Translation (if required by UAE courts)',
    ],
    specialNote: 'Preliminary or conditional decrees are rejected — ensure you submit the final, absolute court judgment carrying the official court seal.',
    serviceSlug: 'personal-attestation',
  },
  {
    id: 'death',
    label: 'Death Certificate',
    category: 'Personal & Legal',
    govtFee: 'AED 150 UAE MOFA (Digital or Physical)',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    purposes: ['Life insurance & gratuity beneficiary claims', 'Inheritance, probate & property estate settlement', 'Bank account closure & legal obligations abroad or in UAE'],
    requiredDocs: ['Original government-registered death certificate (or official digital PDF)', 'Passport copy of the deceased & authorized family applicant'],
    steps: [
      'Online-issued death certificates follow UAE MOFA paperless digital attestation',
      'Foreign paper certificates: Home Department / SDM & Notary authentication',
      'Home Foreign Ministry (MEA / MFA) → UAE Embassy legalisation',
      'UAE MOFA final attestation (+ MOJ Arabic translation where required for UAE estate courts)',
    ],
    specialNote: 'Paperless MOFA Rule applies: digitally created UAE death certificates must be attested online through MOFA rather than printed for physical stamping.',
    serviceSlug: 'personal-attestation',
  },
  {
    id: 'transfer',
    label: 'Transfer Certificate (TC)',
    category: 'Educational',
    govtFee: 'AED 150 UAE MOFA (+ origin school board / embassy if outside UAE)',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    purposes: ['Compulsory under UAE Ministry of Education / KHDA / ADEK rules for school admission', 'Student grade placement & curriculum continuity across borders'],
    requiredDocs: ['Original Transfer Certificate on official school/college letterhead', 'Must clearly show student DOB, grade completed, promotion status & leaving date', 'Passport copy of student & parent'],
    steps: [
      'Issuing school principal stamp + local Education Board / Ministry of Education verification',
      'Home Foreign Ministry (MEA / MFA) authentication',
      'UAE Embassy legalisation in issuing country',
      'UAE MOFA final attestation (note: exemptions apply for certain curricula/countries — our desk checks first!)',
    ],
    specialNote: 'Transfer Certificates missing the student’s date of birth, official school stamp, or grade-promotion statement are held by UAE school admissions.',
    serviceSlug: 'educational-attestation',
  },
  {
    id: 'experience',
    label: 'Experience Certificate',
    category: 'Employment',
    govtFee: 'AED 150 UAE MOFA (+ origin chain if foreign)',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    purposes: ['Senior employment verification & executive onboarding in UAE', 'Healthcare / engineering / teaching professional licensing boards', 'Demonstrating prior tenure & role authenticity'],
    requiredDocs: ['Original experience letter on official employer letterhead with authorized signature, role, exact dates & company stamp', 'Passport copy of employee', 'Supporting passport-size photo if requested by local notary'],
    steps: [
      'Notary Public & Home Department / SDM / Chamber authentication in issuing country',
      'Home Foreign Ministry (MEA / MFA) authentication',
      'UAE Embassy legalisation in issuing country',
      'UAE MOFA final attestation',
    ],
    specialNote: 'Letters lacking exact start/end dates, designation, or authorized signatory details are commonly rejected during notarial verification.',
    serviceSlug: 'personal-attestation',
  },
  {
    id: 'pcc',
    label: 'Police Clearance (PCC)',
    category: 'Residency & Security',
    govtFee: 'AED 150 UAE MOFA (Dubai Police issuance: AED 220 resident / AED 320 abroad)',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    purposes: ['UAE employment visa & regulated sector clearance', 'Immigration, foreign residency & citizenship applications', 'Higher study & professional licensing'],
    requiredDocs: ['Official Police Clearance / Good Conduct Certificate (paper or digital PDF)', 'Valid passport copy & Emirates ID (for UAE-issued PCC)'],
    steps: [
      'Verify issuance format: online-issued PCCs MUST use UAE MOFA digital attestation (no printing & physical stamping)',
      'Each UAE PCC is issued specifically for ONE destination country (English or Arabic)',
      'Foreign PCCs clear Home MFA (e.g., US Dept. of State for FBI PCC / UK FCDO for ACRO) → UAE Embassy → UAE MOFA',
      'Sequence last: PCCs typically remain valid for 90 days only — align with final visa filing',
    ],
    specialNote: 'Paperless MOFA Rule + 90-Day Expiry Cliff: Never request a PCC too early while slower degrees are still pending, and never print a digital PCC for physical MOFA stamping.',
    serviceSlug: 'personal-attestation',
  },
  {
    id: 'poa',
    label: 'Power of Attorney (POA)',
    category: 'Legal & Courts',
    govtFee: 'AED 2,000 UAE MOFA Commercial / AED 150 Personal (+ UAE MOJ AED 100 stamp)',
    platformFee: 'AED 39 Direct · AED 29/page MOJ Legal Translation',
    purposes: ['Authorizing a representative for Dubai property transactions, banking, or litigation', 'Company formation, shareholder voting & signing authority inside UAE'],
    requiredDocs: ['Original signed Power of Attorney (witnessed before home Notary Public)', 'Passport / ID copies of principal and attorney-in-fact', 'Company trade licence & partner list (for corporate POA)'],
    steps: [
      'Sign POA before a Notary Public in home country (or Dubai Courts Notary if inside UAE)',
      'Home-country Ministry of Foreign Affairs → UAE Embassy / Consulate abroad',
      'UAE Ministry of Foreign Affairs (MOFA) attestation inside UAE',
      'UAE MOJ Sworn Arabic Legal Translation (AED 29/page) → UAE Ministry of Justice (MOJ) final stamp (mandatory for Dubai Courts acceptance)',
    ],
    specialNote: 'A foreign Power of Attorney will ONLY be accepted by UAE Courts after completing UAE MOFA attestation, UAE MOJ-certified Arabic legal translation, and the UAE Ministry of Justice stamp.',
    serviceSlug: 'commercial-attestation',
  },
  {
    id: 'commercial',
    label: 'Commercial Documents',
    category: 'Corporate & Trade',
    govtFee: 'AED 2,000 UAE MOFA Corporate · AED 150 MOFA eDAS 2.0 Invoices / COO',
    platformFee: 'AED 39 Direct · AED 19 B2B Volume',
    purposes: ['Opening a UAE branch office or subsidiary company', 'Corporate bank account opening & shareholder KYC', 'International customs clearance (Commercial Invoices & Certificates of Origin)'],
    requiredDocs: ['Original or certified corporate instrument (MoA, AoA, Board Resolution, Shareholders Resolution, Certificate of Incorporation, Good Standing, Incumbency, Corporate Tax Certificate, Minutes, Director Appointment, Agency Agreement, Invoice/COO)', 'Company trade licence & signatory passport'],
    steps: [
      'Local Chamber of Commerce / Notary Public certification in country of incorporation',
      'Home Ministry of Foreign Affairs authentication',
      'UAE Embassy Commercial Attestation in issuing country',
      'UAE MOFA Commercial Attestation (AED 2,000 general corporate · AED 150 eDAS 2.0 digital invoices/COO)',
    ],
    specialNote: 'Commercial MOFA tariffs differ sharply between eDAS 2.0 trade invoices/COOs (AED 150) and corporate instruments like MoAs, Board Resolutions & POAs (AED 2,000). Our desk verifies the exact statutory category first so you never overpay.',
    serviceSlug: 'commercial-attestation',
  },
  {
    id: 'true-copy',
    label: 'Certified True Copy & Notary',
    category: 'Notarization',
    govtFee: 'Official Notary / Solicitor statutory fee (billed at exact receipt)',
    platformFee: 'AED 39 Direct coordination · AED 19 B2B',
    purposes: ['Submitting copies to multiple banks, universities, or embassies without risking fragile originals', 'Passport true-copy certification for overseas company setup, tax residency, or banking', 'Protecting irreplaceable civil or corporate originals'],
    requiredDocs: ['Original document for physical inspection against the copy', 'Valid passport or Emirates ID of the document holder'],
    steps: [
      'Verify with the receiving authority whether a Certified True Copy is accepted (immigration visas usually require attested originals)',
      'Licensed UAE lawyer / solicitor or Notary Public inspects original side-by-side with copy',
      'Official True Copy certification seal, date, and signatory details affixed',
      'Optional UAE MOFA / embassy legalisation if required by an overseas authority',
    ],
    specialNote: 'A Certified True Copy proves a photocopy matches the original — it is distinct from full diplomatic MOFA attestation. Always confirm which one your receiving institution requires.',
    serviceSlug: 'document-clearing',
  },
];

export function DocumentProcessEncyclopedia() {
  const nav = useNavigate();
  const [docId, setDocId] = useState('degree');
  const active = DOCUMENT_PROCESSES.find((d) => d.id === docId) || DOCUMENT_PROCESSES[0];
  const theme = DOC_CATEGORY_THEME[active.category] || DOC_CATEGORY_THEME.Educational;

  return (
    <div className="doc-encyclopedia">
      <div className="row between" style={{ alignItems: 'flex-end', gap: 20, marginBottom: 22 }}>
        <div>
          <span className="eyebrow colorful-eyebrow" style={{ marginBottom: 6 }}>COMPLETE DOCUMENT PLAYBOOK · 12 DOCUMENT TYPES</span>
          <h2 style={{ fontSize: 'clamp(1.85rem, 3vw, 2.7rem)', margin: 0, color: '#0F2544', maxWidth: '24ch' }}>
            Step-by-step UAE process for every document type.
          </h2>
        </div>
        <p className="muted" style={{ maxWidth: '42ch', margin: 0, fontSize: 15 }}>
          Select your certificate to see exact purpose, required paperwork, authentication stages, fixed government fee, and paperless MOFA rules.
        </p>
      </div>

      {/* UAE MOFA Paperless / Digital Alert Callout */}
      <div className="paperless-alert">
        <div className="paperless-icon-tile">
          <Smartphone size={19} color="#FFFFFF" />
        </div>
        <div>
          <b>UAE MOFA Paperless Rule (Birth, Death &amp; Police Clearance Certificates):</b>{' '}
          <span>If your certificate was issued digitally online, do <b>not</b> print it for a physical paper MOFA stamp — it must be attested electronically through UAE MOFA’s digital attestation system (~2 hours, fixed AED 150 official fee).</span>
        </div>
      </div>

      {/* 12 Color-Coded Document Type Selector Chips */}
      <div className="doc-chip-grid" role="tablist" aria-label="Select document type">
        {DOCUMENT_PROCESSES.map((d) => {
          const isSel = d.id === docId;
          const dTheme = DOC_CATEGORY_THEME[d.category] || DOC_CATEGORY_THEME.Educational;
          return (
            <button
              key={d.id}
              type="button"
              role="tab"
              aria-selected={isSel}
              className={`doc-chip-btn ${isSel ? 'active' : ''}`}
              style={isSel ? { background: dTheme.grad, borderColor: 'transparent', color: '#FFFFFF', boxShadow: `0 8px 20px ${dTheme.color}33` } : undefined}
              onClick={() => setDocId(d.id)}
            >
              <span className="doc-chip-dot" style={{ background: isSel ? '#FFFFFF' : dTheme.color }} />
              <FileText size={14} />
              <span>{d.label}</span>
            </button>
          );
        })}
      </div>

      {/* Detailed Color-Coded Process Sheet */}
      <TransitionPanel activeIndex={active.id}>
        <div className="doc-sheet-card" style={{ borderTop: `4px solid ${theme.color}` }}>
          <div className="doc-sheet-head">
            <div>
              <span
                className="equiv-badge"
                style={{ marginBottom: 6, background: theme.soft, color: theme.color, borderColor: theme.border }}
              >
                {active.category}
              </span>
              <h3>{active.label} — Complete UAE Attestation Process</h3>
            </div>
            <button
              type="button"
              className="ts-action-btn"
              style={{ '--ts-fill': theme.color }}
              onClick={() => nav(`/calculator?service=${active.serviceSlug}`)}
            >
              <span>Calculate minimum 1 + 2 fee</span>
            </button>
          </div>

          <div className="country-price-pair" style={{ marginBottom: 20 }}>
            <div className="country-price-box cerulean">
              <span className="tiny" style={{ color: '#0369A1', fontWeight: 700 }}>1. Fixed exact government charges (0% markup)</span>
              <b>{active.govtFee}</b>
            </div>
            <div className="country-price-box teal">
              <span className="tiny" style={{ color: '#0F766E', fontWeight: 700 }}>2. emirattest.com platform charge</span>
              <b>{active.platformFee}</b>
            </div>
          </div>

          <div className="doc-sheet-cols">
            <div>
              <h4>Why it is required in the UAE</h4>
              <ul className="equiv-list">
                {active.purposes.map((p) => (
                  <li key={p}><Check size={15} color={theme.color} /> <span>{p}</span></li>
                ))}
              </ul>

              <h4 style={{ marginTop: 18 }}>Documents to prepare</h4>
              <ul className="equiv-list">
                {active.requiredDocs.map((r) => (
                  <li key={r}><CheckCircle2 size={15} color="#0481C4" /> <span>{r}</span></li>
                ))}
              </ul>
            </div>

            <div>
              <h4>Sequential authentication steps</h4>
              <ol className="country-chain-list colorful-steps" style={{ gridTemplateColumns: '1fr' }}>
                {active.steps.map((st, idx) => (
                  <li key={st} className={`step-tone-${idx + 1}`}>
                    <span>0{idx + 1}</span>
                    <div>{st}</div>
                  </li>
                ))}
              </ol>

              <div className="country-trap-box" style={{ marginTop: 14 }}>
                <Info size={16} color="#D97706" style={{ flexShrink: 0, marginTop: 2 }} />
                <div><b>Key compliance note:</b> {active.specialNote}</div>
              </div>
            </div>
          </div>
        </div>
      </TransitionPanel>
    </div>
  );
}

/* ============================================================================
   4. MOHESR DEGREE RECOGNITION VS MOE HIGH SCHOOL VS MOFA ONLY
   ============================================================================ */
const EQUIV_TRACKS = {
  mohesr: {
    accent: '#1D4ED8',
    soft: '#EFF6FF',
    border: '#BFDBFE',
    badge: 'Higher Education · University Degrees',
    title: 'MOHESR Qualification Recognition (Primary Source Verification)',
    summary: 'For Bachelor’s, Master’s, and PhD degrees used for UAE Golden Visa, healthcare/engineering licensing, teaching, or federal roles. Issued as a digital Qualification Recognition Report via UAE PASS.',
    govtFee: 'MOHESR-approved PSV AED 350 (+VAT) + MOHESR AED 50–100 (Bachelor) / AED 150 (Master) / AED 200 (PhD)',
    platformFee: 'AED 99 Direct scoped assistance (AED 69 B2B) · 0% markup on official portal receipts',
    timeline: '~14–22 working days total (PSV verification + MOHESR review)',
    keyRule: 'MOHESR relies on Primary Source Verification directly with your university and often skips home-country embassy attestation for the recognition report itself — however, many private Dubai employers and free zones still request UAE MOFA attestation on the original degree for HR/visa onboarding.',
    checklist: [
      'Final degree certificate + complete official academic transcripts',
      'Valid passport copy + signed Letter of Authorisation (LOA)',
      'Active UAE PASS account for MOHESR digital portal filing',
      'Exact spelling alignment across passport, degree, and transcripts',
    ],
    ctaLabel: 'Start recognition coordination',
    ctaTo: '/services/qualification-recognition',
  },
  moe: {
    accent: '#D97706',
    soft: '#FFFBEB',
    border: '#FDE68A',
    badge: 'Secondary Education · Grade 12 / High School',
    title: 'MOE High School Equivalency (Muadala)',
    summary: 'Required for Grade 12, A-Levels, IB, CBSE, and foreign secondary certificates used for UAE university admission or local institutional transfers.',
    govtFee: 'Official UAE MOFA AED 150 (+ origin chain) + MOE Equivalency official tariff',
    platformFee: 'AED 39 Direct attestation + AED 99 Equivalency support · 0% govt markup',
    timeline: '10–25 working days (including full 4-stage attestation)',
    keyRule: 'Unlike university degrees under MOHESR, High School certificates STILL require the full traditional attestation chain (School Board / Notary → Foreign Ministry → UAE Embassy → UAE MOFA) prior to MOE Muadala filing.',
    checklist: [
      'Original Grade 12 / High School diploma + final transcripts',
      'Full 4-stage diplomatic attestation completed before MOE submission',
      'Proof of accredited curriculum & continuous study years',
      'MOJ-certified Arabic translation if issued outside Arabic/English',
    ],
    ctaLabel: 'Calculate attestation + equivalency',
    ctaTo: '/calculator?service=educational-attestation',
  },
  mofa: {
    accent: '#0B877D',
    soft: '#ECFEFC',
    border: '#99F6E4',
    badge: 'Standard Employment & Family Sponsorship',
    title: 'UAE MOFA Attestation Only (No Equivalency Needed)',
    summary: 'When your Dubai private-sector employer or GDRFA/ICP family sponsorship file only requires an attested degree, marriage certificate, or birth certificate without academic equivalency.',
    govtFee: 'AED 150 fixed exact UAE MOFA official fee (India full Delhi chain: AED 350 fixed exact)',
    platformFee: 'AED 39 Direct packet (up to 5 docs) · AED 19 B2B corporate volume',
    timeline: '2 hours (QR digital UAE docs) to 1–2 working days once in UAE',
    keyRule: 'Saves AED 450+ and 3 weeks when equivalency is not legally mandated for your job title or visa category. Verify first before ordering PSV unnecessarily.',
    checklist: [
      'Original unlaminated certificate with prior UAE Embassy stamp (or India Delhi unified chain)',
      'Clear passport bio-page copy of certificate holder',
      'Optional MOJ sworn translation (AED 29/page) only if non-English/Arabic',
      'Optional pickup & delivery only if you request it',
    ],
    ctaLabel: 'Calculate 1 + 2 minimum fee',
    ctaTo: '/calculator?service=educational-attestation',
  },
};

export function MohesrEquivalencyNavigator() {
  const [activeKey, setActiveKey] = useState('mohesr');
  const item = EQUIV_TRACKS[activeKey];

  return (
    <div className="equiv-band">
      <div className="equiv-grid">
        <div className="equiv-visual">
          <img
            src="/images/mohesr-graduate-dubai.webp"
            alt="Medical specialist and engineer in a sunlit Dubai business atrium reviewing degree credentials"
            width="1600"
            height="900"
            loading="lazy"
            decoding="async"
          />
          <div className="equiv-visual-caption">
            <span>UAE EDUCATION &amp; LICENSING CLARITY</span>
            <b>Know whether you need UAE MOFA, MOHESR Qualification Recognition, or MOE Muadala — before spending a dirham.</b>
          </div>
        </div>

        <div className="equiv-content">
          <span className="eyebrow colorful-eyebrow" style={{ marginBottom: 6 }}>DEGREE RECOGNITION &amp; EQUIVALENCY</span>
          <h2 style={{ fontSize: 'clamp(1.7rem, 2.7vw, 2.35rem)', margin: '0 0 16px', color: '#0F2544' }}>
            MOFA Attestation vs. MOHESR Recognition vs. MOE Equivalency
          </h2>

          <div style={{ marginBottom: 18 }}>
            <SegmentedControl
              ariaLabel="Compare UAE degree recognition tracks"
              value={activeKey}
              onChange={setActiveKey}
              options={[
                { value: 'mohesr', label: 'MOHESR (University)' },
                { value: 'moe', label: 'MOE (High School)' },
                { value: 'mofa', label: 'MOFA Only (Visa/HR)' },
              ]}
            />
          </div>

          <TransitionPanel activeIndex={activeKey}>
            <div className="equiv-card" style={{ borderTop: `4px solid ${item.accent}` }}>
              <div
                className="equiv-badge"
                style={{ background: item.soft, color: item.accent, borderColor: item.border }}
              >
                {item.badge}
              </div>
              <h3>{item.title}</h3>
              <p className="muted" style={{ fontSize: 14.5, lineHeight: 1.6 }}>{item.summary}</p>

              <div className="equiv-fee-rows">
                <div className="cerulean-box">
                  <span className="tiny" style={{ color: '#0369A1', fontWeight: 700 }}>1. Fixed exact official / PSV charges</span>
                  <b>{item.govtFee}</b>
                </div>
                <div className="emerald-box">
                  <span className="tiny" style={{ color: '#0F766E', fontWeight: 700 }}>2. emirattest.com platform charge</span>
                  <b style={{ color: '#0B877D' }}>{item.platformFee}</b>
                </div>
              </div>

              <div className="equiv-rule" style={{ background: item.soft, borderColor: item.border, color: '#0F2544' }}>
                <Info size={15} color={item.accent} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{item.keyRule}</span>
              </div>

              <ul className="equiv-list">
                {item.checklist.map((pt) => (
                  <li key={pt}><Check size={15} color={item.accent} /> <span>{pt}</span></li>
                ))}
              </ul>

              <div className="row between mt" style={{ gap: 10 }}>
                <span className="tiny muted"><Clock size={13} style={{ verticalAlign: 'middle' }} /> {item.timeline}</span>
                <Link to={item.ctaTo} className="ts-action-btn" style={{ '--ts-fill': item.accent }}>
                  <span>{item.ctaLabel}</span>
                </Link>
              </div>
            </div>
          </TransitionPanel>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   5. 5-POINT REJECTION PREVENTION CHECK + COLORFUL STAMP ANATOMY
   ============================================================================ */
const REJECTION_CHECKS = [
  { id: 'unlam', label: 'My original certificate is NOT plastic-laminated', fix: 'Laminated originals are rejected outright by embassies and UAE MOFA. Request a fresh duplicate or professional unlamination check before submitting.' },
  { id: 'name', label: 'My name spelling matches my passport letter-for-letter', fix: 'Even minor spelling drift (e.g. Mohammed vs Muhammad or missing middle name) causes holds — we prepare a sworn Same-Name Affidavit when needed.' },
  { id: 'embassy', label: 'Foreign-issued docs follow full Origin → UAE Embassy → UAE MOFA sequencing', fix: 'UAE is non-Hague: an Apostille alone is rejected inside the UAE. (For India, Notary → SDM Delhi → MEA → UAE Embassy & UAE MOFA are completed together in Delhi.)' },
  { id: 'transcripts', label: 'For degrees, I have original mark-sheets / transcripts available', fix: 'Embassies and MOHESR verification require full transcripts alongside the final degree parchment.' },
  { id: 'lang', label: 'If not in Arabic or English, I will use an MOJ Sworn Translator', fix: 'Only UAE Ministry of Justice (MOJ) sworn stamps (from AED 29/page) are accepted by UAE courts, ministries, and immigration.' },
];

const STAMP_STAGES = [
  { num: '01', tone: 'amber', title: 'Notary & SDM / State Authority', desc: 'Local Notary Public + Sub-Divisional Magistrate (SDM Delhi) or State/Solicitor certification verifies the origin signature.' },
  { num: '02', tone: 'cerulean', title: 'Home Foreign Ministry', desc: 'MEA India, UK FCDO, US Dept. of State, DFA Manila, MOFA PK, GAC, or DFAT authenticates the local seal.' },
  { num: '03', tone: 'indigo', title: 'UAE Embassy Legalisation', desc: 'UAE Diplomatic Mission authenticates the foreign ministry seal (in New Delhi, UAE Embassy & UAE MOFA are processed together).' },
  { num: '04', tone: 'emerald', title: 'UAE MOFA Final Seal / Digital QR', desc: 'Fixed AED 150 (personal) / AED 2,000 (commercial) stamp — or ~2-hour digital QR attestation for online-issued UAE certificates.' },
];

export function StampAnatomyAndRejectionRadar() {
  const [checked, setChecked] = useState({ unlam: true, name: true, embassy: true, transcripts: true, lang: true });
  const passedCount = Object.values(checked).filter(Boolean).length;
  const allReady = passedCount === REJECTION_CHECKS.length;
  const toggle = (id) => setChecked((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="rejection-grid">
      <div className="rejection-card">
        <div className="row between" style={{ marginBottom: 14, gap: 12 }}>
          <div>
            <span className="eyebrow colorful-eyebrow" style={{ marginBottom: 4 }}>PRE-SUBMISSION REJECTION RADAR</span>
            <h3 style={{ margin: 0, fontSize: 22, color: '#0F2544' }}>Will UAE MOFA or the embassy accept my document?</h3>
          </div>
          <span className={`readiness-pill ${allReady ? 'ok' : 'warn'}`}>
            {allReady ? 'Ready (5 / 5)' : `Action needed (${passedCount} / 5)`}
          </span>
        </div>

        <p className="small muted" style={{ marginBottom: 16 }}>
          Toggle any box below that does not apply to your certificate — catch the 5 biggest reasons UAE attestations get rejected before paying a single dirham.
        </p>

        <div className="col" style={{ gap: 10 }}>
          {REJECTION_CHECKS.map((item) => {
            const ok = !!checked[item.id];
            return (
              <div key={item.id} className={`rej-row ${ok ? 'ok' : 'risk'}`}>
                <label className="rej-label">
                  <input type="checkbox" checked={ok} onChange={() => toggle(item.id)} />
                  <span>{item.label}</span>
                </label>
                <AnimatePresence initial={false}>
                  {!ok && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p className="rej-fix">
                        <AlertTriangle size={14} /> {item.fix}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="assurance-banner">
          <ShieldCheck size={20} color="#0B877D" style={{ flexShrink: 0 }} />
          <div>
            <b>Preparation Accuracy Assurance</b>
            <p className="tiny muted" style={{ margin: '2px 0 0' }}>
              Every file passes a human pre-submission check before dispatch. If a submission is returned due to a clerical error by our desk, we re-prepare and re-coordinate at AED 0 platform fee. (Final approval always rests with the sovereign authority.)
            </p>
          </div>
        </div>

        <div className="row gap-s mt">
          <Link to="/command-center?tab=preflight" className="ts-action-btn">
            <span>Run full automated Pre-Flight Audit</span>
          </Link>
          <Link to="/mobile" className="ts-outline-btn">
            Zero-storage scan
          </Link>
        </div>
      </div>

      <div className="stamp-anatomy-card">
        <div className="stamp-photo-wrap">
          <img
            src="/images/corridor-embassy-stamps.webp"
            alt="Diplomatic embossing seal, cotton degree paper, and navy dossier binder on travertine stone"
            width="1600"
            height="900"
            loading="lazy"
            decoding="async"
          />
          <div className="stamp-photo-overlay">
            <span>VISUAL VERIFICATION SEQUENCE</span>
            <b>What authentic UAE diplomatic legalisation requires</b>
          </div>
        </div>

        <div className="stamp-stages-grid">
          {STAMP_STAGES.map((st) => (
            <div key={st.num} className={`stamp-stage-item tone-${st.tone}`}>
              <span className="stamp-stage-num">{st.num}</span>
              <b>{st.title}</b>
              <p>{st.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   6. VERIFIED 1 + 2 OUTCOME LEDGER WITH REAL COUNTRY FLAGS
   ============================================================================ */
const OUTCOME_CASES = [
  {
    originCode: 'in',
    destCode: 'ae',
    accent: '#0481C4',
    role: 'Senior Civil Engineer · India → Dubai',
    docs: 'BTech Degree + Marriage Certificate (Delhi Unified Chain)',
    govt: 'AED 350/doc (Notary + SDM + MEA + UAE Embassy & MOFA in Delhi)',
    platform: 'AED 39 Direct packet (covered both docs)',
    saved: 'Zero hidden partner fees · 0% govt markup',
    quote: 'Notary, SDM, MEA, UAE Embassy Delhi, and UAE MOFA were all completed smoothly in New Delhi with exact official receipts and one AED 39 platform fee.',
  },
  {
    originCode: 'gb',
    destCode: 'ae',
    accent: '#1D4ED8',
    role: 'Medical Specialist · UK → Abu Dhabi',
    docs: 'MBBS Degree + MOHESR Qualification Recognition',
    govt: 'Exact FCDO + UAE Embassy/MOFA + MOHESR PSV receipts',
    platform: 'AED 39 Attestation + AED 99 Recognition desk',
    saved: 'Zero unnecessary duplicate submissions',
    quote: 'They explained clearly which documents required MOHESR recognition versus UAE MOFA only, saving weeks before my hospital onboarding.',
  },
  {
    originCode: 'ap',
    destCode: 'ae',
    accent: '#0B877D',
    role: 'HR Mobility Lead · 14-Hire Dubai Tech Firm',
    docs: '14 Foreign Degrees + MOJ Sworn Translations',
    govt: 'Exact official receipts itemized per employee',
    platform: 'AED 19/packet B2B + AED 24/page MOJ',
    saved: '1 consolidated UAE VAT invoice',
    quote: 'Employees uploaded their own files via isolated PDPL links while our HR team tracked every embassy milestone without chasing WhatsApp messages.',
  },
];

export function VerifiedOutcomeStrip() {
  return (
    <div className="outcome-strip">
      <div className="row between" style={{ alignItems: 'flex-end', gap: 20, marginBottom: 26 }}>
        <div>
          <span className="eyebrow colorful-eyebrow" style={{ marginBottom: 6 }}>ITEMISED RECEIPT EXAMPLES · ZERO PARTNER PROCESSING FEES</span>
          <h2 style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.45rem)', margin: 0, color: '#0F2544' }}>
            Transparent 1 + 2 pricing in real UAE cases.
          </h2>
        </div>
        <p className="muted" style={{ maxWidth: '42ch', margin: 0, fontSize: 15 }}>
          Clients drop off at our Dubai desk, use official digital routes, or opt into pickup &amp; delivery only when their schedule requires it.
        </p>
      </div>

      <div className="outcome-grid">
        {OUTCOME_CASES.map((oc) => (
          <motion.article
            key={oc.role}
            className="outcome-card"
            style={{ borderTop: `3.5px solid ${oc.accent}` }}
            whileHover={{ y: -5 }}
            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
          >
            <div className="row between" style={{ alignItems: 'center', gap: 10 }}>
              <CorridorFlagPair originCode={oc.originCode} destCode={oc.destCode} size="xs" />
              <span className="outcome-pill" style={{ color: oc.accent }}>Verified 1 + 2</span>
            </div>
            <div className="outcome-top">
              <b>{oc.role}</b>
              <span>{oc.docs}</span>
            </div>
            <p className="outcome-quote">“{oc.quote}”</p>
            <div className="outcome-ledger">
              <div><span>1. Fixed govt</span><b>{oc.govt}</b></div>
              <div><span>2. Platform</span><b style={{ color: '#0B877D' }}>{oc.platform}</b></div>
            </div>
            <div className="outcome-save">
              <CheckCircle2 size={14} color="#0B877D" /> {oc.saved}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   7. DEDICATED /countries PAGE (18 Countries + 12 Document Playbook + MOHESR + Radar)
   ============================================================================ */
export function CountriesPage() {
  const nav = useNavigate();
  const initialCode = typeof window !== 'undefined'
    ? new URLSearchParams(window.location.search).get('code')?.toUpperCase() || null
    : null;

  return (
    <div className="wrap section">
      <div className="row between mb" style={{ alignItems: 'center' }}>
        <button
          type="button"
          className="auth-back-btn"
          onClick={() => (window.history.length > 1 ? nav(-1) : nav('/'))}
        >
          <ArrowLeft size={15} /> Back
        </button>
        <Link to="/calculator" className="small" style={{ fontWeight: 700, color: '#0481C4' }}>
          Open 1 + 2 Minimum Charge Calculator →
        </Link>
      </div>

      <RevealSection>
        <CountryCorridorHub externalCode={initialCode} />
      </RevealSection>

      <RevealSection className="mt2" id="documents" delay={0.04}>
        <div style={{ paddingTop: 52 }}>
          <DocumentProcessEncyclopedia />
        </div>
      </RevealSection>

      <RevealSection className="mt2" id="mohesr" delay={0.06}>
        <div style={{ paddingTop: 52 }}>
          <MohesrEquivalencyNavigator />
        </div>
      </RevealSection>

      <RevealSection className="mt2" delay={0.08}>
        <div style={{ paddingTop: 52 }}>
          <StampAnatomyAndRejectionRadar />
        </div>
      </RevealSection>
    </div>
  );
}
