import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight, Award, BadgeCheck, Building2, Check, ChevronDown,
  Clock, FileCheck2, GraduationCap, HeartHandshake, Lock,
  ShieldCheck, Smartphone
} from 'lucide-react';
import { post } from '../api.js';
import { useI18n } from '../i18n.jsx';
import { useAction, useToast } from '../ui.jsx';
import { CorporateTextArea, TransitionPanel } from './ui21st.jsx';
import { WelcomeOnboardingModal } from './Onboarding21st.jsx';
import {
  COUNTRY_CORRIDORS, CorridorFlagPair, CountryFlag, HeroMinimumCalculator, RevealSection
} from './CompetitorPlus.jsx';
import {
  ConsularHeroStage, ConsularWorkflowPipeline, CorridorMarqueeBand,
  ScenarioShowcaseCarousel, UseCasePlaybookCarousel
} from './LiveHomeStages.jsx';
import { StoreDownloadBadges } from './AppStoreBadges.jsx';

/* ============================================================================
   6 POPULAR SERVICES WITH EXACT TRENDING UAE ATTESTATION KEYWORDS
   ============================================================================ */
const POPULAR_SERVICES = [
  {
    title: 'Degree Certificate Attestation',
    tag: 'Employment & Golden Visa',
    price: 'AED 150 MOFA + AED 39',
    sub: 'India full Delhi chain: AED 350 fixed govt + AED 39',
    desc: 'University degrees & diplomas attested for MOHRE work visas, skilled job titles, and UAE licensing.',
    to: '/services/educational-attestation',
    color: '#0481C4',
    bg: '#F0F9FF',
    icon: GraduationCap,
  },
  {
    title: 'Marriage & Birth Certificate',
    tag: 'UAE Family & Spouse Visa',
    price: 'AED 150 MOFA + AED 39',
    sub: 'Paperless digital UAE MOFA supported (~2 hrs)',
    desc: 'Sponsor your spouse, newborn, or dependants with embassy & UAE MOFA legalisation at 0% govt markup.',
    to: '/services/personal-attestation',
    color: '#E11D48',
    bg: '#FFF1F2',
    icon: HeartHandshake,
  },
  {
    title: 'MOJ Certified Legal Translation',
    tag: 'Arabic ⇄ English Sworn',
    price: 'AED 29 / page',
    sub: 'Corporate B2B volume: AED 24 / page',
    desc: 'UAE Ministry of Justice sworn legal translations accepted by Dubai Courts, ICP, GDRFA, and ministries.',
    to: '/services/legal-translation',
    color: '#0B877D',
    bg: '#ECFEFC',
    icon: FileCheck2,
  },
  {
    title: 'Commercial, POA & eDAS 2.0',
    tag: 'Corporate & Trade Docs',
    price: 'AED 2,000 POA · AED 150 eDAS',
    sub: '+ AED 39 Direct / AED 19 B2B platform fee',
    desc: 'Powers of Attorney, MoAs, board resolutions, and MOFA eDAS 2.0 commercial invoices & COOs.',
    to: '/services/commercial-attestation',
    color: '#1D4ED8',
    bg: '#EFF6FF',
    icon: Building2,
  },
  {
    title: 'MOHESR Degree Equivalency',
    tag: 'Higher Education Recognition',
    price: 'AED 99 Scoped Support',
    sub: 'Official PSV & MOHESR portal receipts at 0% markup',
    desc: 'Clear routing between UAE MOFA attestation, MOHESR Primary Source Verification, and MOE high school Muadala.',
    to: '/countries#mohesr',
    color: '#4F46E5',
    bg: '#EEF2FF',
    icon: Award,
  },
  {
    title: 'Police Clearance (PCC) & Apostille',
    tag: 'Paperless & Worldwide',
    price: 'AED 150 MOFA + AED 39',
    sub: 'Hague Apostille routing for outbound countries',
    desc: 'Online UAE PCC digital attestation (do not print digital PCCs) and single-stage outbound Hague Apostilles.',
    to: '/countries#documents',
    color: '#D97706',
    bg: '#FFFBEB',
    icon: ShieldCheck,
  },
];

const HOME_REGIONS = [
  'All',
  'South Asia',
  'UK & Europe',
  'North America & Oceania',
  'Asia-Pacific',
  'Middle East & Africa',
  'UAE & Outbound',
];

