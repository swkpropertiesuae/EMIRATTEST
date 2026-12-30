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
  CinemaHeroVideoBackdrop, ConsularHeroStage, ConsularWorkflowPipeline, CorridorMarqueeBand,
  FloatingGradientBackdrop, ScenarioShowcaseCarousel, UseCasePlaybookCarousel
} from './LiveHomeStages.jsx';
import { StoreDownloadBadges } from './AppStoreBadges.jsx';

/* ============================================================================
   6 POPULAR SERVICES (CONCISE ICON-FIRST TILES WITH EXACT UAE SEO KEYWORDS)
   ============================================================================ */
const POPULAR_SERVICES = [
  {
    title: 'Degree Certificate Attestation',
    tag: 'Work & Golden Visa',
    price: 'AED 150 + AED 39',
    sub: 'India Delhi chain: AED 350 + 39',
    to: '/services/educational-attestation',
    color: '#0481C4',
    bg: '#F0F9FF',
    icon: GraduationCap,
  },
  {
    title: 'Marriage & Birth Certificate',
    tag: 'Family & Spouse Visa',
    price: 'AED 150 + AED 39',
    sub: 'Digital MOFA QR (~2 hrs)',
    to: '/services/personal-attestation',
    color: '#E11D48',
    bg: '#FFF1F2',
    icon: HeartHandshake,
  },
  {
    title: 'MOJ Legal Translation',
    tag: 'Arabic ⇄ English Sworn',
    price: 'AED 29 / page',
    sub: 'B2B volume: AED 24 / page',
    to: '/services/legal-translation',
    color: '#0B877D',
    bg: '#ECFEFC',
    icon: FileCheck2,
  },
  {
    title: 'Commercial, POA & eDAS 2.0',
    tag: 'Corporate & Trade',
    price: 'AED 2,000 POA · 150 eDAS',
    sub: '+ AED 39 Direct / AED 19 B2B',
    to: '/services/commercial-attestation',
    color: '#1D4ED8',
    bg: '#EFF6FF',
    icon: Building2,
  },
  {
    title: 'MOHESR Degree Equivalency',
    tag: 'Higher Education',
    price: 'AED 99 Support',
    sub: 'PSV & MOHESR at 0% markup',
    to: '/countries#mohesr',
    color: '#4F46E5',
    bg: '#EEF2FF',
    icon: Award,
  },
  {
    title: 'PCC & Hague Apostille',
    tag: 'Paperless & Outbound',
    price: 'AED 150 + AED 39',
    sub: 'Digital PCC & Apostille',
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
   3 SIMPLE TRANSPARENT PLANS (ULTRA-CONCISE)
   ============================================================================ */
const SIMPLE_PLANS = [
  {
    name: 'Direct',
    tag: 'Most Popular',
    price: 'AED 39',
    unit: 'per packet (up to 5 docs)',
    accent: '#0481C4',
    points: [
      'Fixed govt fees (0% markup)',
      'AED 39 flat platform fee',
      'Optional pickup on request',
    ],
    cta: 'Calculate fee',
    to: '/calculator',
  },
  {
    name: 'Emirattest Pass',
    tag: 'Families',
    price: 'AED 99',
    unit: 'per year',
    accent: '#0B877D',
    featured: true,
    points: [
      'AED 0 fee on personal docs',
      'Exact govt receipts (0% markup)',
      '90-day visa & PCC alerts',
    ],
    cta: 'Activate Pass',
    to: '/register',
  },
  {
    name: 'Corporate B2B',
    tag: 'HR & Agencies',
    price: 'AED 19',
    unit: 'per packet · AED 249/mo',
    accent: '#1D4ED8',
    points: [
      'AED 19 fee · AED 24/pg MOJ',
      'Bulk CSV & employee PDPL links',
      'Monthly UAE VAT invoice',
    ],
    cta: 'Open HR Desk',
    to: '/business',
  },
];

/* ============================================================================
   5 SEO / AEO / AIO / GEO FAQS (COLLAPSED BY DEFAULT FOR ZERO VISUAL CLUTTER)
   ============================================================================ */
const SIMPLE_FAQS = [
  ['How much is UAE MOFA attestation in Dubai?', 'Official UAE MOFA fees are fixed at AED 150 for personal/degree certificates and eDAS invoices, and AED 2,000 for corporate POAs. emirattest.com adds only AED 39 platform fee (0% government markup). Pickup & delivery is optional.'],
  ['What is the exact India to UAE attestation process?', 'Notary Public → Sub-Divisional Magistrate (SDM), New Delhi → MEA New Delhi → UAE Embassy New Delhi & UAE MOFA (both completed together in Delhi). Fixed official govt fees total AED 350 + AED 39 platform fee.'],
  ['Does the UAE accept a Hague Apostille?', 'No. Inbound documents to the UAE require origin authentication, UAE Embassy, and UAE MOFA. For outbound documents going to Hague countries, we route the single-stage Apostille directly.'],
  ['What is the UAE MOFA Paperless Digital Rule?', 'Digitally issued UAE Birth, Death, and Police Clearance (PCC) certificates are attested electronically via UAE MOFA (~2 hours, AED 150). Do not print digital PDFs for a physical stamp.'],
  ['Does the free Safe Scan store my certificate?', 'Never. Certificates are verified in volatile RAM (AES-256-GCM) and wiped to 0 bytes immediately.'],
];

export function ExperienceHome() {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const nav = useNavigate();
  const toast = useToast();

  const [selectedCode, setSelectedCode] = useState('IN');
  const [regionFilter, setRegionFilter] = useState('All');
  const [openFaq, setOpenFaq] = useState(-1);
  const [welcomeOpen, setWelcomeOpen] = useState(false);
  const [heroVideoPaused, setHeroVideoPaused] = useState(false);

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
      { ok: 'Callback booked — Dubai desk replies within 4 business hours.' }
    );
    if (r) { setCbName(''); setCbPhone(''); setCbNote(''); }
  };

  return (
    <div className="experience">
      {/* ====================================================================
          SECTION 1: FULL-BLEED UHD DUBAI CINEMA HERO + ANIMATED FOLIO
         ==================================================================== */}
      <section className="horizon-hero cinema-hero-section" aria-label="UAE MOFA and certificate attestation overview">
        <CinemaHeroVideoBackdrop
          paused={heroVideoPaused}
          onTogglePause={() => setHeroVideoPaused((p) => !p)}
        />
        <div className="wrap cinema-hero-inner">
          <div className="horizon-hero-stage">
            <motion.div
              className="horizon-copy-col cinema-copy-col"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="hero-live-status on-cinema">
                <span className="hero-live-dot" aria-hidden="true" />
                <span>{ar ? 'مكتب دبي · 0% زيادة حكومية' : 'Dubai Direct · 0% Govt Markup'}</span>
                <em className="hero-det-pill">DET 8299003</em>
              </div>

              <h1 className="horizon-title on-cinema">
                {ar ? (
                  <>تصديق شهاداتك في الإمارات.<br /><span>ببساطة ووضوح كامل.</span></>
                ) : (
                  <>UAE MOFA Attestation.<br /><span>Simple. Transparent. Direct.</span></>
                )}
              </h1>

              <p className="horizon-lead on-cinema">
                {ar
                  ? '1. الرسوم الحكومية الثابتة (0% زيادة) + 2. رسوم المنصة 39 درهماً فقط.'
                  : '1. Fixed official government fees (0% markup) + 2. AED 39 flat platform fee.'}
              </p>

              <div className="horizon-actions">
                <Link to="/mobile" className="ts-action-btn vibrant">
                  <span>{ar ? 'فحص مجاني بدون تخزين' : 'Free Safe Scan'}</span>
                </Link>
                <Link to="/calculator" className="ts-outline-btn on-cinema-outline">
                  {ar ? 'حاسبة الرسوم' : 'Fee Calculator'}
                </Link>
                <button type="button" className="horizon-track-link on-cinema-link" onClick={() => setWelcomeOpen(true)}>
                  {ar ? 'اختر خدمتك' : 'Guide me →'}
                </button>
              </div>

              <div className="horizon-facts-compact">
                <span className="cinema-metric-pill"><b>MOFA</b> AED 150</span>
                <span className="cinema-metric-pill"><b>Platform</b> AED 39</span>
                <span className="cinema-metric-pill"><b>Safe Scan</b> 0 Bytes</span>
              </div>
            </motion.div>

            <div className="horizon-stage-col">
              <ConsularHeroStage ar={ar} onCinema />
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          CLEAN SINGLE-RIBBON SLOW MARQUEE DIRECTLY ANCHORING CINEMA HERO
         ==================================================================== */}
      <CorridorMarqueeBand onPickCountry={handleMarqueeCountryPick} />

      {/* ====================================================================
          ANIMATED BELOW BLOCK: LIVE 1 + 2 CALCULATOR + 4-STEP CUSTODY PIPELINE
         ==================================================================== */}
      <section className="section wrap below-hero-command-block" style={{ paddingBlock: 'clamp(36px, 4.8vw, 64px)' }}>
        <RevealSection>
          <motion.div
            initial={{ opacity: 0.94, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <HeroMinimumCalculator ar={ar} />
          </motion.div>

          <div className="below-workflow-block" style={{ marginTop: 'clamp(42px, 5vw, 64px)' }}>
            <div className="row between mb" style={{ alignItems: 'flex-end', gap: 16, marginBottom: 22 }}>
              <h2 style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.4rem)', margin: 0, color: '#0F2544' }}>
                4-step attestation flow.
              </h2>
              <Link to="/mobile" style={{ fontWeight: 700, fontSize: 14, color: '#0481C4' }}>
                Try 0-byte scan →
              </Link>
            </div>

            <ConsularWorkflowPipeline />
          </div>
        </RevealSection>
      </section>

      {/* ====================================================================
          SECTION 3: PHOTO SCENARIOS CAROUSEL + COMPACT 6 SERVICE TILES
         ==================================================================== */}
      <section className="workbench-band floating-surface-band" style={{ paddingBlock: 'clamp(48px, 6vw, 76px)' }}>
        <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
          <RevealSection>
            <div className="row between mb" style={{ alignItems: 'flex-end', gap: 16, marginBottom: 20 }}>
              <h2 style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.4rem)', margin: 0, color: '#0F2544' }}>
                UAE attestation services.
              </h2>
              <Link to="/countries#documents" style={{ fontWeight: 700, fontSize: 14, color: '#0481C4' }}>
                12 document guides →
              </Link>
            </div>

            <ScenarioShowcaseCarousel />

            <div className="simple-services-grid compact-tiles" style={{ marginTop: 32 }}>
              {POPULAR_SERVICES.map((svc) => {
                const Ic = svc.icon;
                return (
                  <Link key={svc.title} to={svc.to} className="simple-service-card">
                    <div className="svc-card-inner compact">
                      <div className="row between" style={{ alignItems: 'center', marginBottom: 10 }}>
                        <span className="simple-svc-icon" style={{ background: svc.bg, color: svc.color }}>
                          <Ic size={20} />
                        </span>
                        <span className="simple-svc-tag" style={{ background: svc.bg, color: svc.color }}>{svc.tag}</span>
                      </div>
                      <h3>{svc.title}</h3>
                      <div className="simple-svc-foot">
                        <div>
                          <b style={{ color: svc.color }}>{svc.price}</b>
                          <small>{svc.sub}</small>
                        </div>
                        <span className="svc-arrow-chip" style={{ background: svc.bg, color: svc.color }}>
                          <ArrowUpRight size={16} />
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
          SECTION 4: 18 COUNTRIES REAL-FLAG HUB + VISUAL STEP CHAIN + ROUTES
         ==================================================================== */}
      <section id="country-corridors" className="section wrap" style={{ paddingBlock: 'clamp(48px, 6vw, 76px)' }}>
        <RevealSection>
          <div className="row between mb" style={{ alignItems: 'flex-end', gap: 16, marginBottom: 18 }}>
            <h2 style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.4rem)', margin: 0, color: '#0F2544' }}>
              18 countries · exact chains.
            </h2>
            <Link to="/countries" style={{ fontWeight: 700, fontSize: 14, color: '#0481C4' }}>
              Country &amp; MOHESR Hub →
            </Link>
          </div>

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

          <TransitionPanel activeIndex={activeCountry.code}>
            <div className="simple-country-sheet">
              <div className="row between" style={{ alignItems: 'center', gap: 14, flexWrap: 'wrap', marginBottom: 14 }}>
                <div className="row gap-s" style={{ alignItems: 'center' }}>
                  <CorridorFlagPair
                    originCode={activeCountry.code.toLowerCase()}
                    destCode={activeCountry.code === 'AE' ? 'ap' : 'ae'}
                    size="sm"
                  />
                  <div>
                    <h3 style={{ margin: 0, fontSize: 20, color: '#0F2544' }}>{activeCountry.name}</h3>
                    <span className="tiny muted"><Clock size={12} style={{ verticalAlign: -1 }} /> {activeCountry.timeline}</span>
                  </div>
                </div>
                <div className="row gap-s">
                  <button type="button" className="ts-action-btn" onClick={() => nav(`/calculator?service=${activeCountry.serviceSlug}`)}>
                    <span>1 + 2 Quote</span>
                  </button>
                  <Link to="/mobile" className="ts-outline-btn">Safe Scan</Link>
                </div>
              </div>

              <div className="country-price-pair" style={{ marginBottom: 14 }}>
                <div className="country-price-box cerulean">
                  <span className="tiny" style={{ color: '#0369A1', fontWeight: 700 }}>1. Fixed Govt (0% markup)</span>
                  <b>{activeCountry.fixedGovtUae}</b>
                </div>
                <div className="country-price-box teal">
                  <span className="tiny" style={{ color: '#0F766E', fontWeight: 700 }}>2. Platform Charge</span>
                  <b>{activeCountry.platformFee}</b>
                </div>
              </div>

              <ol className="country-chain-list colorful-steps">
                {activeCountry.steps.map((st, idx) => (
                  <li key={st} className={`step-tone-${idx + 1}`}>
                    <span>0{idx + 1}</span>
                    <div>{st.split(' — ')[0]}</div>
                  </li>
                ))}
              </ol>

              <div className="simple-tip-line">
                <BadgeCheck size={16} color="#0B877D" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{activeCountry.rejectionTrap}</span>
              </div>
            </div>
          </TransitionPanel>

          <div style={{ marginTop: 'clamp(36px, 4.5vw, 56px)' }}>
            <UseCasePlaybookCarousel />
          </div>
        </RevealSection>
      </section>

      {/* ====================================================================
          SECTION 5: FLOATING NAVY PRICING + ANDROID APK & SAFE SCAN BANNER
         ==================================================================== */}
      <section className="navy-plan-band floating-surface-band" style={{ paddingBlock: 'clamp(50px, 6.2vw, 80px)' }}>
        <FloatingGradientBackdrop variant="navy" />
        <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
          <RevealSection>
            <div className="row between mb" style={{ alignItems: 'flex-end', gap: 16, marginBottom: 24 }}>
              <h2 style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.4rem)', margin: 0, color: '#FFFFFF' }}>
                Transparent pricing.
              </h2>
              <span style={{ color: '#5EEAD4', fontSize: 13.5, fontWeight: 700 }}>
                0% Govt Markup · Optional Courier
              </span>
            </div>

            <div className="simple-plans-grid">
              {SIMPLE_PLANS.map((pl) => (
                <div key={pl.name} className={`simple-plan-card ${pl.featured ? 'featured' : ''}`}>
                  <div className="plan-card-inner">
                    <span className="simple-plan-tag" style={{ marginBottom: 6 }}>{pl.tag}</span>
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

            <div className="app-download-banner">
              <div className="row gap-m" style={{ alignItems: 'center' }}>
                <span className="app-banner-icon"><Smartphone size={24} color="#FFFFFF" /></span>
                <div>
                  <div className="row gap-s" style={{ alignItems: 'center', marginBottom: 2 }}>
                    <b style={{ fontSize: 17, color: '#FFFFFF' }}>Android App &amp; Zero-Storage Scan</b>
                    <span className="app-banner-pill"><Lock size={11} /> 0 B Saved</span>
                  </div>
                  <span style={{ fontSize: 13.5, color: '#CBD5E1' }}>
                    Instant steps &amp; 1 + 2 pricing from your phone.
                  </span>
                </div>
              </div>
              <div className="col app-banner-actions" style={{ gap: 8 }}>
                <StoreDownloadBadges variant="dark" compact />
                <div className="row gap-s">
                  <Link to="/mobile" style={{ fontSize: 12.5, fontWeight: 700, color: '#5EEAD4' }}>Web Safe Scan →</Link>
                  <Link to="/whatsapp-demo" style={{ fontSize: 12.5, fontWeight: 700, color: '#BAE6FD' }}>WhatsApp →</Link>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ====================================================================
          SECTION 6: COMPACT SEO/AEO/GEO FAQ + QUICK CALLBACK
         ==================================================================== */}
      <section className="section wrap" style={{ paddingBlock: 'clamp(48px, 6vw, 76px)' }}>
        <RevealSection>
          <div className="workbench-grid" style={{ alignItems: 'start' }}>
            <div>
              <h2 style={{ fontSize: 'clamp(1.65rem, 2.5vw, 2.2rem)', color: '#0F2544', marginBottom: 16 }}>
                FAQ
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
                          padding: '14px 0',
                          border: 0,
                          background: 'transparent',
                          textAlign: 'start',
                          fontSize: 15,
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
                            <p className="muted" style={{ paddingBottom: 14, margin: 0, fontSize: 14, lineHeight: 1.55 }}>
                              {a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
              <div className="row gap-m mt" style={{ paddingTop: 6 }}>
                <Link to="/command-center" style={{ fontSize: 13.5, fontWeight: 700, color: '#0481C4' }}>Verification Tools →</Link>
                <Link to="/trust" style={{ fontSize: 13.5, fontWeight: 700, color: '#0B877D' }}>UAE Compliance →</Link>
              </div>
            </div>

            <div className="desk-callback-card">
              <h2 style={{ fontSize: 21, color: '#0F2544', marginBottom: 4 }}>Dubai Desk Callback</h2>
              <p className="muted" style={{ fontSize: 13.5, marginBottom: 14 }}>
                Reply within 4 business hours · DET 8299003 / 8299.85.
              </p>
              <form onSubmit={submitCallback} className="col" style={{ gap: 10 }}>
                <div className="field" style={{ marginBottom: 0 }}>
                  <label htmlFor="cb-name">Name</label>
                  <input id="cb-name" className="input" value={cbName} onChange={(e) => setCbName(e.target.value)} placeholder="Your name" required />
                </div>
                <div className="field" style={{ marginBottom: 0 }}>
                  <label htmlFor="cb-phone">UAE Phone / WhatsApp</label>
                  <input id="cb-phone" className="input" value={cbPhone} onChange={(e) => setCbPhone(e.target.value)} placeholder="+971 5x xxx xxxx" required />
                </div>
                <CorporateTextArea
                  id="cb-note"
                  label="Country & document"
                  value={cbNote}
                  onChange={setCbNote}
                  placeholder="e.g. Indian degree, UK marriage cert"
                  maxLength={200}
                />
                <button type="submit" className="ts-action-btn navy" disabled={cbBusy} style={{ width: '100%' }}>
                  <span>{cbBusy ? 'Sending…' : 'Request callback'}</span>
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
   SUB-PAGE EDITORIAL INTRODUCTION BANNER (100% MATCHING HOMEPAGE UI)
   ============================================================================ */
const INTROS = {
  '/services': ['UAE Attestation & Legal Services', '1. Fixed govt fees (0% markup) + 2. AED 39 platform charge.'],
  '/calculator': ['Minimum Charge Calculator', '1. Fixed govt fees + 2. AED 39 platform fee · Optional pickup.'],
  '/countries': ['18 Country & Document Guides', 'Exact origin steps, UAE MOFA tariffs & MOHESR equivalency.'],
  '/requirements': ['Document Requirements Registry', 'UAE diplomatic legalisation & outbound Hague Apostille chains.'],
  '/command-center': ['Verification Tools', 'Rejection pre-check, fee audit, digital MOFA & SHA-256 verify.'],
  '/mobile': ['Android App & Zero-Storage Scan', 'RAM-only pre-check (0 bytes stored) · Exact 1 + 2 pricing.'],
  '/download-android': ['emirattest Android App (APK v2.1.0)', 'Signed 1.82 MB Framer UI APK · 18 flags, 1 + 2 calculator & 0 B scan.'],
  '/business': ['Corporate HR & B2B Desk', 'AED 19 B2B fee · Bulk CSV, isolated PDPL & monthly VAT invoice.'],
  '/track': ['Track Your Order', 'Live embassy, UAE MOFA & handover milestones.'],
  '/trust': ['UAE Trust & PDPL Governance', 'DET Activity 8299003 (8299.85), CBUAE split-fee & UAE PDPL.'],
};

export function PageIntroduction({ path }) {
  const match = Object.entries(INTROS).find(([k]) => path === k || (k !== '/' && path.startsWith(`${k}/`)));
  if (!match || path === '/') return null;
  const [, [title, lead]] = match;
  return (
    <section className="page-introduction">
      <div className="wrap">
        <div className="page-intro-top">
          <Link to="/" className="page-intro-back">← Home</Link>
          <span className="hero-live-status compact">
            <span className="hero-live-dot" aria-hidden="true" />
            <span>Dubai Direct · 0% Govt Markup</span>
          </span>
        </div>
        <h2>{title}</h2>
        <p className="page-intro-lead">{lead}</p>
      </div>
    </section>
  );
}
