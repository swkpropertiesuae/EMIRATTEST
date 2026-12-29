import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, Award, BadgeCheck, Building2, Check, ChevronDown,
  Clock, FileCheck2, Globe2, GraduationCap, HeartHandshake, Lock,
  ScanLine, ShieldCheck, Smartphone, Stamp
} from 'lucide-react';
import { post } from '../api.js';
import { useI18n } from '../i18n.jsx';
import { useAction, useToast } from '../ui.jsx';
import { CorporateTextArea, TransitionPanel } from './ui21st.jsx';
import { WelcomeOnboardingModal } from './Onboarding21st.jsx';
import {
  COUNTRY_CORRIDORS, CorridorFlagPair, CountryFlag, HeroMinimumCalculator, RevealSection
} from './CompetitorPlus.jsx';
import { StoreDownloadBadges } from './AppStoreBadges.jsx';

/* ============================================================================
   EXACT 4-STEP VISUAL WORKFLOW (UNDERSTANDABLE IN 5 SECONDS)
   ============================================================================ */
const WORKFLOW_STEPS = [
  {
    num: '01',
    tone: 'cerulean',
    title: 'Choose Country & Document',
    desc: 'Pick your country and certificate to see exact fixed government fees (0% markup) + AED 39 platform fee upfront.',
    icon: Globe2,
  },
  {
    num: '02',
    tone: 'amber',
    title: 'Free Safe Scan & Pre-Check',
    desc: 'Scan in zero-storage RAM (0 bytes saved) to catch lamination, spelling drift, or paperless MOFA rules before paying.',
    icon: ScanLine,
  },
  {
    num: '03',
    tone: 'indigo',
    title: 'Embassy & UAE MOFA Filing',
    desc: 'We clear home-country authorities, UAE Embassy, and UAE MOFA (e.g. India: Notary → SDM → MEA → Embassy & MOFA in Delhi).',
    icon: Stamp,
  },
  {
    num: '04',
    tone: 'emerald',
    title: 'Verified & Ready to Use',
    desc: 'Receive your attested certificate via digital MOFA QR, Dubai desk pickup, or optional delivery — plus SHA-256 proof.',
    icon: FileCheck2,
  },
];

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

/* ============================================================================
   4 CLEAN VISUAL PHOTO HIGHLIGHTS
   ============================================================================ */