/* ============================================================================
   3 SIMPLE TRANSPARENT PLANS (ZERO FLUFF)
   ============================================================================ */
const SIMPLE_PLANS = [
  {
    name: 'Direct Pay-As-You-Go',
    tag: 'Most Popular',
    price: 'AED 39',
    unit: 'per packet (up to 5 docs)',
    accent: '#0481C4',
    points: [
      '1. Exact official government fees (0% markup)',
      '2. AED 39 flat platform fee (+5% VAT on fee only)',
      'Optional pickup & delivery only if you request it',
    ],
    cta: 'Calculate exact fee',
    to: '/calculator',
  },
  {
    name: 'Emirattest Pass',
    tag: 'Families & Relocators',
    price: 'AED 99',
    unit: 'per year',
    accent: '#0B877D',
    featured: true,
    points: [
      'AED 0 platform fee on standard personal docs all year',
      'Exact official receipts still billed at 0% markup',
      '90-day PCC, visa & Emirates ID expiry reminders',
    ],
    cta: 'Activate Pass',
    to: '/register',
  },
  {
    name: 'Corporate HR & Agencies',
    tag: 'B2B Volume Desk',
    price: 'AED 19',
    unit: 'per packet · AED 249/mo workspace',
    accent: '#1D4ED8',
    points: [
      'AED 19 platform fee & AED 24/pg MOJ translation',
      'Bulk CSV upload & isolated employee PDPL links',
      '1 monthly UAE VAT invoice + SHA-256 verification',
    ],
    cta: 'Open HR Workspace',
    to: '/business',
  },
];

/* ============================================================================
   5 SHORT PLAIN-ENGLISH FAQS (TRENDING SEARCH QUESTIONS)
   ============================================================================ */
const SIMPLE_FAQS = [
  ['How much is UAE MOFA attestation in Dubai?', 'Official UAE MOFA fees are fixed at AED 150 for personal/degree certificates and eDAS invoices, and AED 2,000 for corporate POAs. emirattest.com adds only AED 39 platform fee (0% government markup). Pickup & delivery is optional.'],
  ['What is the exact India to UAE attestation process?', 'Indian documents follow: Notary Public → Sub-Divisional Magistrate (SDM), New Delhi → MEA New Delhi → UAE Embassy New Delhi & UAE MOFA (both completed together in Delhi). Fixed official govt fees total AED 350 + AED 39 platform fee.'],
  ['Does the UAE accept a Hague Apostille?', 'No. The UAE is not a Hague Apostille member, so inbound documents require origin authentication, UAE Embassy, and UAE MOFA. For outbound documents going to Hague countries, we route the faster single-stage Apostille directly.'],
  ['What is the UAE MOFA Paperless Digital Rule?', 'Digitally issued UAE Birth, Death, and Police Clearance (PCC) certificates must be attested electronically via UAE MOFA (~2 hours, AED 150). Do not print digital certificates for a physical paper stamp.'],
  ['Does the free mobile Safe Scan store my certificate?', 'Never. Your certificate is encrypted in volatile RAM (AES-256-GCM), checked for exact steps and costs, and wiped to 0 bytes immediately. Use it free for learning or click Proceed whenever ready.'],
];

