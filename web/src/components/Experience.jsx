import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight, Check, ChevronDown, Clock, FileCheck2, Globe2, Lock, Scale, ShieldCheck
} from 'lucide-react';
import { post } from '../api.js';
import { useI18n } from '../i18n.jsx';
import { useApi, useAction, useToast } from '../ui.jsx';
import {
  AnimatedNumber, CorporateSpinner, CorporateTextArea, CustomSelect, FramerSlider,
  SegmentedControl, SpringToggle, TransitionPanel
} from './ui21st.jsx';
import { InteractiveChainBuilder, WelcomeOnboardingModal } from './Onboarding21st.jsx';
import {
  CorridorFlagPair, CountryCorridorHub, CountryFlag, DocumentProcessEncyclopedia,
  HeroFlagQuickStrip, HeroMinimumCalculator, MohesrEquivalencyNavigator,
  ORIGIN_NAME_TO_CODE, RevealSection, StampAnatomyAndRejectionRadar, VerifiedOutcomeStrip
} from './CompetitorPlus.jsx';

const CORRIDOR_OPTIONS = [
  { value: 'India', label: 'India to UAE (Full Delhi Unified Chain)', apostille: false, note: 'Notary → Sub-Divisional Magistrate (SDM Delhi) → MEA New Delhi → UAE Embassy New Delhi & UAE MOFA (both completed together in Delhi)' },
  { value: 'Pakistan', label: 'Pakistan to UAE', apostille: false, note: 'HEC Online / IBCC → MOFA Pakistan → UAE Embassy & UAE MOFA Unified Portal' },
  { value: 'Philippines', label: 'Philippines to UAE', apostille: false, note: 'PSA / CHED → DFA Manila → UAE Embassy Manila → UAE MOFA' },
  { value: 'United Kingdom', label: 'United Kingdom to UAE', apostille: false, note: 'UK Solicitor → FCDO Paper Legalisation → UAE Embassy London & UAE MOFA Unified' },
  { value: 'United States', label: 'United States to UAE', apostille: false, note: 'Notary → Secretary of State → US Dept. of State → UAE Embassy DC & UAE MOFA' },
  { value: 'Canada', label: 'Canada to UAE', apostille: false, note: 'Notary → Provincial / Global Affairs Canada → UAE Embassy Ottawa → UAE MOFA' },
  { value: 'Australia', label: 'Australia to UAE', apostille: false, note: 'Notary / University Verification → DFAT Authentication → UAE Embassy Canberra → UAE MOFA' },
  { value: 'Germany', label: 'Germany to UAE', apostille: false, note: 'University Registrar Certified Copy (<6 mo) → State / BfAA → UAE Embassy Berlin → UAE MOFA' },
  { value: 'Egypt', label: 'Egypt to UAE', apostille: false, note: 'Issuing Ministry → MOFA Egypt → UAE Embassy Cairo → UAE MOFA' },
  { value: 'Global Hague Apostille', label: 'Outbound → Hague Apostille Country Worldwide', apostille: true, note: 'Single-stage Hague Apostille — bilateral embassy stamp bypassed' },
];

const DOC_CLASSES = [
  { value: 'educational-attestation', label: 'Academic degree' },
  { value: 'personal-attestation', label: 'Civil record' },
  { value: 'commercial-attestation', label: 'Corporate POA' },
  { value: 'legal-translation', label: 'MOJ translation' },
];

const EMIRATES_LIST = ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Umm Al Quwain', 'Ras Al Khaimah', 'Fujairah'];

const HERO_SCENES = [
  {
    id: 'dubai-desk',
    photo: '/images/hero-dubai-attestation-desk.webp',
    alt: 'Emirati document legalisation specialist reviewing an embossed university degree with an international architect in a sunlit Dubai office',
    tag: 'Dubai Desk · Direct',
    label: 'Direct MOFA & Embassy Desk',
    caption: '1. Fixed exact government fees (0% markup) + 2. AED 39 emirattest.com platform charge per packet.',
    pos: 'center 24%',
  },
  {
    id: 'mohesr-grad',
    photo: '/images/mohesr-graduate-dubai.webp',
    alt: 'Medical specialist and civil engineer walking through a sunlit Dubai atrium reviewing degree recognition credentials',
    tag: 'MOHESR & Degrees',
    label: 'University Degrees & Equivalency',
    caption: 'Clear routing across UAE MOFA attestation, MOHESR Primary Source Verification (PSV), and UAE qualification recognition.',
    pos: 'center 20%',
  },
  {
    id: 'moj-trans',
    photo: '/images/moj-legal-translator-desk.webp',
    alt: 'Sworn UAE Ministry of Justice legal translator comparing side-by-side Arabic and English contracts in a bright Dubai office',
    tag: 'UAE MOJ Sworn',
    label: 'MOJ Certified Translation',
    caption: 'Court and ministry-valid sworn Arabic ⇄ English translation from AED 29 per page direct (AED 24 B2B).',
    pos: 'center 22%',
  },
  {
    id: 'global-corp',
    photo: '/images/global-apostille-network.webp',
    alt: 'Corporate mobility director and legal partner reviewing multi-country jurisdiction dossiers in a Dubai coastal boardroom',
    tag: 'UAE ↔ Worldwide',
    label: 'Corporate POAs & Hague Apostille',
    caption: 'AED 19 corporate B2B volume platform fee for HR mobility, commercial POAs, eDAS 2.0, and outbound Apostilles.',
    pos: 'center 22%',
  },
];

