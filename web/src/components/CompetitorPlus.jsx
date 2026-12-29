import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  AlertTriangle, ArrowLeft, ArrowRight, ArrowUpRight, Award, BadgeCheck,
  Building2, Check, CheckCircle2, Clock, FileCheck2, Globe2, GraduationCap,
  Info, MapPin, MessageCircle, Scale, Search, ShieldCheck, Stamp, Truck
} from 'lucide-react';
import { AnimatedNumber, CustomSelect, SegmentedControl, SpringToggle, TransitionPanel } from './ui21st.jsx';

/* ============================================================================
   SHARED MOTION CHOREOGRAPHY (Respects prefers-reduced-motion via MotionConfig)
   ============================================================================ */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      className="scroll-progress-bar"
      style={{ scaleX }}
    />
  );
}

export function RevealSection({ children, className = '', delay = 0, id }) {
  return (
    <motion.div
      id={id}
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ============================================================================
   1. HERO MINIMUM-CHARGE CALCULATOR
      Strictly highlights:
        1. Fixed exact government charge (0% markup)
        2. emirattest.com platform charge (+5% UAE VAT on platform fee only)
      3. Pickup & delivery is OFF by default — strictly optional if client needs it.
   ============================================================================ */
const HERO_TRACKS = [
  {
    id: 'personal',
    label: 'Degree / Personal',
    serviceSlug: 'educational-attestation',
    govtLabel: 'UAE MOFA official personal / academic fee',
    govtAed: 150,
    platformLabel: 'emirattest.com direct packet (up to 5 docs)',
    platformAed: 39,
    unitNote: 'per document',
    routeNote: 'UAE MOFA personal/degree stamp · exact receipt billed at 0% markup',
  },
  {
    id: 'commercial',
    label: 'Commercial / POA',
    serviceSlug: 'commercial-attestation',
    govtLabel: 'UAE MOFA official commercial / POA fee',
    govtAed: 2000,
    platformLabel: 'emirattest.com direct packet (up to 5 docs)',
    platformAed: 39,
    unitNote: 'per instrument',
    routeNote: 'MOFA corporate POA, MoA & board resolution official tariff · 0% markup',
  },
  {
    id: 'edas',
    label: 'eDAS Invoice / COO',
    serviceSlug: 'commercial-attestation',
    govtLabel: 'UAE MOFA eDAS 2.0 digital invoice / COO',
    govtAed: 150,
    platformLabel: 'emirattest.com direct coordination',
    platformAed: 39,
    unitNote: 'per invoice / COO',
    routeNote: 'Digital UAE MOFA eDAS 2.0 trade attestation · no physical pickup needed',
  },
  {
    id: 'b2b',
    label: 'Corporate B2B',
    serviceSlug: 'educational-attestation',
    govtLabel: 'UAE MOFA official personal / academic fee',
    govtAed: 150,
    platformLabel: 'emirattest.com B2B volume platform charge',
    platformAed: 19,
    unitNote: 'volume tariff',
    routeNote: 'HR, typing centre & agency volume desk · exact official receipts',
  },
  {
    id: 'moj',
    label: 'MOJ Translation',
    serviceSlug: 'legal-translation',
    govtLabel: 'Official government attestation fee',
    govtAed: 0,
    platformLabel: 'MOJ sworn Arabic ⇄ English translation',
    platformAed: 29,
    unitNote: 'per page',
    routeNote: 'Sworn UAE Ministry of Justice certified translation · digital PDF & stamped hardcopy',
  },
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

export function HeroMinimumCalculator({ ar = false }) {
  const nav = useNavigate();
  const [trackId, setTrackId] = useState('personal');
  const [needPickup, setNeedPickup] = useState(false);
  const [emirate, setEmirate] = useState('Dubai');

  const track = HERO_TRACKS.find((t) => t.id === trackId) || HERO_TRACKS[0];
  const vatAed = +(track.platformAed * 0.05).toFixed(2);
  const minTotal = +(track.govtAed + track.platformAed + vatAed).toFixed(2);
  const optionalCourierTwoWay = needPickup ? OPTIONAL_COURIER_BY_EMIRATE[emirate] * 2 : 0;
  const grandTotal = +(minTotal + optionalCourierTwoWay).toFixed(2);

  return (
    <motion.div
      className="hero-min-calc"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Minimum charge transparent calculator"
    >
      <div className="hero-min-calc-head">
        <div>
          <span className="hero-min-kicker">
            {ar ? 'حاسبة الحد الأدنى للرسوم الشفافة' : 'MINIMUM CHARGE CALCULATOR · 0% GOVT MARKUP'}
          </span>
          <h2>
            {ar ? 'الرسوم الحكومية الثابتة + رسوم منصة إيميراتست فقط' : 'Exact fixed government fee + emirattest.com platform fee'}
          </h2>
        </div>
        <span className="hero-min-verified">
          <BadgeCheck size={14} /> {ar ? 'فوترة حكومية فعلية' : 'Verified UAE tariff'}
        </span>
      </div>

      {/* Tactile Track Selector */}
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
              <span className="hero-track-pill-txt">{tr.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1 + 2 Highlighted Ledger + 3 Optional Only */}
      <div className="hero-min-grid">
        <div className="hero-min-lines">
          {/* LINE 1: FIXED EXACT GOVERNMENT CHARGE */}
          <div className="hero-min-row featured">
            <span className="hero-min-num">1</span>
            <div className="hero-min-row-copy">
              <b>Fixed exact government charge</b>
              <span>{track.govtLabel} · 0% markup</span>
            </div>
            <div className="hero-min-row-val">
              <AnimatedNumber value={track.govtAed} prefix="AED " decimals={2} />
            </div>
          </div>

          {/* LINE 2: EMIRATTEST PLATFORM CHARGE */}
          <div className="hero-min-row featured">
            <span className="hero-min-num teal">2</span>
            <div className="hero-min-row-copy">
              <b>emirattest.com platform charge</b>
              <span>{track.platformLabel} (+AED {vatAed.toFixed(2)} UAE 5% VAT on service fee only)</span>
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
                  <span className="tiny muted">Not required for digital MOFA / desk drop-off — added only on client request.</span>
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

        {/* Highlighted Minimum Total Box */}
        <div className="hero-min-summary">
          <div className="hero-min-summary-label">
            {needPickup ? 'Minimum total (1 + 2 + optional 3)' : 'Minimum charge (1 + 2 only)'}
          </div>
          <div className="hero-min-total">
            <AnimatedNumber value={grandTotal} prefix="AED " decimals={2} />
          </div>
          <p className="hero-min-note">
            {track.routeNote}. {needPickup ? `Includes optional ${emirate} two-way collection.` : 'Incl. 5% UAE VAT strictly on platform charge.'}
          </p>
          <div className="hero-min-cta-col">
            <button
              type="button"
              className="ts-action-btn"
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
   2. 12-COUNTRY GLOBAL ATTESTATION CORRIDOR HUB (Competitor Gap Closure #1)
      Covers India, UK, USA, Philippines, Pakistan, Canada, Australia, Egypt,
      South Africa, Germany, France, and Outbound Hague Apostille.
   ============================================================================ */
export const COUNTRY_CORRIDORS = [
  {
    code: 'IN',
    name: 'India → UAE',
    region: 'South Asia',
    photo: '/images/hero-dubai-attestation-desk.webp',
    timeline: '12–28 working days (full home + UAE chain)',
    mofaInUaeDays: '1–2 working days once in UAE',
    fixedGovtUae: 'AED 150 (UAE MOFA Personal) / AED 2,000 (Commercial)',
    platformFee: 'AED 39 Direct (up to 5 docs) · AED 19 B2B',
    steps: [
      'University / State HRD or SDM Authentication (India)',
      'Ministry of External Affairs (MEA) Attestation (New Delhi)',
      'UAE Embassy / Consulate Legalisation in India',
      'UAE Ministry of Foreign Affairs (MOFA) Final Stamp',
    ],
    rejectionTrap: 'Plastic-laminated Indian degrees are rejected outright by HRD, VFS, and MOFA. Never laminate originals; include full semester mark-sheets for degree verification.',
    serviceSlug: 'educational-attestation',
  },
  {
    code: 'GB',
    name: 'United Kingdom → UAE',
    region: 'UK & Europe',
    photo: '/images/global-apostille-network.webp',
    timeline: '8–18 working days',
    mofaInUaeDays: '1–2 working days once in UAE',
    fixedGovtUae: 'AED 150 (UAE MOFA) + FCDO paper fee at exact receipt',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'UK Solicitor / Notary Public Certification (copies / academic docs)',
      'UK FCDO Paper Legalisation / Apostille (Milton Keynes)',
      'UAE Embassy London Unified Legalisation Portal',
      'UAE MOFA Final Attestation (digital or sticker)',
    ],
    rejectionTrap: 'A UK FCDO e-Apostille alone is NOT accepted for UAE residency — UAE requires paper legalisation plus the UAE Embassy London stamp before UAE MOFA.',
    serviceSlug: 'educational-attestation',
  },
  {
    code: 'US',
    name: 'United States → UAE',
    region: 'North America & Oceania',
    photo: '/images/corridor-embassy-stamps.webp',
    timeline: '18–40 working days (federal US Dept. of State queue)',
    mofaInUaeDays: '1–2 working days once in UAE',
    fixedGovtUae: 'AED 150 (UAE MOFA) + $20 US Dept. of State + State fee',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'State Notary Public & County Clerk (where state requires)',
      'Secretary of State Authentication (issuing US state)',
      'US Department of State Authentication (Washington, D.C.)',
      'UAE Embassy Washington, D.C. → UAE MOFA',
    ],
    rejectionTrap: 'US federal authentication is mail-in and frequently takes 3–5 weeks. Always verify FBI background checks follow the federal (not state) authentication track.',
    serviceSlug: 'educational-attestation',
  },
  {
    code: 'PH',
    name: 'Philippines → UAE',
    region: 'South Asia',
    photo: '/images/mohesr-graduate-dubai.webp',
    timeline: '10–22 working days',
    mofaInUaeDays: '1–2 working days once in UAE',
    fixedGovtUae: 'AED 150 (UAE MOFA) + DFA official fee',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'PSA Security Paper (civil) or CHED / CAV Verification (degrees)',
      'Department of Foreign Affairs (DFA) Manila Authentication',
      'UAE Embassy Manila Legalisation',
      'UAE MOFA Final Attestation',
    ],
    rejectionTrap: 'Civil records (birth/marriage) must be printed on recent PSA Security Paper (SECPA), not old NSO forms, and must carry the UAE Embassy Manila stamp after DFA.',
    serviceSlug: 'personal-attestation',
  },
  {
    code: 'PK',
    name: 'Pakistan → UAE',
    region: 'South Asia',
    photo: '/images/hero-dubai-attestation-desk.webp',
    timeline: '10–24 working days',
    mofaInUaeDays: '1–2 working days once in UAE',
    fixedGovtUae: 'AED 150 (UAE MOFA) + HEC / MOFA Pakistan official tariff',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'HEC Online Verification (degrees) or IBCC (school) / NADRA (civil)',
      'MOFA Pakistan Attestation (Islamabad / Karachi / Lahore)',
      'UAE Embassy Islamabad / Consulate Karachi Unified Portal',
      'UAE MOFA Final Attestation',
    ],
    rejectionTrap: 'Unverified computerized Nikah Nama without NADRA Marriage Registration Certificate (MRC) or missing HEC QR verification causes embassy holdbacks.',
    serviceSlug: 'educational-attestation',
  },
  {
    code: 'CA',
    name: 'Canada → UAE',
    region: 'North America & Oceania',
    photo: '/images/global-apostille-network.webp',
    timeline: '14–30 working days',
    mofaInUaeDays: '1–2 working days once in UAE',
    fixedGovtUae: 'AED 150 (UAE MOFA) + Provincial / GAC official charge',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'Canadian Notary Public Certification',
      'Provincial Competent Authority or Global Affairs Canada (GAC)',
      'UAE Embassy Ottawa Legalisation',
      'UAE MOFA Final Attestation',
    ],
    rejectionTrap: 'Canada joined the Hague Convention in 2024, but UAE is non-Hague: Canadian Apostille certificates still require UAE Embassy Ottawa legalisation prior to UAE MOFA.',
    serviceSlug: 'educational-attestation',
  },
  {
    code: 'AU',
    name: 'Australia → UAE',
    region: 'North America & Oceania',
    photo: '/images/mohesr-graduate-dubai.webp',
    timeline: '10–20 working days',
    mofaInUaeDays: '1–2 working days once in UAE',
    fixedGovtUae: 'AED 150 (UAE MOFA) + DFAT official authentication fee',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'Australian Notary Public / University Registrar Verification',
      'DFAT Authentication (request Authentication, not Apostille)',
      'UAE Embassy Canberra Legalisation',
      'UAE MOFA Final Attestation',
    ],
    rejectionTrap: 'Ask DFAT specifically for an Authentication certificate (non-Hague destination), not an Apostille, so the UAE Embassy in Canberra accepts it cleanly.',
    serviceSlug: 'educational-attestation',
  },
  {
    code: 'EG',
    name: 'Egypt → UAE',
    region: 'Middle East & Africa',
    photo: '/images/moj-legal-translator-desk.webp',
    timeline: '8–18 working days',
    mofaInUaeDays: '1–2 working days once in UAE',
    fixedGovtUae: 'AED 150 (UAE MOFA) + Egyptian MFA official tariff',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'Issuing Egyptian Ministry / Supreme Council of Universities',
      'Ministry of Foreign Affairs Egypt Authentication',
      'UAE Embassy Cairo Legalisation',
      'UAE MOFA Final Attestation',
    ],
    rejectionTrap: 'Arabic-only civil or court records for non-Arabic private employers require MOJ sworn translation only after final MOFA stamping if bilingual submission is requested.',
    serviceSlug: 'personal-attestation',
  },
  {
    code: 'ZA',
    name: 'South Africa → UAE',
    region: 'Middle East & Africa',
    photo: '/images/corridor-embassy-stamps.webp',
    timeline: '15–28 working days',
    mofaInUaeDays: '1–2 working days once in UAE',
    fixedGovtUae: 'AED 150 (UAE MOFA) + SAQA / DIRCO official tariff',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'SAQA / High Court Notary (degrees) or DHA Unabridged Certificate (civil)',
      'DIRCO Legalisation (Pretoria — Authentication Certificate)',
      'UAE Embassy Pretoria Legalisation',
      'UAE MOFA Final Attestation',
    ],
    rejectionTrap: 'Abridged South African birth or marriage certificates are rejected for UAE family visas; always obtain the Unabridged DHA certificate first.',
    serviceSlug: 'personal-attestation',
  },
  {
    code: 'DE',
    name: 'Germany → UAE',
    region: 'UK & Europe',
    photo: '/images/global-apostille-network.webp',
    timeline: '12–25 working days',
    mofaInUaeDays: '1–2 working days once in UAE',
    fixedGovtUae: 'AED 150 (UAE MOFA) + BfAA Federal Office official fee',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'Regional Authority / District Court Pre-Authentication (Beglaubigung)',
      'Federal Office for Foreign Affairs (BfAA — Endbeglaubigung)',
      'UAE Embassy Berlin / Consulate Munich Legalisation',
      'UAE MOFA + MOJ Sworn Translation (German → Arabic/English)',
    ],
    rejectionTrap: 'German originals require UAE MOJ-certified legal translation into Arabic or English alongside diplomatic attestation for UAE ministries.',
    serviceSlug: 'legal-translation',
  },
  {
    code: 'FR',
    name: 'France → UAE',
    region: 'UK & Europe',
    photo: '/images/moj-legal-translator-desk.webp',
    timeline: '12–22 working days',
    mofaInUaeDays: '1–2 working days once in UAE',
    fixedGovtUae: 'AED 150 (UAE MOFA) + French MEAE official tariff',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'Mairie / Chambre de Commerce / Notary Certification (France)',
      'Ministère de l’Europe et des Affaires Étrangères (MEAE Legalisation)',
      'UAE Embassy Paris Legalisation',
      'UAE MOFA + MOJ Sworn Translation (French → Arabic/English)',
    ],
    rejectionTrap: 'French extracts issued more than 3 months ago (Acte de naissance / mariage) are frequently declined by embassies — request a fresh copy prior to MEAE.',
    serviceSlug: 'legal-translation',
  },
  {
    code: 'AP',
    name: 'Outbound → Hague Apostille Worldwide',
    region: 'Outbound Apostille',
    photo: '/images/corridor-embassy-stamps.webp',
    timeline: '3–10 working days (jurisdiction-dependent)',
    mofaInUaeDays: 'Single-stage where Apostille accepted',
    fixedGovtUae: 'Exact receiving/issuing authority tariff (0% markup)',
    platformFee: 'AED 39 Direct · AED 19 B2B',
    steps: [
      'Verify destination country is an active 1961 Hague Convention member',
      'Notarisation / Local Competent Authority Authentication',
      'Single-Stage Hague Apostille Issuance (bilateral embassy bypassed)',
      'Optional Sworn Legal Translation if destination language differs',
    ],
    rejectionTrap: 'Confirm whether your destination requires a physical paper Apostille versus e-Apostille before ordering — e-Apostilles are faster where accepted.',
    serviceSlug: 'educational-attestation',
  },
];