export function ExperienceHome() {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const nav = useNavigate();
  const toast = useToast();

  const [selectedCode, setSelectedCode] = useState('IN');
  const [regionFilter, setRegionFilter] = useState('All');
  const [openFaq, setOpenFaq] = useState(0);
  const [welcomeOpen, setWelcomeOpen] = useState(false);

  const [cbName, setCbName] = useState('');
  const [cbPhone, setCbPhone] = useState('');
  const [cbNote, setCbNote] = useState('');
  const [runCb, cbBusy] = useAction();

  const filteredCountries = regionFilter === 'All'
    ? COUNTRY_CORRIDORS
    : COUNTRY_CORRIDORS.filter((c) => c.region === regionFilter);

  const activeCountry = COUNTRY_CORRIDORS.find((c) => c.code === selectedCode) || COUNTRY_CORRIDORS[0];

  const handleMarqueeCountryPick = (code) => {
    setRegionFilter('All');
    setSelectedCode(code);
  };

  const submitCallback = async (e) => {
    e.preventDefault();
    if (!cbName.trim() || !cbPhone.trim()) return toast('Enter your name and UAE phone or WhatsApp number.', 'bad');
    const r = await runCb(
      () => post('/api/public/callback', { name: cbName.trim(), phone: cbPhone.trim(), topic: cbNote.trim() || 'UAE MOFA attestation enquiry' }),
      { ok: 'Callback booked — our Dubai desk replies within 4 business hours.' }
    );
    if (r) { setCbName(''); setCbPhone(''); setCbNote(''); }
  };

  return (
    <div className="experience">
      {/* ====================================================================
          SECTION 1: BESPOKE ANIMATED CONSULAR HERO + LIVE 1 + 2 CALCULATOR
         ==================================================================== */}
      <section className="horizon-hero" aria-label="UAE MOFA and certificate attestation overview">
        <div className="wrap">
          <div className="horizon-hero-stage">
            {/* Left Architectural Copy & Proof Column */}
            <div className="horizon-copy-col">
              <div className="hero-live-status">
                <span className="hero-live-dot" aria-hidden="true" />
                <span>{ar ? 'مكتب دبي المباشر · رسوم حكومية 0% زيادة' : 'Dubai Direct Desk · Official Govt Fees + AED 39'}</span>
              </div>

              <h1 className="horizon-title">
                {ar ? (
                  <>تصديق شهاداتك في الإمارات.<br /><span>ببساطة ووضوح كامل.</span></>
                ) : (
                  <>UAE MOFA Attestation.<br /><span>Simple. Transparent. Direct.</span></>
                )}
              </h1>

              <p className="horizon-lead">
                {ar
                  ? 'ادفع بندين فقط: 1. الرسوم الحكومية الثابتة (0% زيادة) + 2. رسوم منصة إيميراتست 39 درهماً. الاستلام والتوصيل اختياري فقط عند طلبك.'
                  : 'Attest degrees, marriage, birth, PCC, commercial POAs & MOJ legal translations across 18 corridors. Pay strictly 1. Fixed exact government fees (0% markup) + 2. AED 39 platform fee.'}
              </p>

              <div className="horizon-actions">
                <Link to="/mobile" className="ts-action-btn">
                  <span>{ar ? 'فحص مجاني بدون تخزين' : 'Free Zero-Storage Scan'}</span>
                </Link>
                <Link to="/calculator" className="ts-outline-btn">
                  {ar ? 'احسب الرسوم' : 'Full Fee Calculator'}
                </Link>
                <button type="button" className="horizon-track-link" onClick={() => setWelcomeOpen(true)}>
                  {ar ? 'اختر خدمتك في ثوانٍ' : 'Find my service →'}
                </button>
              </div>

              {/* Crisp 1 + 2 Proof Chips */}
              <div className="horizon-facts-compact">
                <span className="fact-chip cerulean"><b>1. Fixed Govt</b> MOFA AED 150 · POA AED 2,000 (0% markup)</span>
                <span className="fact-chip emerald"><b>2. Platform</b> AED 39 Direct (up to 5 docs) · AED 19 B2B</span>
                <span className="fact-chip indigo"><b>MOJ Sworn</b> AED 29/page · Pickup optional</span>
              </div>
            </div>

            {/* Right Authored Focal Moment: Animated Consular Certificate Folio */}
            <div className="horizon-stage-col">
              <ConsularHeroStage ar={ar} />
            </div>
          </div>

          {/* SINGLE UNIFIED HERO CALCULATOR (Real Flags + 1 + 2 Highlighted, 3 Optional OFF) */}
          <HeroMinimumCalculator ar={ar} />
        </div>
      </section>

      {/* ====================================================================
          LIVE DUAL-TRACK MARQUEE DIRECTLY BELOW HERO (18 FLAGS + SERVICES)
         ==================================================================== */}
      <CorridorMarqueeBand onPickCountry={handleMarqueeCountryPick} />

      {/* ====================================================================
          SECTION 2: ANIMATED 4-STAGE CONSULAR WORKFLOW & NICHE ILLUSTRATION
         ==================================================================== */}
      <section className="section wrap" style={{ paddingBlock: 'clamp(52px, 6.5vw, 84px)' }}>
        <RevealSection>
          <div className="row between mb" style={{ alignItems: 'flex-end', gap: 18, marginBottom: 28 }}>
            <div>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.55rem)', margin: 0, color: '#0F2544' }}>
                Attested in 4 clear steps.
              </h2>
            </div>
            <p className="muted" style={{ maxWidth: '42ch', margin: 0, fontSize: 15 }}>
              Interactive custody pipeline from origin verification to UAE MOFA stamps and SHA-256 verification.
            </p>
          </div>

          <ConsularWorkflowPipeline />
        </RevealSection>
      </section>

      {/* ====================================================================
          SECTION 3: REAL-LIFE SCENARIOS CAROUSEL + POPULAR ATTESTATION CARDS
         ==================================================================== */}
      <section className="workbench-band" style={{ paddingBlock: 'clamp(54px, 6.8vw, 86px)' }}>
        <div className="wrap">
          <RevealSection>
            <div className="row between mb" style={{ alignItems: 'flex-end', gap: 18, marginBottom: 24 }}>
              <div>
                <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.55rem)', margin: 0, color: '#0F2544' }}>
                  Explore real UAE attestation scenarios.
                </h2>
              </div>
              <Link to="/countries#documents" style={{ fontWeight: 700, fontSize: 14.5, color: '#0481C4' }}>
                View all 12 document guides →
              </Link>
            </div>

            {/* Interactive Filterable Real-Life Scenario Photo Carousel */}
            <ScenarioShowcaseCarousel />

            {/* 6 Lively Popular Services Cards */}
            <div className="row between mb" style={{ alignItems: 'flex-end', gap: 18, marginTop: 46, marginBottom: 22 }}>
              <div>
                <h3 style={{ fontSize: 'clamp(1.35rem, 2.2vw, 1.85rem)', margin: 0, color: '#0F2544' }}>
                  Popular UAE attestation &amp; translation services
                </h3>
              </div>
              <Link to="/services" style={{ fontWeight: 700, fontSize: 14, color: '#0B877D' }}>
                See all services →
              </Link>
            </div>

            <div className="simple-services-grid">
              {POPULAR_SERVICES.map((svc) => {
                const Ic = svc.icon;
                return (
                  <Link key={svc.title} to={svc.to} className="simple-service-card">
                    <div className="svc-card-inner">
                      <div className="row between" style={{ alignItems: 'center', marginBottom: 12 }}>
                        <span className="simple-svc-icon" style={{ background: svc.bg, color: svc.color }}>
                          <Ic size={20} />
                        </span>
                        <span className="simple-svc-tag" style={{ background: svc.bg, color: svc.color }}>{svc.tag}</span>
                      </div>
                      <h3>{svc.title}</h3>
                      <p>{svc.desc}</p>
                      <div className="simple-svc-foot">
                        <div>
                          <b style={{ color: svc.color }}>{svc.price}</b>
                          <small>{svc.sub}</small>
                        </div>
                        <span className="svc-arrow-chip" style={{ background: svc.bg, color: svc.color }}>
                          <ArrowUpRight size={17} />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ====================================================================
          SECTION 4: 18 COUNTRIES WITH REAL FLAGS + REGION FILTER & PLAYBOOK
         ==================================================================== */}
      <section id="country-corridors" className="section wrap" style={{ paddingBlock: 'clamp(54px, 7vw, 84px)' }}>
        <RevealSection>
          <div className="row between mb" style={{ alignItems: 'flex-end', gap: 18, marginBottom: 20 }}>
            <div>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.55rem)', margin: 0, color: '#0F2544' }}>
                Tap your country to see the exact steps.
              </h2>
            </div>
            <Link to="/countries" style={{ fontWeight: 700, fontSize: 14.5, color: '#0481C4' }}>
              Open full Country &amp; MOHESR Hub →
            </Link>
          </div>

          {/* Region Filter Pills */}
          <div className="region-filter-row" role="tablist" aria-label="Filter countries by region">
            {HOME_REGIONS.map((reg) => {
              const count = reg === 'All' ? COUNTRY_CORRIDORS.length : COUNTRY_CORRIDORS.filter((c) => c.region === reg).length;
              const isAct = regionFilter === reg;
              return (
                <button
                  key={reg}
                  type="button"
                  role="tab"
                  aria-selected={isAct}
                  className={`region-filter-pill ${isAct ? 'active' : ''}`}
                  onClick={() => {
                    setRegionFilter(reg);
                    const nextList = reg === 'All' ? COUNTRY_CORRIDORS : COUNTRY_CORRIDORS.filter((c) => c.region === reg);
                    if (nextList.length && !nextList.some((c) => c.code === selectedCode)) {
                      setSelectedCode(nextList[0].code);
                    }
                  }}
                >
                  <span>{reg}</span>
                  <em>{count}</em>
                </button>
              );
            })}
          </div>

          <div className="flag-picker-grid" role="tablist" aria-label="Select country corridor">
            {filteredCountries.map((c) => {
              const isAct = c.code === selectedCode;
              const shortName = c.name.replace(' → UAE', '').replace('UAE MOFA & Hague Apostille', 'UAE MOFA');
              return (
                <button
                  key={c.code}
                  type="button"
                  role="tab"
                  aria-selected={isAct}
                  className={`flag-picker-tile ${isAct ? 'active' : ''}`}
                  onClick={() => setSelectedCode(c.code)}
                >
                  <CountryFlag code={c.code} name={shortName} size="md" />
                  <span>{shortName}</span>
                </button>
              );
            })}
          </div>

          {/* Single Clean Active Country Process Card */}
          <TransitionPanel activeIndex={activeCountry.code}>
            <div className="simple-country-sheet">
              <div className="row between" style={{ alignItems: 'center', gap: 14, flexWrap: 'wrap', marginBottom: 16 }}>
                <div className="row gap-s" style={{ alignItems: 'center' }}>
                  <CorridorFlagPair
                    originCode={activeCountry.code.toLowerCase()}
                    destCode={activeCountry.code === 'AE' ? 'ap' : 'ae'}
                    size="sm"
                  />
                  <div>
                    <h3 style={{ margin: 0, fontSize: 21, color: '#0F2544' }}>{activeCountry.name}</h3>
                    <span className="tiny muted"><Clock size={12} style={{ verticalAlign: -1 }} /> {activeCountry.timeline}</span>
                  </div>
                </div>
                <div className="row gap-s">
                  <button type="button" className="ts-action-btn" onClick={() => nav(`/calculator?service=${activeCountry.serviceSlug}`)}>
                    <span>Get exact 1 + 2 quote</span>
                  </button>
                  <Link to="/mobile" className="ts-outline-btn">Free Scan</Link>
                </div>
              </div>

              <div className="country-price-pair" style={{ marginBottom: 16 }}>
                <div className="country-price-box cerulean">
                  <span className="tiny" style={{ color: '#0369A1', fontWeight: 700 }}>1. Fixed exact government charges (0% markup)</span>
                  <b>{activeCountry.fixedGovtUae}</b>
                </div>
                <div className="country-price-box teal">
                  <span className="tiny" style={{ color: '#0F766E', fontWeight: 700 }}>2. emirattest.com platform charge</span>
                  <b>{activeCountry.platformFee}</b>
                </div>
              </div>

              <ol className="country-chain-list colorful-steps">
                {activeCountry.steps.map((st, idx) => (
                  <li key={st} className={`step-tone-${idx + 1}`}>
                    <span>0{idx + 1}</span>
                    <div>{st}</div>
                  </li>
                ))}
              </ol>

              <div className="simple-tip-line">
                <BadgeCheck size={16} color="#0B877D" style={{ flexShrink: 0, marginTop: 2 }} />
                <span><b>Important rule:</b> {activeCountry.rejectionTrap}</span>
              </div>
            </div>
          </TransitionPanel>

          {/* Ready-to-Run UAE Attestation Route Cards Carousel */}
          <div style={{ marginTop: 'clamp(44px, 5.5vw, 68px)' }}>
            <UseCasePlaybookCarousel />
          </div>
        </RevealSection>
      </section>

      {/* ====================================================================
          SECTION 5: SIMPLE PRICING (3 LIVELY CARDS) + ANDROID APP BANNER
         ==================================================================== */}
      <section className="navy-plan-band" style={{ paddingBlock: 'clamp(56px, 7vw, 88px)' }}>
        <div className="wrap">
          <RevealSection>
            <div className="row between mb" style={{ alignItems: 'flex-end', gap: 18, marginBottom: 30 }}>
              <div>
                <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.55rem)', margin: 0, color: '#FFFFFF' }}>
                  Simple pricing for everyone.
                </h2>
              </div>
              <p style={{ color: '#CBD5E1', maxWidth: '42ch', margin: 0, fontSize: 15 }}>
                Official government receipts billed at exact cost (0% markup). Optional pickup only if you ask.
              </p>
            </div>

            <div className="simple-plans-grid">
              {SIMPLE_PLANS.map((pl) => (
                <div key={pl.name} className={`simple-plan-card ${pl.featured ? 'featured' : ''}`}>
                  <div className="plan-card-inner">
                    <div className="row between" style={{ marginBottom: 10 }}>
                      <span className="simple-plan-tag">{pl.tag}</span>
                    </div>
                    <h3>{pl.name}</h3>
                    <div className="simple-plan-price">
                      <b>{pl.price}</b>
                      <span>{pl.unit}</span>
                    </div>
                    <ul className="simple-plan-list">
                      {pl.points.map((pt) => (
                        <li key={pt}><Check size={15} color="#2DD4BF" /> <span>{pt}</span></li>
                      ))}
                    </ul>
                    <Link to={pl.to} className={`ts-action-btn ${pl.featured ? 'vibrant' : 'on-dark'}`} style={{ width: '100%' }}>
                      <span>{pl.cta}</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Day-1 Android App + Zero-Storage Safe Scan Banner */}
            <div className="app-download-banner">
              <div className="row gap-m" style={{ alignItems: 'center' }}>
                <span className="app-banner-icon"><Smartphone size={26} color="#FFFFFF" /></span>
                <div>
                  <div className="row gap-s" style={{ alignItems: 'center', marginBottom: 4 }}>
                    <b style={{ fontSize: 18, color: '#FFFFFF' }}>Android App &amp; Free Zero-Storage Document Scan</b>
                    <span className="app-banner-pill"><Lock size={11} /> 0 Bytes Saved</span>
                  </div>
                  <p style={{ margin: 0, fontSize: 14, color: '#CBD5E1', maxWidth: '58ch' }}>
                    Scan any certificate from your phone in volatile RAM to see exact steps &amp; 1 + 2 pricing instantly — use free for learning or proceed in one tap.
                  </p>
                </div>
              </div>
              <div className="col app-banner-actions" style={{ gap: 10 }}>
                <StoreDownloadBadges variant="dark" compact />
                <div className="row gap-s">
                  <Link to="/mobile" style={{ fontSize: 12.5, fontWeight: 700, color: '#5EEAD4' }}>
                    Open Web Safe Scan →
                  </Link>
                  <Link to="/whatsapp-demo" style={{ fontSize: 12.5, fontWeight: 700, color: '#BAE6FD' }}>
                    WhatsApp Assistant →
                  </Link>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ====================================================================
          SECTION 6: 5 SHORT FAQS + QUICK DUBAI DESK CALLBACK
         ==================================================================== */}
      <section className="section wrap" style={{ paddingBlock: 'clamp(56px, 7vw, 88px)' }}>
        <RevealSection>
          <div className="workbench-grid" style={{ alignItems: 'start' }}>
            <div>
              <h2 style={{ fontSize: 'clamp(1.7rem, 2.7vw, 2.35rem)', color: '#0F2544', marginBottom: 20 }}>
                Common questions, short answers.
              </h2>
              <div style={{ borderTop: '1px solid #E2E8F0' }}>
                {SIMPLE_FAQS.map(([q, a], idx) => {
                  const open = openFaq === idx;
                  return (
                    <div key={q} style={{ borderBottom: '1px solid #E2E8F0' }}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(open ? -1 : idx)}
                        aria-expanded={open}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 14,
                          padding: '16px 0',
                          border: 0,
                          background: 'transparent',
                          textAlign: 'start',
                          fontSize: 15.5,
                          fontWeight: 600,
                          color: '#0F2544',
                          cursor: 'pointer',
                        }}
                      >
                        <span>{q}</span>
                        <ChevronDown size={18} color="#0481C4" style={{ flexShrink: 0, transition: 'transform .2s', transform: open ? 'rotate(180deg)' : 'none' }} />
                      </button>
                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            style={{ overflow: 'hidden' }}
                          >
                            <p className="muted" style={{ paddingBottom: 16, margin: 0, fontSize: 14.5, lineHeight: 1.6 }}>
                              {a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
              <div className="row gap-m mt" style={{ paddingTop: 8 }}>
                <Link to="/command-center" style={{ fontSize: 13.5, fontWeight: 700, color: '#0481C4' }}>Verification &amp; Rejection Tools →</Link>
                <Link to="/trust" style={{ fontSize: 13.5, fontWeight: 700, color: '#0B877D' }}>UAE Compliance &amp; PDPL →</Link>
              </div>
            </div>

            <div className="desk-callback-card">
              <h2 style={{ fontSize: 23, color: '#0F2544', marginBottom: 6 }}>Need help with your document?</h2>
              <p className="muted" style={{ fontSize: 14, lineHeight: 1.55, marginBottom: 18 }}>
                Tell us your country and certificate — Dubai desk replies within 4 business hours. Independent private facilitator (DET Activity 8299003 / 8299.85 framework). We never ask for passwords or UAE Pass OTPs.
              </p>
              <form onSubmit={submitCallback} className="col" style={{ gap: 12 }}>
                <div className="field" style={{ marginBottom: 0 }}>
                  <label htmlFor="cb-name">Full name</label>
                  <input id="cb-name" className="input" value={cbName} onChange={(e) => setCbName(e.target.value)} placeholder="Your name" required />
                </div>
                <div className="field" style={{ marginBottom: 0 }}>
                  <label htmlFor="cb-phone">UAE Phone or WhatsApp</label>
                  <input id="cb-phone" className="input" value={cbPhone} onChange={(e) => setCbPhone(e.target.value)} placeholder="+971 5x xxx xxxx" required />
                </div>
                <CorporateTextArea
                  id="cb-note"
                  label="Country & document"
                  value={cbNote}
                  onChange={setCbNote}
                  placeholder="Example: Indian degree for Dubai job visa, or UK marriage certificate"
                  maxLength={200}
                />
                <button type="submit" className="ts-action-btn navy" disabled={cbBusy} style={{ width: '100%' }}>
                  <span>{cbBusy ? 'Sending…' : 'Request free callback'}</span>
                </button>
              </form>
            </div>
          </div>
        </RevealSection>
      </section>

      <WelcomeOnboardingModal open={welcomeOpen} onClose={() => setWelcomeOpen(false)} />
    </div>
  );
}

/* ============================================================================
   SUB-PAGE EDITORIAL INTRODUCTION BANNER (SOVEREIGN ROYAL NAVY)
   ============================================================================ */
const INTROS = {
  '/services': ['UAE Attestation & Legal Services', '1. Fixed exact government fees (0% markup) + 2. AED 39 platform charge. MOJ translation AED 29/page.'],
  '/calculator': ['Minimum Charge Calculator', '1. Fixed exact government charges + 2. emirattest.com platform fee. Optional pickup only on request.'],
  '/countries': ['Country & Document Guides (18 Countries)', 'Exact home-country authorities, UAE MOFA steps, 12 document playbooks, MOHESR equivalency & rejection radar.'],
  '/requirements': ['Document Requirements Registry', 'Verified UAE diplomatic legalisation and worldwide Hague Apostille chains.'],
  '/command-center': ['Verification Tools', 'Rejection pre-check, third-party quote audit, digital MOFA routing & SHA-256 custody seal check.'],
  '/mobile': ['Android App & Zero-Storage Safe Scan', 'Scan certificates in volatile RAM (0 bytes saved) for exact steps and 1 + 2 pricing.'],
  '/download-android': ['Download emirattest Android App (APK v2.0.0)', 'Direct signed Android APK (1.82 MB) with 18 real country flags, 1 + 2 fee checker & free zero-storage scan.'],
  '/business': ['Corporate HR & B2B Desk', 'AED 19 B2B platform fee, bulk CSV onboarding, isolated employee links & monthly UAE VAT billing.'],
  '/track': ['Track Your Order', 'Check live embassy, MOFA & handover status using your reference number.'],
  '/trust': ['UAE Trust & PDPL Governance', 'Dubai DET Activity 8299003 (8299.85), CBUAE split-payment compliance & UAE PDPL 45/2021.'],
};

export function PageIntroduction({ path }) {
  const match = Object.entries(INTROS).find(([k]) => path === k || (k !== '/' && path.startsWith(`${k}/`)));
  if (!match || path === '/') return null;
  const [, [title, lead]] = match;
  return (
    <section className="page-introduction">
      <div className="wrap">
        <Link to="/">← Back to home</Link>
        <h2 style={{ fontSize: 'clamp(1.85rem, 3vw, 2.65rem)', margin: '0 0 8px' }}>{title}</h2>
        <p style={{ color: '#CBD5E1', maxWidth: 680, margin: 0, fontSize: 15.5 }}>{lead}</p>
      </div>
    </section>
  );
}