const SCENARIOS = [
  {
    id: 'hr',
    accent: '#1D4ED8',
    photo: '/images/hero-dubai-attestation-desk.webp',
    pos: 'center 24%',
    alt: 'Emirati specialist and international architect reviewing attested university degrees at a sunlit travertine desk in Dubai',
    label: 'Corporate HR & global hires',
    location: 'Dubai & UAE Mainland',
    title: 'Clearing foreign degrees before day one',
    body: 'HR teams verify international degrees, transcripts, and police clearances in bulk at AED 19 platform charge per packet plus exact official government receipts — catching rejections before dispatch.',
    rate: '1. Exact govt receipts (0% markup) + 2. AED 19 B2B platform fee',
    actionLabel: 'Explore team workspace',
    to: '/business',
  },
  {
    id: 'family',
    accent: '#E11D48',
    photo: '/images/scenario-family-relocation.webp',
    pos: 'center 22%',
    alt: 'Relocating couple meeting a UAE residency advisor across a travertine table in Dubai',
    label: 'Family & 10-Year Golden Visa',
    location: 'Dubai & Abu Dhabi',
    title: 'Sponsoring dependants and long-term residency',
    body: 'Couples attest marriage and birth certificates at AED 150 fixed UAE MOFA charge + AED 39 emirattest.com platform charge, alongside AED 199 scoped Golden Visa documentation coordination.',
    rate: '1. AED 150 fixed UAE MOFA + 2. AED 39 direct platform fee',
    actionLabel: 'View Golden Visa guide',
    to: '/services/golden-visa',
  },
  {
    id: 'translation',
    accent: '#0B877D',
    photo: '/images/moj-legal-translator-desk.webp',
    pos: 'center 22%',
    alt: 'Sworn UAE Ministry of Justice legal translator comparing side-by-side Arabic and English legal contracts',
    label: 'MOJ sworn legal translation',
    location: 'All UAE Ministries & Courts',
    title: 'Court-stamped Arabic ⇄ English legal translation',
    body: 'Every non-Arabic or non-English certificate is translated and stamped by an MOJ-registered sworn legal translator with pre-stamp name transliteration approval — delivered digitally or as stamped originals.',
    rate: 'AED 29/page direct · AED 24/page corporate volume',
    actionLabel: 'Check translation pricing',
    to: '/services/legal-translation',
  },
  {
    id: 'legal',
    accent: '#4F46E5',
    photo: '/images/global-apostille-network.webp',
    pos: 'center 22%',
    alt: 'Corporate general counsel and mobility director reviewing stamped Powers of Attorney and trade dossiers in a Dubai boardroom',
    label: 'Cross-border corporate & Apostille',
    location: 'UAE ↔ Worldwide',
    title: 'Powers of attorney, MoAs, eDAS 2.0 & outbound Apostille',
    body: 'Legal counsel clear corporate POAs (AED 2,000 fixed UAE MOFA commercial tariff), Dubai Chamber eDAS 2.0 invoices (AED 150 fixed MOFA), and outbound Hague Apostille filings with zero agency padding.',
    rate: '1. Fixed official MOFA receipt + 2. AED 39 Direct / AED 19 B2B',
    actionLabel: 'Review corporate filings',
    to: '/services/commercial-attestation',
  },
];

const PLANS = [
  {
    id: 'direct',
    name: 'Direct Pay-As-You-Go',
    audience: 'Individuals',
    price: 'AED 39',
    unit: 'platform fee per packet',
    summary: 'Transparent two-line pricing: 1. Fixed exact government charges billed at 0% markup + 2. AED 39 emirattest.com platform charge (covers up to 5 documents).',
    points: [
      '1. Fixed exact official UAE MOFA AED 150 personal / AED 2,000 commercial (0% markup)',
      '2. AED 39 flat emirattest.com platform charge (+5% UAE VAT on service fee only)',
      'UAE MOJ-certified Arabic ⇄ English sworn translation from AED 29 per page',
      'Complimentary zero-storage private document check & SHA-256 verification seal',
      'Optional pickup & delivery provided only if you request doorstep collection',
    ],
    cta: 'Calculate 1 + 2 minimum total',
    to: '/calculator',
  },
  {
    id: 'pass',
    name: 'Emirattest Pass',
    audience: 'Personal & Family',
    price: 'AED 99',
    unit: 'per year',
    summary: 'For relocating professionals and families managing degrees, civil records, Emirates IDs, and multi-year residency renewals.',
    points: [
      'AED 0 platform fee on standard personal and family attestations all year',
      '1. Fixed exact government fees still billed at 0% markup with official receipts',
      'Automated 90-day Police Clearance, passport, and residency expiry alerts',
      'UAE PDPL encrypted multi-member family document vault',
      'Priority support across web, mobile app, and bilingual WhatsApp desk',
    ],
    cta: 'Activate Emirattest Pass',
    to: '/register',
  },
  {
    id: 'corporate',
    name: 'Corporate HR & Global Mobility',
    audience: 'Organisations & Partners',
    price: 'AED 249',
    unit: 'per month',
    summary: 'Auditable operations for HR departments, recruitment agencies, law firms, and typing centres handling recurring UAE and worldwide filings.',
    points: [
      '1. Fixed exact official government receipts (0% markup) itemized per employee',
      '2. AED 19 B2B volume platform fee per packet & AED 24/page MOJ translation',
      'Bulk CSV onboarding, spending approval limits, and isolated employee PDPL links',
      'Consolidated monthly UAE VAT invoices with cost-centre allocation',
      'REST API & SHA-256 chain-of-custody verification webhooks',
    ],
    cta: 'Open corporate workspace',
    to: '/business',
  },
];

const VERIFICATION_TOOLS = [
  { title: 'Pre-submission rejection check', desc: 'Catch passport spelling drift, lamination, missing transcripts, and 90-day PCC expiry before submitting.', to: '/command-center?tab=preflight', icon: FileCheck2, color: '#0481C4', bg: '#E0F2FE' },
  { title: 'Third-party quote audit', desc: 'Separate 1. fixed government charges from intermediary padding on any competing agency quote.', to: '/command-center?tab=xray', icon: Scale, color: '#0B877D', bg: '#CCFBF1' },
  { title: 'Digital vs. physical routing', desc: 'Check eligibility for 2-hour UAE MOFA digital attestation, unified mission portals, or Hague Apostille.', to: '/command-center?tab=digital', icon: Globe2, color: '#1D4ED8', bg: '#DBEAFE' },
  { title: 'Multi-document timeline planner', desc: 'Backwards-schedule degrees, civil records, PCCs, medicals, and Bank NOCs so short windows never expire.', to: '/command-center?tab=critical-path', icon: Clock, color: '#D97706', bg: '#FEF3C7' },
  { title: 'Licensed partner directory', desc: 'Compare Emirattest Direct alongside vetted UAE clearing partners by live 90-day on-time metrics.', to: '/command-center?tab=providers', icon: ShieldCheck, color: '#4F46E5', bg: '#E0E7FF' },
  { title: 'Custody seal & domain verifier', desc: 'Validate zero-PII SHA-256 completion seals publicly and verify official UAE and embassy URLs.', to: '/command-center?tab=seal', icon: Lock, color: '#E11D48', bg: '#FFE4E6' },
];