const VISUAL_STRIPS = [
  { photo: '/images/hero-dubai-attestation-desk.webp', title: 'UAE MOFA Attestation', sub: 'AED 150 fixed govt + AED 39', to: '/calculator?service=educational-attestation' },
  { photo: '/images/mohesr-graduate-dubai.webp', title: 'Degree & MOHESR Recognition', sub: 'Work visa & Golden Visa ready', to: '/countries#mohesr' },
  { photo: '/images/moj-legal-translator-desk.webp', title: 'MOJ Legal Translation', sub: 'Sworn Arabic ⇄ English · AED 29/pg', to: '/services/legal-translation' },
  { photo: '/images/global-apostille-network.webp', title: 'Corporate POA & Apostille', sub: 'AED 19 B2B volume · Worldwide', to: '/business' },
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
  const [openFaq, setOpenFaq] = useState(0);
  const [welcomeOpen, setWelcomeOpen] = useState(false);

  const [cbName, setCbName] = useState('');
  const [cbPhone, setCbPhone] = useState('');
  const [cbNote, setCbNote] = useState('');
  const [runCb, cbBusy] = useAction();

  const activeCountry = COUNTRY_CORRIDORS.find((c) => c.code === selectedCode) || COUNTRY_CORRIDORS[0];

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
          SECTION 1: CLEAN SUNLIT HERO + INSTANT 1 + 2 CALCULATOR + PHOTO STRIP
         ==================================================================== */}
      <section className="horizon-hero" aria-label="UAE MOFA and certificate attestation overview">
        <div className="wrap">
          <div className="horizon-top">
            <div>
              <span className="eyebrow colorful-eyebrow" style={{ marginBottom: 10 }}>
                {ar ? 'تصديق الخارجية الإماراتية والسفارات · دبي والإمارات' : 'UAE MOFA & CERTIFICATE ATTESTATION · DUBAI TO WORLDWIDE'}
              </span>
              <motion.h1
                className="horizon-title"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {ar ? (
                  <>تصديق شهاداتك في الإمارات.<br /><span>ببساطة ووضوح كامل.</span></>
                ) : (
                  <>UAE MOFA Attestation.<br /><span>Simple. Transparent. Direct.</span></>
                )}
              </motion.h1>
            </div>

            <motion.div
              className="horizon-narrative"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="horizon-lead">
                {ar
                  ? 'ادفع بندين فقط: 1. الرسوم الحكومية الثابتة (0% زيادة) + 2. رسوم منصة إيميراتست 39 درهماً. الاستلام والتوصيل اختياري فقط عند طلبك.'
                  : 'Clear degrees, marriage, birth, PCC, commercial POAs & MOJ legal translations in 4 simple steps. Pay only 1. Fixed exact government fees (0% markup) + 2. AED 39 platform fee.'}
              </p>
              <div className="horizon-actions">
                <Link to="/mobile" className="ts-action-btn">
                  <span>{ar ? 'فحص مجاني بدون تخزين' : 'Free Zero-Storage Scan'}</span>
                </Link>
                <Link to="/calculator" className="ts-outline-btn">
                  {ar ? 'احسب الرسوم' : 'Full Fee Calculator'}
                </Link>
              </div>
            </motion.div>
          </div>

          {/* 3 Crisp Highlights ONLY */}
          <div className="horizon-facts">
            <div className="horizon-facts-items">
              <span className="fact-chip cerulean"><b>1. Fixed Govt Fees</b> UAE MOFA AED 150 · Commercial AED 2,000 (0% markup)</span>
              <span className="fact-chip emerald"><b>2. Platform Charge</b> AED 39 Direct (up to 5 docs) · AED 19 B2B</span>
              <span className="fact-chip indigo"><b>MOJ Translation</b> AED 29/page sworn</span>
            </div>
            <button type="button" className="horizon-track-link" onClick={() => setWelcomeOpen(true)}>
              {ar ? 'اختر خدمتك في ثوانٍ' : 'Find my service →'}
            </button>
          </div>

          {/* SINGLE UNIFIED HERO CALCULATOR (Real Flags + 1 + 2 Highlighted, 3 Optional OFF) */}
          <HeroMinimumCalculator ar={ar} />

          {/* Clean 4-Card Editorial Photo Strip */}
          <div className="simple-visual-strip">
            {VISUAL_STRIPS.map((v) => (
              <Link key={v.title} to={v.to} className="simple-visual-card">
                <img src={v.photo} alt={v.title} width="800" height="450" loading="eager" decoding="async" />
                <div className="simple-visual-scrim" />
                <div className="simple-visual-caption">
                  <b>{v.title}</b>
                  <span>{v.sub}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 2: EXACT 4-STEP WORKFLOW (1 -> 2 -> 3 -> 4)
         ==================================================================== */}
      <section className="section wrap" style={{ paddingBlock: 'clamp(54px, 7vw, 84px)' }}>
        <RevealSection>
          <div className="row between mb" style={{ alignItems: 'flex-end', gap: 18, marginBottom: 28 }}>
            <div>
              <span className="eyebrow colorful-eyebrow" style={{ marginBottom: 6 }}>HOW IT WORKS · EXACT WORKFLOW</span>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.55rem)', margin: 0, color: '#0F2544' }}>
                Attested in 4 clear steps.
              </h2>
            </div>
            <p className="muted" style={{ maxWidth: '40ch', margin: 0, fontSize: 15 }}>
              No confusing jargon. Know the exact steps and official receipts before you start.
            </p>
          </div>

          <div className="simple-steps-grid">
            {WORKFLOW_STEPS.map((st) => {
              const IconComp = st.icon;
              return (
                <div key={st.num} className={`simple-step-card tone-${st.tone}`}>
                  <div className="row between" style={{ marginBottom: 14 }}>
                    <span className="simple-step-icon"><IconComp size={19} /></span>
                    <span className="simple-step-num">{st.num}</span>
                  </div>
                  <h3>{st.title}</h3>
                  <p>{st.desc}</p>
                </div>
              );
            })}
          </div>
        </RevealSection>
      </section>

      {/* ====================================================================
          SECTION 3: POPULAR ATTESTATION SERVICES (TRENDING UAE KEYWORDS)
         ==================================================================== */}
      <section className="workbench-band" style={{ paddingBlock: 'clamp(54px, 7vw, 84px)' }}>
        <div className="wrap">
          <RevealSection>
            <div className="row between mb" style={{ alignItems: 'flex-end', gap: 18, marginBottom: 28 }}>
              <div>
                <span className="eyebrow colorful-eyebrow" style={{ marginBottom: 6 }}>POPULAR UAE ATTESTATION SERVICES</span>
                <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.55rem)', margin: 0, color: '#0F2544' }}>
                  What document do you need attested?
                </h2>
              </div>
              <Link to="/countries#documents" style={{ fontWeight: 700, fontSize: 14.5, color: '#0481C4' }}>
                View all 12 document guides →
              </Link>
            </div>

            <div className="simple-services-grid">
              {POPULAR_SERVICES.map((svc) => {
                const Ic = svc.icon;
                return (
                  <Link
                    key={svc.title}
                    to={svc.to}
                    className="simple-service-card"
                    style={{ borderTop: `3.5px solid ${svc.color}` }}
                  >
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
                      <ArrowUpRight size={18} color={svc.color} />
                    </div>
                  </Link>
                );
              })}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ====================================================================
          SECTION 4: 18 COUNTRIES WITH REAL FLAGS (CLEAN VISUAL GRID + 1-CLICK CARD)
         ==================================================================== */}
      <section id="country-corridors" className="section wrap" style={{ paddingBlock: 'clamp(54px, 7vw, 84px)' }}>
        <RevealSection>
          <div className="row between mb" style={{ alignItems: 'flex-end', gap: 18, marginBottom: 24 }}>
            <div>
              <span className="eyebrow colorful-eyebrow" style={{ marginBottom: 6 }}>18 COUNTRIES · REAL FLAGS &amp; EXACT CHAINS</span>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.55rem)', margin: 0, color: '#0F2544' }}>
                Tap your country to see the exact steps.
              </h2>
            </div>
            <Link to="/countries" style={{ fontWeight: 700, fontSize: 14.5, color: '#0481C4' }}>
              Open full Country &amp; MOHESR Hub →
            </Link>
          </div>

          <div className="flag-picker-grid" role="tablist" aria-label="Select country corridor">
            {COUNTRY_CORRIDORS.map((c) => {
              const isAct = c.code === selectedCode;
              const shortName = c.name.replace(' → UAE', '').replace('Outbound → Hague Apostille Worldwide', 'Hague Apostille');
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
                    originCode={activeCountry.code === 'AP' ? 'ae' : activeCountry.code.toLowerCase()}
                    destCode={activeCountry.code === 'AP' ? 'ap' : 'ae'}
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
        </RevealSection>
      </section>

      {/* ====================================================================
          SECTION 5: SIMPLE PRICING (3 CLEAN CARDS) + ANDROID APP / SAFE SCAN BANNER
         ==================================================================== */}
      <section className="navy-plan-band" style={{ paddingBlock: 'clamp(56px, 7vw, 88px)' }}>
        <div className="wrap">
          <RevealSection>
            <div className="row between mb" style={{ alignItems: 'flex-end', gap: 18, marginBottom: 30 }}>
              <div>
                <span className="eyebrow" style={{ color: '#5EEAD4', marginBottom: 6 }}>TRANSPARENT PRICING · ZERO HIDDEN FEES</span>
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
              <div className="col" style={{ gap: 10, alignItems: 'flex-end' }}>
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
              <span className="eyebrow colorful-eyebrow" style={{ marginBottom: 6 }}>QUICK ANSWERS</span>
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
                            transition={{ duration: 0.18 }}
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
              <span className="eyebrow colorful-eyebrow" style={{ marginBottom: 6 }}>DUBAI DESK · 4-HOUR REPLY</span>
              <h2 style={{ fontSize: 23, color: '#0F2544', marginBottom: 6 }}>Need help with your document?</h2>
              <p className="muted" style={{ fontSize: 14, lineHeight: 1.55, marginBottom: 18 }}>
                Tell us your country and certificate. Independent private facilitator (DET 8299.85 framework). We never ask for passwords or UAE Pass OTPs.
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
  '/countries': ['Country & Document Guides (18+ Countries)', 'Exact home-country authorities, UAE MOFA steps, 12 document playbooks, MOHESR equivalency & rejection radar.'],
  '/requirements': ['Document Requirements Registry', 'Verified UAE diplomatic legalisation and worldwide Hague Apostille chains.'],
  '/command-center': ['Verification Tools', 'Rejection pre-check, third-party quote audit, digital MOFA routing & SHA-256 custody seal check.'],
  '/mobile': ['Android App & Zero-Storage Safe Scan', 'Scan certificates in volatile RAM (0 bytes saved) for exact steps and 1 + 2 pricing.'],
  '/download-android': ['Download emirattest Android App (APK v2.0.0)', 'Direct signed Android APK (1.59 MB) with 18 real country flags, 1 + 2 fee checker & free zero-storage scan.'],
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