const REGIONS = ['All', 'South Asia', 'UK & Europe', 'North America & Oceania', 'Middle East & Africa', 'Outbound Apostille'];

export function CountryCorridorHub({ compact = false }) {
  const nav = useNavigate();
  const [region, setRegion] = useState('All');
  const [query, setQuery] = useState('');
  const [selectedCode, setSelectedCode] = useState('IN');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COUNTRY_CORRIDORS.filter((c) => {
      if (region !== 'All' && c.region !== region) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.region.toLowerCase().includes(q) ||
        c.steps.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [region, query]);

  const active = filtered.find((c) => c.code === selectedCode) || filtered[0] || COUNTRY_CORRIDORS[0];

  return (
    <div className="country-hub">
      <div className="row between" style={{ alignItems: 'flex-end', gap: 20, marginBottom: 24 }}>
        <div>
          <span className="eyebrow" style={{ marginBottom: 6 }}>GLOBAL CORRIDOR REGISTRY · 12 MAJOR JURISDICTIONS</span>
          <h2 style={{ fontSize: 'clamp(1.85rem, 3vw, 2.75rem)', margin: 0, color: '#0F2544', maxWidth: '22ch' }}>
            Exact home-country &amp; UAE MOFA steps by country.
          </h2>
        </div>
        <div className="country-search-wrap">
          <Search size={15} color="#64748B" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search India, UK, USA, Canada, HRD, FCDO..."
            aria-label="Filter attestation countries"
          />
        </div>
      </div>

      {/* Region Filter Pills */}
      <div className="country-region-bar" role="tablist" aria-label="Filter by region">
        {REGIONS.map((rg) => (
          <button
            key={rg}
            type="button"
            role="tab"
            aria-selected={region === rg}
            className={`country-region-btn ${region === rg ? 'active' : ''}`}
            onClick={() => setRegion(rg)}
          >
            {rg}
          </button>
        ))}
      </div>

      <div className="country-hub-grid">
        {/* Left List */}
        <div className="country-list" role="listbox" aria-label="Supported jurisdictions">
          {filtered.map((c) => {
            const isSel = active.code === c.code;
            return (
              <button
                key={c.code}
                type="button"
                role="option"
                aria-selected={isSel}
                className={`country-item ${isSel ? 'active' : ''}`}
                onClick={() => setSelectedCode(c.code)}
              >
                <span className="country-code">{c.code}</span>
                <div style={{ textAlign: 'start', minWidth: 0 }}>
                  <b>{c.name}</b>
                  <span>{c.region} · {c.timeline.split(' ')[0]} days</span>
                </div>
                <ArrowRight size={15} className="country-arrow" />
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className="tiny muted" style={{ padding: 16 }}>
              No corridor matched "{query}". Try India, UK, USA, Philippines, Canada, or Apostille.
            </div>
          )}
        </div>

        {/* Right Detail Panel with Motion Transition & Bespoke Photo */}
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
                <span className="country-badge">{active.region}</span>
                <h3>{active.name}</h3>
                <p><Clock size={13} /> Realistic end-to-end window: <b>{active.timeline}</b> · UAE MOFA leg: {active.mofaInUaeDays}</p>
              </div>
            </div>

            <div className="country-detail-body">
              {/* Highlighted 1 + 2 Minimum Cost Strip (NO promoted courier price) */}
              <div className="country-price-pair">
                <div className="country-price-box">
                  <span className="tiny muted">1. Fixed exact government charge (0% markup)</span>
                  <b>{active.fixedGovtUae}</b>
                </div>
                <div className="country-price-box teal">
                  <span className="tiny muted">2. emirattest.com platform charge</span>
                  <b>{active.platformFee}</b>
                </div>
              </div>

              <h4 style={{ margin: '18px 0 10px', fontSize: 14.5, color: '#0F2544' }}>Mandatory sequential chain</h4>
              <ol className="country-chain-list">
                {active.steps.map((st, idx) => (
                  <li key={st}>
                    <span>0{idx + 1}</span>
                    <div>{st}</div>
                  </li>
                ))}
              </ol>

              <div className="country-trap-box">
                <AlertTriangle size={16} color="#B45309" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <b>Common rejection trap avoided:</b> {active.rejectionTrap}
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
                  <Link to="/countries" style={{ fontSize: 13.5, fontWeight: 700, color: '#0B877D' }}>
                    Open full country directory →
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
   3. MOHESR DEGREE RECOGNITION (DataFlow / QuadraBay) VS MOE SCHOOL VS MOFA
      Competitor Gap Closure #2
   ============================================================================ */
const EQUIV_TRACKS = {
  mohesr: {
    badge: 'Higher Education · University Degrees',
    title: 'MOHESR Qualification Recognition (DataFlow / QuadraBay)',
    summary: 'For Bachelor’s, Master’s, and PhD degrees used for UAE Golden Visa, healthcare/engineering licensing, teaching, or government roles. Issued as a digital Qualification Recognition Report via UAE PASS.',
    govtFee: 'DataFlow / QuadraBay PSV AED 350 (+VAT) + MOHESR AED 50–100 (Bachelor) / AED 150 (Master) / AED 200 (PhD)',
    platformFee: 'AED 99 Direct scoped assistance (AED 69 B2B) · 0% markup on official portal receipts',
    timeline: '~14–22 working days total (PSV verification + MOHESR review)',
    keyRule: 'MOHESR itself relies on Primary Source Verification (DataFlow / QuadraBay) and often skips home-country embassy attestation for the recognition report — however, many private Dubai employers and free zones still request UAE MOFA attestation on the original degree for HR/visa onboarding.',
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
    badge: 'Secondary Education · Grade 12 / High School',
    title: 'MOE High School Equivalency (Muadala)',
    summary: 'Required for Grade 12, A-Levels, IB, CBSE, and foreign secondary certificates used for UAE university admission or local institutional transfers.',
    govtFee: 'Official UAE MOFA AED 150 + MOE Equivalency official tariff',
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
    badge: 'Standard Employment & Family Sponsorship',
    title: 'UAE MOFA Attestation Only (No Equivalency Needed)',
    summary: 'When your Dubai private-sector employer or GDRFA/ICP family sponsorship file only requires an attested degree, marriage certificate, or birth certificate without academic equivalency.',
    govtFee: 'AED 150 fixed exact UAE MOFA official fee per personal/academic document',
    platformFee: 'AED 39 Direct packet (up to 5 docs) · AED 19 B2B corporate volume',
    timeline: '2 hours (QR digital UAE docs) to 1–2 working days once in UAE',
    keyRule: 'Saves AED 450+ and 3 weeks when equivalency is not legally mandated for your job title or visa category. Verify first before paying for DataFlow unnecessarily.',
    checklist: [
      'Original unlaminated certificate with prior UAE Embassy stamp (for foreign docs)',
      'Clear passport bio-page copy of certificate holder',
      'Optional MOJ sworn translation (AED 29/page) only if non-English/Arabic',
      'Optional doorstep pickup & delivery only if you request it',
    ],
    ctaLabel: 'Estimate AED 150 + AED 39 minimum',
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
            <b>Know whether you need UAE MOFA, DataFlow/QuadraBay MOHESR, or MOE Muadala — before spending a dirham.</b>
          </div>
        </div>

        <div className="equiv-content">
          <span className="eyebrow" style={{ marginBottom: 6 }}>DEGREE RECOGNITION &amp; EQUIVALENCY</span>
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
            <div className="equiv-card">
              <div className="equiv-badge">{item.badge}</div>
              <h3>{item.title}</h3>
              <p className="muted" style={{ fontSize: 14.5, lineHeight: 1.6 }}>{item.summary}</p>

              <div className="equiv-fee-rows">
                <div>
                  <span className="tiny muted">1. Fixed exact official / PSV charges</span>
                  <b>{item.govtFee}</b>
                </div>
                <div>
                  <span className="tiny muted">2. emirattest.com platform charge</span>
                  <b style={{ color: '#0B877D' }}>{item.platformFee}</b>
                </div>
              </div>

              <div className="equiv-rule">
                <Info size={15} color="#0B877D" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{item.keyRule}</span>
              </div>

              <ul className="equiv-list">
                {item.checklist.map((pt) => (
                  <li key={pt}><Check size={15} color="#0B877D" /> <span>{pt}</span></li>
                ))}
              </ul>

              <div className="row between mt" style={{ gap: 10 }}>
                <span className="tiny muted"><Clock size={13} style={{ verticalAlign: 'middle' }} /> {item.timeline}</span>
                <Link to={item.ctaTo} className="ts-action-btn">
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
   4. 5-POINT REJECTION PREVENTION CHECK + STAMP ANATOMY & ACCURACY ASSURANCE
      Competitor & Social Media Gap Closure #3
   ============================================================================ */
const REJECTION_CHECKS = [
  { id: 'unlam', label: 'My original certificate is NOT plastic-laminated', fix: 'Laminated originals are rejected at embassies & MOFA. Request a fresh university/civil duplicate or professional unlamination check before submitting.' },
  { id: 'name', label: 'My name spelling matches my passport letter-for-letter', fix: 'Even minor spelling drift (e.g. Mohammed vs Muhammad or missing middle name) causes holds — we prepare a sworn Same-Name Affidavit when needed.' },
  { id: 'embassy', label: 'Foreign-issued docs have (or will get) the UAE Embassy stamp before UAE MOFA', fix: 'UAE is non-Hague: an Apostille alone is rejected inside the UAE. Full origin → UAE Embassy → UAE MOFA sequencing is required.' },
  { id: 'transcripts', label: 'For degrees, I have original mark-sheets / transcripts available', fix: 'Most embassies and MOHESR DataFlow require full transcripts alongside the final degree parchment.' },
  { id: 'lang', label: 'If not in Arabic or English, I will use an MOJ Sworn Translator', fix: 'Only UAE Ministry of Justice (MOJ) sworn stamps (from AED 29/page) are accepted by UAE courts, ministries, and immigration.' },
];

const STAMP_STAGES = [
  { num: '01', title: 'Issuing Authority / Notary', desc: 'University registrar, state HRD/SDM, solicitor, or civil registry confirms signature authenticity.' },
  { num: '02', title: 'Home Foreign Ministry', desc: 'MEA India, UK FCDO, US Dept. of State, DFA Manila, MOFA PK, GAC, or DFAT verifies the local seal.' },
  { num: '03', title: 'UAE Embassy Abroad', desc: 'UAE Diplomatic Mission / Unified Portal authenticates the foreign ministry seal for UAE legality.' },
  { num: '04', title: 'UAE MOFA Final Seal', desc: 'Fixed AED 150 (personal) / AED 2,000 (commercial) stamp or 2-hour digital QR attestation.' },
];

export function StampAnatomyAndRejectionRadar() {
  const [checked, setChecked] = useState({ unlam: true, name: true, embassy: true, transcripts: true, lang: true });
  const passedCount = Object.values(checked).filter(Boolean).length;
  const allReady = passedCount === REJECTION_CHECKS.length;
  const toggle = (id) => setChecked((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="rejection-grid">
      {/* Left: Interactive 5-Point Pre-Submission Checklist */}
      <div className="rejection-card">
        <div className="row between" style={{ marginBottom: 14, gap: 12 }}>
          <div>
            <span className="eyebrow" style={{ marginBottom: 4 }}>PRE-SUBMISSION REJECTION RADAR</span>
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
              Every file passes a human pre-submission audit before dispatch. If a submission is returned due to a clerical error by our desk, we re-prepare and re-coordinate at AED 0 platform fee. *(Final approval always rests with the sovereign authority.)*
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

      {/* Right: Stamp Anatomy Photo + Visual 4-Stage Sequence */}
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
            <div key={st.num} className="stamp-stage-item">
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
   5. VERIFIED OUTCOME LEDGER & TRANSPARENT DUBAI DESK PRESENCE
      Competitor Gap Closure #4 (No inflated testimonials — realistic documented breakdowns)
   ============================================================================ */
const OUTCOME_CASES = [
  {
    role: 'Senior Civil Engineer · UK → Dubai',
    docs: 'BEng Degree + Marriage Certificate',
    govt: 'AED 300 (2 × AED 150 UAE MOFA)',
    platform: 'AED 39 Direct packet',
    saved: 'Saved ~AED 410 vs lump-sum agency quote',
    quote: 'Every receipt matched the official MOFA schedule to the fil, and the pre-submission check caught my middle-name spacing before dispatch.',
  },
  {
    role: 'Medical Specialist · India → Abu Dhabi',
    docs: 'MBBS Degree + DataFlow / MOHESR Recognition',
    govt: 'Exact DataFlow + MOHESR + MOFA receipts',
    platform: 'AED 39 Attestation + AED 99 Recognition desk',
    saved: 'Zero hidden courier or embassy padding',
    quote: 'They told me clearly which documents needed MOHESR DataFlow and which only needed MOFA so I did not pay twice.',
  },
  {
    role: 'HR Mobility Lead · 14-Hire Dubai Tech Firm',
    docs: '14 Foreign Degrees + MOJ Sworn Translations',
    govt: 'Exact official receipts billed per employee',
    platform: 'AED 19/packet B2B + AED 24/page MOJ',
    saved: '1 consolidated UAE VAT invoice',
    quote: 'Employees uploaded their own files via isolated PDPL links while our HR team tracked every embassy milestone in real time.',
  },
];

export function VerifiedOutcomeStrip() {
  return (
    <div className="outcome-strip">
      <div className="row between" style={{ alignItems: 'flex-end', gap: 20, marginBottom: 26 }}>
        <div>
          <span className="eyebrow" style={{ marginBottom: 6 }}>ITEMISED RECEIPT EXAMPLES · NO HIDDEN BUNDLES</span>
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
            whileHover={{ y: -4 }}
            transition={{ duration: 0.18 }}
          >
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
   6. DEDICATED /countries PAGE (Full Country Directory + MOHESR + Stamp Radar)
   ============================================================================ */
export function CountriesPage() {
  const nav = useNavigate();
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
        <Link to="/calculator" className="small" style={{ fontWeight: 700, color: '#0B877D' }}>
          Open 1 + 2 Fee Calculator →
        </Link>
      </div>

      <RevealSection>
        <CountryCorridorHub />
      </RevealSection>

      <RevealSection className="mt2" id="mohesr" delay={0.05}>
        <div style={{ paddingTop: 48 }}>
          <MohesrEquivalencyNavigator />
        </div>
      </RevealSection>

      <RevealSection className="mt2" delay={0.08}>
        <div style={{ paddingTop: 48 }}>
          <StampAnatomyAndRejectionRadar />
        </div>
      </RevealSection>
    </div>
  );
}