const FAQS = [
  ['Why does emirattest.com only highlight 1. Fixed Government Charges + 2. Platform Charge?', 'Because every official fee is fixed by the government and billed at 0% markup, while our platform charge is a flat AED 39 direct (AED 19 B2B). Pickup and delivery is purely optional — clients using digital MOFA channels or dropping off at our Dubai desk pay AED 0 for courier, and those who want doorstep collection simply opt in.'],
  ['Why is emirattest.com AED 39 when typical agencies charge AED 200 to AED 450?', 'Legacy desks rely on high single-order margins to fund ads and manual counter queues. emirattest.com automates route validation, batches embassy submissions, bills official government receipts at 0% markup, and grows through annual Pass plans and Corporate HR workspaces.'],
  ['Does the United Arab Emirates accept a Hague Apostille?', 'No. The UAE is not a party to the 1961 Hague Apostille Convention, so inbound documents require origin authentication, UAE Embassy legalisation, and UAE MOFA. For outbound UAE or foreign documents heading to Hague member states worldwide, we route the faster single-stage Apostille directly.'],
  ['Do I need MOHESR Equivalency or UAE MOFA attestation?', 'MOHESR Qualification Recognition (Primary Source Verification + MOHESR report) is required for university degrees used for Golden Visa, healthcare/engineering licensing, teaching, or federal roles. Many private Dubai employers only require UAE MOFA attestation (AED 150 fixed govt + AED 39 platform). High school Grade 12 equivalency (MOE Muadala) still requires full 4-stage attestation first.'],
  ['Does the private zero-storage check keep a copy of my certificate?', 'No. On our mobile app and WhatsApp Menu 8, uploaded files are encrypted exclusively in volatile RAM with a one-time AES-256-GCM key, checked for route requirements and quotes, and overwritten to 0 bytes immediately before the response returns.'],
  ['Will emirattest.com ever ask for my password or UAE Pass one-time code?', 'Never. Our staff, forms, mobile app, and bilingual WhatsApp assistant never request passwords or UAE Pass OTP verification codes.'],
];

export function ExperienceHome() {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const nav = useNavigate();
  const toast = useToast();
  const intel = useApi('/api/public/intelligence');

  // Workbench interactive state — Pickup & Delivery strictly OFF by default (client requirement only)
  const [origin, setOrigin] = useState('India');
  const [serviceSlug, setServiceSlug] = useState('educational-attestation');
  const [docCount, setDocCount] = useState(1);
  const [includePickup, setIncludePickup] = useState(false);
  const [pickupEmirate, setPickupEmirate] = useState('Dubai');
  const [business, setBusiness] = useState(false);
  const [expedited, setExpedited] = useState(false);
  const [est, setEst] = useState(null);
  const [estLoading, setEstLoading] = useState(false);

  // Interactive sections state
  const [heroSceneIdx, setHeroSceneIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [selectedCountryCode, setSelectedCountryCode] = useState(null);
  const [activeScenario, setActiveScenario] = useState('hr');
  const [activePlan, setActivePlan] = useState('direct');
  const [methodTab, setMethodTab] = useState('custody');
  const [openFaq, setOpenFaq] = useState(0);
  const [welcomeOpen, setWelcomeOpen] = useState(false);

  const handleHeroFlagPick = (code) => {
    if (code === 'AE') {
      nav('/calculator?service=personal-attestation');
      return;
    }
    setSelectedCountryCode(code);
    const el = document.getElementById('country-corridors');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    if (heroPaused) return undefined;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setHeroSceneIdx((i) => (i + 1) % HERO_SCENES.length), 6500);
    return () => clearInterval(t);
  }, [heroPaused]);

  const activeHeroScene = HERO_SCENES[heroSceneIdx] || HERO_SCENES[0];
  const activeScenarioObj = SCENARIOS.find((s) => s.id === activeScenario) || SCENARIOS[0];

  const [cbName, setCbName] = useState('');
  const [cbPhone, setCbPhone] = useState('');
  const [cbNote, setCbNote] = useState('');
  const [runCb, cbBusy] = useAction();

  const selectedCorridor = CORRIDOR_OPTIONS.find((c) => c.value === origin) || CORRIDOR_OPTIONS[0];
  const selectedPlanObj = PLANS.find((p) => p.id === activePlan) || PLANS[0];

  useEffect(() => {
    let live = true;
    setEstLoading(true);
    post('/api/public/estimate', {
      serviceSlug,
      routeSlug: serviceSlug === 'commercial-attestation' ? 'poa-corporate' : undefined,
      docCount,
      pickupEmirate: includePickup ? pickupEmirate : undefined,
      deliveryEmirate: includePickup ? pickupEmirate : undefined,
      expedited,
      apostille: selectedCorridor.apostille,
      business,
    })
      .then((r) => live && setEst(r.estimate))
      .catch(() => {})
      .finally(() => live && setEstLoading(false));
    return () => { live = false; };
  }, [serviceSlug, docCount, includePickup, pickupEmirate, expedited, selectedCorridor.apostille, business]);

  // Separate strict 1. Fixed Govt, 2. Platform + VAT, 3. Optional Pickup & Delivery (Zero partner processing fee!)
  const authorityTotal = est
    ? est.lines.filter((l) => l.party === 'authority').reduce((s, l) => s + Number(l.amount || 0), 0)
    : 0;
  const courierTotal = est
    ? est.lines.filter((l) => l.party === 'courier').reduce((s, l) => s + Number(l.amount || 0), 0)
    : 0;
  const minimumOneTwoTotal = est ? +(authorityTotal + est.subtotal_fee + est.vat).toFixed(2) : 0;

  const legacyEstimate = est ? Math.round(minimumOneTwoTotal + (serviceSlug === 'legal-translation' ? 35 : 220) * docCount) : 0;
  const estSavings = est ? Math.max(0, Math.round(legacyEstimate - minimumOneTwoTotal)) : 220;

  const submitCallback = async (e) => {
    e.preventDefault();
    if (!cbName.trim() || !cbPhone.trim()) return toast('Enter your name and UAE phone or WhatsApp number.', 'bad');
    const r = await runCb(
      () => post('/api/public/callback', { name: cbName.trim(), phone: cbPhone.trim(), topic: cbNote.trim() || 'Document legalisation consultation' }),
      { ok: 'Callback scheduled — our Dubai desk responds within 4 business hours.' }
    );
    if (r) { setCbName(''); setCbPhone(''); setCbNote(''); }
  };

  return (
    <div className="experience">
      {/* ====================================================================
          SECTION 1: ARCHITECTURAL HORIZON HERO + MINIMUM-CHARGE CALCULATOR + CINEMA STAGE
         ==================================================================== */}
      <section className="horizon-hero" aria-label="emirattest.com overview">
        <div className="wrap">
          <div className="horizon-top">
            <motion.h1
              className="horizon-title"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
            >
              {ar ? (
                <>مصدّقة في الإمارات.<br /><span>معترف بها عالمياً.</span></>
              ) : (
                <>Attested in the UAE.<br /><span>Accepted Worldwide.</span></>
              )}
            </motion.h1>

            <motion.div
              className="horizon-narrative"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="horizon-lead">
                {ar
                  ? 'ادفع بندين واضحين فقط: 1. الرسوم الحكومية الرسمية الفعلية بدون أي هامش، و2. رسوم منصة إيميراتست 39 درهماً فقط. الاستلام والتوصيل اختياري عند طلبك.'
                  : 'Pay only two transparent lines: 1. Fixed exact official government charges (0% markup) + 2. emirattest.com platform charge at AED 39 per direct packet. Pickup & delivery is strictly optional on request.'}
              </p>
              <div className="horizon-actions">
                <Link to="/mobile" className="ts-action-btn">
                  <span>{ar ? 'افحص مستندك مجاناً' : 'Check your document'}</span>
                </Link>
                <Link to="/countries" className="ts-outline-btn">
                  {ar ? 'دليل الدول والمسارات' : 'Browse country guides'}
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Highlighted 1 & 2 Colorful Facts Strip ONLY (No promoted courier fee) */}
          <div className="horizon-facts">
            <div className="horizon-facts-items">
              <span className="fact-chip cerulean"><b>1. Fixed Govt Fees</b> UAE MOFA AED 150 personal · AED 2,000 commercial (0% markup)</span>
              <span className="fact-chip emerald"><b>2. Platform Charge</b> AED 39 direct packet · AED 19 B2B volume</span>
              <span className="fact-chip indigo"><b>MOJ Translation</b> AED 29/page sworn</span>
            </div>
            <button
              type="button"
              className="horizon-track-link"
              onClick={() => setWelcomeOpen(true)}
            >
              {ar ? 'اختر المسار المناسب لك' : 'Guide by applicant track'}
            </button>
          </div>

          {/* REAL COUNTRY FLAGS QUICK CORRIDOR DOCK */}
          <HeroFlagQuickStrip onSelectCountry={handleHeroFlagPick} />

          {/* HERO MINIMUM-CHARGE CALCULATOR (1 + 2 Highlighted, 3 Optional Only) */}
          <HeroMinimumCalculator ar={ar} />

          {/* Full-Width Widescreen Bespoke Editorial Stage (4 Real-World Scenes) */}
          <div
            className="cinema-stage"
            onMouseEnter={() => setHeroPaused(true)}
            onMouseLeave={() => setHeroPaused(false)}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={activeHeroScene.id}
                src={activeHeroScene.photo}
                alt={activeHeroScene.alt}
                width="1600"
                height="900"
                fetchPriority="high"
                decoding="async"
                className="cinema-photo"
                style={{ objectPosition: activeHeroScene.pos }}
                initial={{ opacity: 0.25, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>
            <div className="cinema-scrim" />

            <div className="cinema-overlay">
              <div className="cinema-caption">
                <span className="cinema-tag">{activeHeroScene.tag}</span>
                <p>{activeHeroScene.caption}</p>
              </div>

              <div className="cinema-rail cinema-rail-4" role="tablist" aria-label="Highlight scenes">
                {HERO_SCENES.map((sc, idx) => {
                  const active = idx === heroSceneIdx;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`cinema-tab ${active ? 'active' : ''}`}
                      onClick={() => { setHeroSceneIdx(idx); setHeroPaused(true); }}
                    >
                      <span className="cinema-tab-bar">
                        {active && (
                          <motion.i
                            key={`bar-${sc.id}-${heroPaused}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: heroPaused ? 0.25 : 6.5, ease: 'linear' }}
                          />
                        )}
                      </span>
                      <b>{sc.label}</b>
                      <small>{sc.tag}</small>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 2: FULL ROUTE & OFFICIAL RECEIPT WORKBENCH (1 + 2 PROMOTED, 3 OPTIONAL)
         ==================================================================== */}
      <section id="live-workbench" className="workbench-band">
        <div className="wrap">
          <RevealSection>
            <div className="row between mb" style={{ alignItems: 'flex-end', gap: 24, marginBottom: 34 }}>
              <h2 style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.85rem)', maxWidth: '19ch', margin: 0, color: '#0F2544' }}>
                Verify exact official receipts before you commit.
              </h2>
              <p className="muted" style={{ maxWidth: '46ch', margin: 0, fontSize: 16 }}>
                Every quote highlights <b>1. Fixed exact government charges</b> and <b>2. emirattest.com platform charge</b>. Pickup &amp; delivery is added only if you choose doorstep service.
              </p>
            </div>

            <div className="workbench-grid">
              {/* Left: Interactive 21st.dev Controls */}
              <div className="workbench-panel">
                <div className="col" style={{ gap: 18 }}>
                  <CustomSelect
                    id="wb-origin"
                    label="Document jurisdiction corridor"
                    value={origin}
                    onChange={setOrigin}
                    options={CORRIDOR_OPTIONS.map((c) => ({ value: c.value, label: c.label }))}
                  />

                  <div>
                    <div style={{ fontSize: 12.5, fontWeight: 700, color: '#0F2544', marginBottom: 8 }}>Document class</div>
                    <SegmentedControl
                      ariaLabel="Document class"
                      options={DOC_CLASSES}
                      value={serviceSlug}
                      onChange={setServiceSlug}
                    />
                  </div>

                  <FramerSlider
                    label="Documents in packet (1 packet covers up to 5 docs)"
                    value={docCount}
                    min={1}
                    max={15}
                    onChange={setDocCount}
                    unit={docCount === 1 ? ' doc' : ' docs'}
                  />

                  <div className="col" style={{ gap: 10, paddingTop: 10, borderTop: '1px solid #E2E8F0' }}>
                    <SpringToggle
                      checked={business}
                      onChange={setBusiness}
                      label="Corporate or HR volume account"
                      hint="Reduces emirattest.com platform charge from AED 39 to AED 19"
                    />
                    <SpringToggle
                      checked={expedited}
                      onChange={setExpedited}
                      label="Priority dedicated counter run"
                      hint="Adds AED 99 coordination effort; authority timelines remain independent"
                    />
                    <SpringToggle
                      checked={includePickup}
                      onChange={setIncludePickup}
                      label="3. Add optional pickup & delivery (only if needed)"
                      hint="Leave off for digital MOFA routes or Dubai desk drop-off (AED 0)"
                    />

                    <AnimatePresence initial={false}>
                      {includePickup && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          style={{ overflow: 'hidden', paddingTop: 4 }}
                        >
                          <CustomSelect
                            id="wb-emirate"
                            label="Optional pickup & return Emirate"
                            value={pickupEmirate}
                            onChange={setPickupEmirate}
                            options={EMIRATES_LIST}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Right: Live Itemised Official Receipt Ledger (1 & 2 Highlighted) */}
              <div className="workbench-panel colorful-ledger">
                <div className="row between" style={{ marginBottom: 14, gap: 10 }}>
                  <div className="row gap-s" style={{ alignItems: 'center' }}>
                    <CorridorFlagPair
                      originCode={selectedCorridor.apostille ? 'ae' : (ORIGIN_NAME_TO_CODE[origin] || 'in')}
                      destCode={selectedCorridor.apostille ? 'ap' : 'ae'}
                      size="xs"
                    />
                    <b style={{ fontSize: 17, color: '#0F2544' }}>Minimum Charge Official Ledger</b>
                  </div>
                  <span style={{ fontSize: 12.5, fontWeight: 700, color: '#B45309', background: '#FEF3C7', border: '1px solid #FDE68A', padding: '4px 10px', borderRadius: 999 }}>
                    Save ~AED {estSavings} vs typical agencies
                  </span>
                </div>

                <div style={{ fontSize: 13.5, color: '#475569', marginBottom: 16, paddingBottom: 14, borderBottom: '1px solid #E2E8F0' }}>
                  <b style={{ color: '#0F2544' }}>Required sequence:</b> {selectedCorridor.note}
                </div>

                {estLoading || !est ? (
                  <div style={{ padding: '32px 0' }}><CorporateSpinner label="Calculating verified official schedule..." /></div>
                ) : (
                  <>
                    {/* 1. FIXED EXACT GOVERNMENT CHARGES */}
                    <div className="ledger-row">
                      <div>
                        <b style={{ color: '#0F2544' }}>1. Fixed exact government charges (0% markup)</b>
                        <div className="tiny muted">
                          {est.lines.filter((l) => l.party === 'authority').length > 0
                            ? est.lines.filter((l) => l.party === 'authority').map((l) => `${l.label.split(' (')[0]} AED ${Number(l.amount).toLocaleString('en-US')}`).join(' · ')
                            : 'Official authority pass-through billed at exact statutory receipt'}
                        </div>
                      </div>
                      <b style={{ flexShrink: 0, color: '#0F2544' }}><AnimatedNumber value={authorityTotal} prefix="AED " decimals={2} /></b>
                    </div>

                    {/* 2. EMIRATTEST PLATFORM CHARGE + 5% VAT */}
                    <div className="ledger-row">
                      <div>
                        <b style={{ color: '#0B877D' }}>2. emirattest.com platform charge ({business ? 'Corporate AED 19' : 'Direct AED 39'})</b>
                        <div className="tiny muted">
                          Covers up to 5 docs per packet{docCount > 5 ? ` · +${docCount - 5} extra doc(s)` : ''}{expedited ? ' · +AED 99 priority' : ''} · +AED {est.vat.toFixed(2)} UAE 5% VAT strictly on platform fee
                        </div>
                      </div>
                      <b style={{ color: '#0B877D', flexShrink: 0 }}><AnimatedNumber value={est.subtotal_fee + est.vat} prefix="AED " decimals={2} /></b>
                    </div>

                    {/* HIGHLIGHTED MINIMUM TOTAL (1 + 2) */}
                    <div className="ledger-highlight-box">
                      <div>
                        <b style={{ fontSize: 15.5, color: '#0F2544', display: 'block' }}>Minimum Total (1 + 2 Highlighted)</b>
                        <span className="tiny muted">Typical Dubai agency bundled quote: ~AED {legacyEstimate.toLocaleString('en-US')}</span>
                      </div>
                      <div style={{ fontSize: 25, fontWeight: 700, color: '#0F2544', fontFamily: 'var(--em-font-display)', letterSpacing: '-0.03em', flexShrink: 0 }}>
                        <AnimatedNumber value={minimumOneTwoTotal} prefix="AED " decimals={2} />
                      </div>
                    </div>

                    {/* 3. OPTIONAL PICKUP & DELIVERY (SHOWN ONLY IF ENABLED BY CLIENT) */}
                    <div className="ledger-row" style={{ borderBottom: 0, paddingTop: 12 }}>
                      <div>
                        <span className="small muted">3. Pickup &amp; delivery (optional — client request only)</span>
                        <div className="tiny muted">
                          {includePickup
                            ? `Optional ${pickupEmirate} two-way collection selected`
                            : 'Not included by default · drop off at desk or use digital MOFA at AED 0'}
                        </div>
                      </div>
                      <b className="muted" style={{ flexShrink: 0, fontSize: 13.5 }}>
                        {includePickup ? <AnimatedNumber value={courierTotal} prefix="+AED " decimals={2} /> : 'Optional'}
                      </b>
                    </div>
                  </>
                )}

                <div className="row" style={{ gap: 10, marginTop: 18 }}>
                  <button type="button" className="ts-action-btn" onClick={() => nav(`/calculator?service=${serviceSlug}`)}>
                    <span>Open full breakdown</span>
                  </button>
                  <Link to="/mobile" className="ts-outline-btn">
                    Zero-storage document scan
                  </Link>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ====================================================================
          SECTION 3: 18-COUNTRY GLOBAL CORRIDOR HUB + 12-DOCUMENT PROCESS ENCYCLOPEDIA
         ==================================================================== */}
      <section className="section wrap" style={{ paddingBlock: 'clamp(64px, 8vw, 104px)' }}>
        <RevealSection>
          <CountryCorridorHub compact externalCode={selectedCountryCode} />
        </RevealSection>
        <RevealSection delay={0.05}>
          <div style={{ marginTop: 64 }}>
            <DocumentProcessEncyclopedia />
          </div>
        </RevealSection>
      </section>

      {/* ====================================================================
          SECTION 4: REAL-LIFE SCENARIOS WITH BESPOKE EDITORIAL PHOTOGRAPHY
         ==================================================================== */}
      <section className="limestone-band" style={{ paddingBlock: 'clamp(64px, 8vw, 104px)' }}>
        <div className="wrap">
          <RevealSection>
            <div className="row between" style={{ alignItems: 'flex-end', gap: 24, marginBottom: 34 }}>
              <h2 style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.85rem)', maxWidth: '18ch', margin: 0, color: '#0F2544' }}>
                Real situations cleared every working day.
              </h2>
              <p className="muted" style={{ maxWidth: '44ch', margin: 0, fontSize: 16 }}>
                Select a scenario to inspect how our Dubai and Abu Dhabi desks clear academic, family, translation, and cross-border corporate filings.
              </p>
            </div>

            <div className="editorial-split">
              <div className="editorial-photo-box">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeScenarioObj.id}
                    src={activeScenarioObj.photo}
                    alt={activeScenarioObj.alt}
                    width="1600"
                    height="900"
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: activeScenarioObj.pos }}
                    initial={{ opacity: 0.25, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  />
                </AnimatePresence>
                <div className="editorial-photo-bar">
                  <span>{activeScenarioObj.location}</span>
                  <b>{activeScenarioObj.rate}</b>
                </div>
              </div>

              <div className="editorial-list" role="tablist" aria-label="Real-life client scenarios">
                {SCENARIOS.map((sc) => {
                  const isActive = activeScenario === sc.id;
                  return (
                    <div key={sc.id} className={`editorial-row ${isActive ? 'active' : ''}`}>
                      {isActive && (
                        <motion.span
                          layoutId="scenario-active-rail"
                          className="editorial-row-rail"
                          style={{ background: sc.accent }}
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                      <button
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className="editorial-row-btn"
                        onClick={() => setActiveScenario(sc.id)}
                      >
                        <div>
                          <span className="editorial-row-loc" style={{ color: sc.accent }}>{sc.location}</span>
                          <h3>{sc.label}</h3>
                        </div>
                        <ChevronDown
                          size={18}
                          color={isActive ? sc.accent : '#64748B'}
                          style={{ flexShrink: 0, transition: 'transform .2s', transform: isActive ? 'rotate(180deg)' : 'none' }}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            style={{ overflow: 'hidden' }}
                          >
                            <div className="editorial-row-body">
                              <b style={{ display: 'block', fontSize: 15, color: '#0F2544', marginBottom: 6 }}>{sc.title}</b>
                              <p className="muted" style={{ margin: '0 0 12px', fontSize: 14.5, lineHeight: 1.6 }}>{sc.body}</p>
                              <Link
                                to={sc.to}
                                style={{ color: sc.accent, fontWeight: 700, fontSize: 13.5, display: 'inline-flex', alignItems: 'center', gap: 5 }}
                              >
                                {sc.actionLabel} <ArrowUpRight size={15} />
                              </Link>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ====================================================================
          SECTION 5: MOHESR VS MOE VS MOFA EQUIVALENCY NAVIGATOR (Competitor Gap #2)
         ==================================================================== */}
      <section className="section wrap" style={{ paddingBlock: 'clamp(64px, 8vw, 104px)' }}>
        <RevealSection>
          <MohesrEquivalencyNavigator />
        </RevealSection>
      </section>

      {/* ====================================================================
          SECTION 6: 5-POINT REJECTION RADAR & STAMP ANATOMY (Social & Competitor Gap #3)
         ==================================================================== */}
      <section className="workbench-band">
        <div className="wrap">
          <RevealSection>
            <StampAnatomyAndRejectionRadar />
          </RevealSection>
        </div>
      </section>

      {/* ====================================================================
          SECTION 7: NON-HAGUE VS WORLDWIDE APOSTILLE CHAIN BUILDER
         ==================================================================== */}
      <section className="limestone-band">
        <div className="wrap">
          <RevealSection>
            <div className="offset-editorial">
              <h2>
                Why a foreign e-Apostille fails inside the UAE, and where Apostille works worldwide.
              </h2>
              <p>
                The United Arab Emirates is not a party to the 1961 Hague Apostille Convention. Inbound certificates must clear home-country authentication, the UAE Embassy abroad, and UAE MOFA. When your UAE or international documents head to Hague member destinations globally, our desk routes the faster single-stage Apostille directly.
              </p>
            </div>
            <InteractiveChainBuilder intelligence={intel.data} />
          </RevealSection>
        </div>
      </section>

      {/* ====================================================================
          SECTION 8: SOVEREIGN ROYAL NAVY INTERACTIVE PLAN LEDGER (1 + 2 ONLY)
         ==================================================================== */}
      <section className="navy-plan-band">
        <div className="wrap">
          <RevealSection>
            <div className="row between" style={{ alignItems: 'flex-end', gap: 24, marginBottom: 40 }}>
              <h2 style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.85rem)', maxWidth: '18ch', margin: 0, color: '#FFFFFF' }}>
                Cheapest direct desk. Zero hidden markups.
              </h2>
              <p style={{ maxWidth: '44ch', margin: 0, fontSize: 16, color: '#CBD5E1' }}>
                Every plan separates <b>1. Fixed exact government fees</b> from <b>2. emirattest.com platform charges</b>. Optional pickup &amp; delivery is added only when you ask for it.
              </p>
            </div>

            <div className="navy-plan-grid">
              <div className="col" style={{ gap: 12 }}>
                {PLANS.map((pl) => {
                  const active = pl.id === activePlan;
                  return (
                    <button
                      key={pl.id}
                      type="button"
                      onClick={() => setActivePlan(pl.id)}
                      className={`plan-selector-btn ${active ? 'active' : ''}`}
                      aria-pressed={active}
                    >
                      <div>
                        <div style={{ fontSize: 12.5, color: active ? '#5EEAD4' : '#94A3B8', fontWeight: 600, marginBottom: 3 }}>
                          {pl.audience}
                        </div>
                        <b style={{ fontSize: 19, fontFamily: 'var(--em-font-display)', fontWeight: 600 }}>{pl.name}</b>
                      </div>
                      <div className="plan-selector-price">
                        <b style={{ fontSize: 22, fontFamily: 'var(--em-font-display)', display: 'block', lineHeight: 1.1 }}>{pl.price}</b>
                        <span style={{ fontSize: 12, color: '#CBD5E1' }}>{pl.unit}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <TransitionPanel activeIndex={activePlan}>
                <div className="plan-detail-sheet">
                  <div className="row between" style={{ marginBottom: 14 }}>
                    <h3 style={{ fontSize: 24, color: '#FFFFFF', margin: 0 }}>{selectedPlanObj.name}</h3>
                    <span style={{ fontSize: 13.5, fontWeight: 600, color: '#FDE68A' }}>
                      {selectedPlanObj.price} {selectedPlanObj.unit}
                    </span>
                  </div>
                  <p style={{ color: '#CBD5E1', lineHeight: 1.65, marginBottom: 20 }}>
                    {selectedPlanObj.summary}
                  </p>
                  <div className="col" style={{ gap: 11, marginBottom: 26 }}>
                    {selectedPlanObj.points.map((pt) => (
                      <div key={pt} className="row" style={{ gap: 10, alignItems: 'flex-start', flexWrap: 'nowrap' }}>
                        <Check size={16} color="#2DD4BF" style={{ marginTop: 3, flexShrink: 0 }} />
                        <span style={{ fontSize: 14.5, color: '#F1F5F9', lineHeight: 1.5 }}>{pt}</span>
                      </div>
                    ))}
                  </div>
                  <Link to={selectedPlanObj.to} className="ts-action-btn on-dark">
                    <span>{selectedPlanObj.cta}</span>
                  </Link>
                </div>
              </TransitionPanel>
            </div>

            <div className="ecosystem-strip">
              {[
                ['Mandatory UAE Health Insurance', 'Referrals to CBUAE-licensed DHA & DOH compliant plans ready for visa stamping.', '/services?category=travel'],
                ['Company Setup & Banking', 'Mainland & Freezone licensing coordination with UAE banking introductions.', '/services/company-setup'],
                ['Golden Visa & Residency', 'AED 199 scoped documentation coordination for AED 2M property & specialist tracks.', '/services/golden-visa'],
                ['Outbound Global Mobility', 'Worldwide Hague Apostille routing, MOJ translation & verified partner referrals.', '/countries'],
              ].map(([title, desc, to]) => (
                <Link key={title} to={to} className="ecosystem-item">
                  <b style={{ fontSize: 15.5, fontFamily: 'var(--em-font-display)', transition: 'color .15s' }}>{title}</b>
                  <span style={{ fontSize: 13.5, color: '#94A3B8', lineHeight: 1.55 }}>{desc}</span>
                </Link>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ====================================================================
          SECTION 9: AUDITABLE CUSTODY, ZERO-STORAGE SCAN & VERIFIED 1+2 OUTCOMES
         ==================================================================== */}
      <section className="section wrap" style={{ paddingBlock: 'clamp(64px, 8vw, 104px)' }}>
        <RevealSection>
          <div className="method-grid">
            <div>
              <h2 style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.45rem)', margin: '0 0 16px', color: '#0F2544' }}>
                Auditable custody, digital or in-person.
              </h2>
              <div style={{ marginBottom: 18 }}>
                <SegmentedControl
                  ariaLabel="Inspect digital check or custody workflow"
                  value={methodTab}
                  onChange={setMethodTab}
                  options={[
                    { value: 'custody', label: 'Tamper-evident custody' },
                    { value: 'ram', label: 'Zero-storage RAM scan' },
                  ]}
                />
              </div>

              <TransitionPanel activeIndex={methodTab}>
                {methodTab === 'custody' ? (
                  <div>
                    <img
                      src="/images/handover-sealed-pouch.webp"
                      alt="Sealed tamper-evident security pouch handed over in Dubai"
                      width="1350"
                      height="900"
                      loading="lazy"
                      decoding="async"
                      style={{ width: '100%', height: 390, objectFit: 'cover', borderRadius: 14, display: 'block' }}
                    />
                    <p className="muted" style={{ marginTop: 14, fontSize: 15, lineHeight: 1.65 }}>
                      Drop off at our Dubai desk, route via digital UAE MOFA, or request optional pickup &amp; delivery when needed. Every physical original is sealed in a barcoded pouch logged against official ministry receipt numbers.
                    </p>
                  </div>
                ) : (
                  <div>
                    <img
                      src="/images/mobile-safe-scan.webp"
                      alt="Checking a document privately via smartphone without server storage"
                      width="1200"
                      height="800"
                      loading="lazy"
                      decoding="async"
                      style={{ width: '100%', height: 390, objectFit: 'cover', borderRadius: 14, display: 'block' }}
                    />
                    <p className="muted" style={{ marginTop: 14, fontSize: 15, lineHeight: 1.65 }}>
                      Scan a certificate on mobile or WhatsApp Menu 8. The file is encrypted in volatile RAM (AES-256-GCM), mapped to its exact 1. Fixed Govt + 2. Platform fees, and wiped to 0 bytes immediately — free for educational or DIY use.
                    </p>
                  </div>
                )}
              </TransitionPanel>
            </div>

            <div>
              <h3 style={{ fontSize: 20, color: '#0F2544', marginBottom: 14 }}>
                Six self-service verification tools
              </h3>
              <div>
                {VERIFICATION_TOOLS.map((tool) => {
                  const Ic = tool.icon;
                  return (
                    <Link key={tool.title} to={tool.to} className="tool-index-row">
                      <div className="row" style={{ gap: 13, alignItems: 'flex-start', flexWrap: 'nowrap' }}>
                        <span className="tool-icon-tile" style={{ background: tool.bg, color: tool.color }}>
                          <Ic size={17} />
                        </span>
                        <div>
                          <b style={{ fontSize: 15.5, color: '#0F2544', display: 'block', marginBottom: 3, transition: 'color .15s' }}>{tool.title}</b>
                          <span className="small muted" style={{ lineHeight: 1.5, display: 'block' }}>{tool.desc}</span>
                        </div>
                      </div>
                      <ArrowUpRight size={17} color={tool.color} style={{ flexShrink: 0, marginTop: 6 }} />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          <div style={{ marginTop: 64 }}>
            <VerifiedOutcomeStrip />
          </div>
        </RevealSection>
      </section>

      {/* ====================================================================
          SECTION 10: UAE GOVERNANCE + DUBAI DESK PRESENCE (No promoted courier grid)
         ==================================================================== */}
      <section className="workbench-band">
        <div className="wrap">
          <RevealSection>
            <div className="method-grid" style={{ alignItems: 'center' }}>
              <div>
                <span className="eyebrow" style={{ marginBottom: 6 }}>UAE REGULATORY GOVERNANCE</span>
                <h2 style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.45rem)', color: '#0F2544', marginBottom: 14 }}>
                  Verifiable Dubai presence, governed under UAE federal law.
                </h2>
                <p className="muted" style={{ fontSize: 16, lineHeight: 1.65, maxWidth: '52ch' }}>
                  emirattest.com operates as an independent private document-clearing facilitator structured under the Dubai Mainland DET Activity 8299003 (8299.85) framework, with CBUAE-compliant split-payment processing and UAE PDPL (Decree-Law 45/2021) data rights. Use digital MOFA channels, visit our Dubai desk, or add optional pickup &amp; delivery only if your schedule requires it.
                </p>
                <div className="row" style={{ gap: 12, marginTop: 20 }}>
                  <Link to="/trust" className="ts-outline-btn">Read governance framework</Link>
                  <Link to="/legal/terms" style={{ fontWeight: 600, fontSize: 14.5, color: '#0F2544', textDecoration: 'underline', textUnderlineOffset: 3 }}>
                    UAE Legal &amp; PDPL Suite
                  </Link>
                </div>
              </div>
              <div>
                <img
                  src="/images/al-ain-hr-courtyard.webp"
                  alt="Corporate advisor reviewing compliance documentation in a sunlit UAE courtyard office"
                  width="1440"
                  height="810"
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: 310, objectFit: 'cover', borderRadius: 14, display: 'block' }}
                />
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ====================================================================
          SECTION 11: CLEAR ANSWERS & DIRECT DUBAI DESK CONSULTATION
         ==================================================================== */}
      <section className="section wrap" style={{ paddingBlock: 'clamp(64px, 8vw, 104px)' }}>
        <RevealSection>
          <div className="workbench-grid" style={{ alignItems: 'start' }}>
            <div>
              <h2 style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.45rem)', color: '#0F2544', marginBottom: 24 }}>
                Common questions answered plainly.
              </h2>
              <div style={{ borderTop: '1px solid #E2E8F0' }}>
                {FAQS.map(([q, a], idx) => {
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
                          gap: 16,
                          padding: '18px 0',
                          border: 0,
                          background: 'transparent',
                          textAlign: 'start',
                          fontSize: 16,
                          fontWeight: 600,
                          color: '#0F2544',
                          cursor: 'pointer',
                        }}
                      >
                        <span>{q}</span>
                        <ChevronDown size={18} color="#0B877D" style={{ flexShrink: 0, transition: 'transform .2s', transform: open ? 'rotate(180deg)' : 'none' }} />
                      </button>
                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            style={{ overflow: 'hidden' }}
                          >
                            <p className="muted" style={{ paddingBottom: 18, margin: 0, fontSize: 15, lineHeight: 1.65 }}>
                              {a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="desk-callback-card">
              <span className="eyebrow colorful-eyebrow" style={{ marginBottom: 6 }}>DUBAI OPERATIONS DESK</span>
              <h2 style={{ fontSize: 24, color: '#0F2544', marginBottom: 8 }}>Speak with the Dubai desk</h2>
              <p className="muted" style={{ fontSize: 14.5, lineHeight: 1.6, marginBottom: 20 }}>
                Share your document type and issuing country. Enquiries are acknowledged within 4 business hours (Mon–Fri, 09:00–18:00 UAE GST).
              </p>
              <form onSubmit={submitCallback} className="col" style={{ gap: 14 }}>
                <div className="field" style={{ marginBottom: 0 }}>
                  <label htmlFor="cb-name">Full name</label>
                  <input id="cb-name" className="input" value={cbName} onChange={(e) => setCbName(e.target.value)} placeholder="Your name" required />
                </div>
                <div className="field" style={{ marginBottom: 0 }}>
                  <label htmlFor="cb-phone">Phone or WhatsApp</label>
                  <input id="cb-phone" className="input" value={cbPhone} onChange={(e) => setCbPhone(e.target.value)} placeholder="+971 5x xxx xxxx" required />
                </div>
                <CorporateTextArea
                  id="cb-note"
                  label="Document and country"
                  value={cbNote}
                  onChange={setCbNote}
                  placeholder="Example: UK engineering degree for Dubai employment visa, or India marriage certificate for family residency"
                  maxLength={240}
                />
                <button type="submit" className="ts-action-btn navy" disabled={cbBusy} style={{ width: '100%' }}>
                  <span>{cbBusy ? 'Sending request…' : 'Request a callback'}</span>
                </button>
                <p className="tiny muted" style={{ margin: 0 }}>
                  We never request passwords or UAE Pass one-time verification codes.
                </p>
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
  '/services': ['Services Directory', '1. Fixed exact government fees (0% markup) + 2. emirattest.com platform charge from AED 39, MOJ translation AED 29/page.'],
  '/calculator': ['Minimum Charge & Fee Calculator', '1. Fixed exact government charges + 2. emirattest.com platform fee — optional pickup & delivery only if requested.'],
  '/countries': ['Country & Jurisdiction Guides', 'Exact home-country authorities, realistic timelines, MOHESR equivalency vs MOFA, and rejection prevention across 12+ corridors.'],
  '/requirements': ['Requirements Registry', 'Verified diplomatic legalisation and global Hague Apostille routes with review dates.'],
  '/command-center': ['Verification Suite', 'Pre-submission rejection checks, fee audits, digital routing, timeline planning, and SHA-256 custody verification.'],
  '/mobile': ['Mobile App & Private Check', 'Check documents in volatile RAM (0 bytes saved) and manage runs on iOS and Android.'],
  '/business': ['Corporate Workspaces', 'AED 19 B2B volume platform charge, bulk CSV onboarding, role approval limits, and REST API.'],
  '/track': ['Case Tracking', 'Live status, responsible owner, and custody timeline using your case reference.'],
  '/trust': ['Trust & Governance', 'Dubai DET Activity 8299003 (8299.85), CBUAE split-payment compliance, and UAE PDPL Decree-Law 45/2021.'],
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
