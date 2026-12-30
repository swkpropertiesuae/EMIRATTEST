import { ExperienceHome, PageIntroduction } from '../components/Experience.jsx';
import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate, useParams, useSearchParams, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award, Building2, Calculator as CalculatorIcon, ChevronDown, FileCheck2,
  Globe2, MessageCircle, Search, ShieldCheck, Smartphone, Stamp, Users
} from 'lucide-react';
import { post, money, fdate } from '../api.js';
import { useAuth, homeFor } from '../auth.jsx';
import { useI18n } from '../i18n.jsx';
import { Icon, useApi, Loading, Card, Badge, Btn, Field, Input, Select, Alert, Spinner, Empty, useAction, KV, Money, StatusBadge, qs } from '../ui.jsx';
import { CommandPalette, ShortcutKey } from '../components/ui21st.jsx';
import { CommercialAnnouncementBar, PdplCookieBanner, PublicNotificationBell } from '../components/CommercialChrome.jsx';
import { ScrollProgressBar } from '../components/CompetitorPlus.jsx';
import { SiteFloatingGradients } from '../components/LiveHomeStages.jsx';
import { StoreDownloadBadges } from '../components/AppStoreBadges.jsx';
import { prefetchForRoute } from '../prefetch.js';

const LegalSuite = lazy(() => import('./LegalSuite.jsx').then((m) => ({ default: m.LegalSuite })));

const MEGA_MENUS = {
  attestation: {
    label: 'Attestation',
    items: [
      { title: 'Academic Credentials', desc: '1. AED 150 fixed UAE MOFA + 2. AED 39 emirattest.com platform fee', to: '/services/educational-attestation', icon: Award },
      { title: 'Civil & Family Records', desc: 'Birth, marriage & PCC · 0% govt markup + AED 39 Direct', to: '/services/personal-attestation', icon: Stamp },
      { title: 'Corporate POAs & Trade Docs', desc: 'MOFA POA AED 2,000 · eDAS AED 150 + AED 19 B2B platform fee', to: '/services/commercial-attestation', icon: Building2 },
      { title: 'MOJ Legal Translation & Apostille', desc: 'Sworn MOJ Arabic⇄English from AED 29/page · Worldwide Hague routing', to: '/services/legal-translation', icon: Globe2 },
      { title: 'Country & Corridor Guides (18 Countries)', desc: 'India (SDM/Delhi Unified), UK, USA, Canada, Australia, Germany, EU & UAE MOFA', to: '/countries', icon: Globe2 },
      { title: 'Document Process Playbook & MOHESR', desc: '12 document types, paperless MOFA rule & MOHESR PSV vs MOE equivalency', to: '/countries#documents', icon: FileCheck2 },
    ],
    footer: '1. Fixed Exact Govt Fees (0% markup) + 2. AED 39 emirattest.com Platform Charge',
  },
  residency: {
    label: 'Residency & PRO',
    items: [
      { title: 'UAE Golden Visa Support', desc: 'AED 2M mortgaged property Bank NOC & specialist pathways', to: '/services/golden-visa', icon: ShieldCheck },
      { title: 'Family Residency Sponsorship', desc: 'Spouse, children & parents managed in one workspace', to: '/services/family-residency', icon: Users },
      { title: 'Emirates ID & Document Clearing', desc: 'Renewals, labour contracts & permitted representation', to: '/services/document-clearing', icon: FileCheck2 },
      { title: 'Company Setup & Corporate PRO', desc: 'Mainland/Freezone coordination & bulk HR workspaces', to: '/business', icon: Building2 },
    ],
    footer: 'Independent private facilitator · DET Activity 8299003 (8299.85) framework',
  },
  resources: {
    label: 'Verification Tools',
    items: [
      { title: 'Verification & Transparency Suite', desc: 'Pre-submission rejection check, fee audit & SHA-256 seal verify', to: '/command-center', icon: ShieldCheck },
      { title: 'Mobile App & Zero-Storage Scan', desc: 'RAM-only scan (0 bytes stored) · Client & Staff Modes', to: '/mobile', icon: Smartphone },
      { title: 'Minimum Charge Calculator', desc: '1. Fixed exact govt fees + 2. Platform charge (3. Optional pickup)', to: '/calculator', icon: CalculatorIcon },
      { title: 'Country & Corridor Guides', desc: 'Home-country authorities, realistic timelines & rejection traps', to: '/countries', icon: Globe2 },
      { title: 'Trust, PDPL & UAE Compliance', desc: 'DET 8299003, CBUAE split-payment compliance & Decree-Law 14/2023', to: '/trust', icon: Award },
      { title: 'WhatsApp Assistant (Bilingual)', desc: 'English / Arabic guidance and zero-storage scan', to: '/whatsapp-demo', icon: MessageCircle },
    ],
    footer: 'Unified global platform on emirattest.com',
  },
};

export function PublicLayout() {
  const { t, lang, setLang } = useI18n();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [openMega, setOpenMega] = useState(null); // 'attestation' | 'residency' | 'resources' | 'alerts' | null
  const [cmdOpen, setCmdOpen] = useState(false);
  const [chat, setChat] = useState(false);
  const loc = useLocation();
  const navRef = useRef(null);

  useEffect(() => {
    setOpen(false);
    setOpenMega(null);
    window.scrollTo(0, 0);
  }, [loc.pathname, loc.search]);

  useEffect(() => {
    const onDoc = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMega(null);
        setOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpenMega(null);
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <>
      <SiteFloatingGradients />
      <a className="skip-link" href="#main-content">Skip to content</a>

      <header className="topbar-corp" ref={navRef}>
        <div className="wrap inner">
          <Link to="/" className="logo" aria-label="emirattest.com home">
            <img src="/brand/logo-light.webp" width="182" height="35" alt="emirattest.com — Attested in the UAE. Accepted Worldwide." />
          </Link>

          <nav className={`topbar-nav-row ${open ? 'open' : ''}`} aria-label="Main">
            {Object.entries(MEGA_MENUS).map(([key, menu]) => {
              const isOpen = openMega === key;
              return (
                <div key={key} style={{ position: 'relative' }}>
                  <button
                    type="button"
                    className="topbar-dropdown-trigger"
                    aria-expanded={isOpen}
                    onMouseEnter={() => menu.items.forEach((it) => it.to && prefetchForRoute(it.to))}
                    onFocus={() => menu.items.forEach((it) => it.to && prefetchForRoute(it.to))}
                    onClick={() => setOpenMega(isOpen ? null : key)}
                  >
                    {menu.label}
                    <ChevronDown size={14} style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform .18s' }} />
                  </button>
                  {isOpen && (
                    <div className="mega-panel" role="menu">
                      <div className="mega-grid">
                        {menu.items.map((item) => {
                          const ItemIcon = item.icon;
                          const inner = (
                            <>
                              <div className="mega-item-icon"><ItemIcon size={17} /></div>
                              <div><b>{item.title}</b><span>{item.desc}</span></div>
                            </>
                          );
                          return item.href ? (
                            <a key={item.title} href={item.href} target="_blank" rel="noreferrer" className="mega-item" onClick={() => { setOpenMega(null); setOpen(false); }}>
                              {inner}
                            </a>
                          ) : (
                            <Link
                              key={item.title}
                              to={item.to}
                              className="mega-item"
                              onMouseEnter={() => prefetchForRoute(item.to)}
                              onClick={() => { setOpenMega(null); setOpen(false); }}
                            >
                              {inner}
                            </Link>
                          );
                        })}
                      </div>
                      <div className="mega-footer">
                        <span>{menu.footer}</span>
                        <Link to="/services" onClick={() => { setOpenMega(null); setOpen(false); }} style={{ fontWeight: 700 }}>Full service directory →</Link>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            <NavLink to="/business" className={({ isActive }) => `topbar-nav-link ${isActive ? 'active' : ''}`}>{t('nav_business')}</NavLink>
            <NavLink to="/track" className={({ isActive }) => `topbar-nav-link ${isActive ? 'active' : ''}`}>{t('nav_track')}</NavLink>
            {open && !user && (
              <div className="row gap-s mt" style={{ paddingTop: 10, borderTop: '1px solid var(--em-border)' }}>
                <Btn to="/login" kind="secondary" size="sm" style={{ flex: 1 }}>{t('signin')}</Btn>
                <Btn to="/register" size="sm" style={{ flex: 1 }}>{t('signup')}</Btn>
              </div>
            )}
          </nav>

          <div className="row topbar-actions-row" style={{ marginInlineStart: 'auto', flexWrap: 'nowrap', gap: 6 }}>
            <button type="button" className="cmd-trigger" onClick={() => { setOpenMega(null); setOpen(false); setCmdOpen(true); }} aria-label="Quick search">
              <Search size={14} color="#1B4FD8" />
              <span className="cmd-label">Search</span>
              <ShortcutKey />
            </button>
            <PublicNotificationBell
              open={openMega === 'alerts'}
              onToggle={(next) => { setOpen(false); setOpenMega(next ? 'alerts' : null); }}
            />
            <button
              type="button"
              className="btn ghost sm lang-switch-btn"
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              aria-label="Switch language"
            >
              <span className="lang-full">{lang === 'en' ? 'العربية' : 'English'}</span>
              <span className="lang-short">{lang === 'en' ? 'AR' : 'EN'}</span>
            </button>
            {user ? (
              <>
                <Btn to={homeFor(user)} size="sm" className="hide-xs">{t('my_app')}</Btn>
                <button type="button" className="btn secondary sm hide-xs" onClick={logout}>{t('signout')}</button>
              </>
            ) : (
              <>
                <Link to="/login" state={{ returnTo: loc.pathname + loc.search }} onMouseEnter={() => prefetchForRoute('/login')} className="btn secondary sm hide-xs">{t('signin')}</Link>
                <Link to="/register" state={{ returnTo: loc.pathname + loc.search }} onMouseEnter={() => prefetchForRoute('/register')} className="btn sm hide-xs">{t('signup')}</Link>
              </>
            )}
            <button
              type="button"
              className="btn ghost sm burger"
              onClick={() => { setOpenMega(null); setOpen(!open); }}
              aria-label="Menu"
              aria-expanded={open}
            >
              <Icon name={open ? 'x' : 'menu'} size={18} />
            </button>
          </div>
        </div>
        <div className="ribbon" />
        <ScrollProgressBar />
      </header>
      {open && <div className="mobile-drawer-backdrop" onClick={() => setOpen(false)} aria-hidden="true" />}

      <main id="main-content">
        <PageIntroduction path={loc.pathname} />
        <Suspense fallback={<div style={{ minHeight: '42vh', display: 'grid', placeItems: 'center', padding: 32 }}><Spinner /></div>}>
          <Outlet />
        </Suspense>
      </main>

      <Footer />

      <div className="float-actions print-hide" aria-label="Direct support channels">
        <Link to="/whatsapp-demo" className="fab-pill wa-dot" aria-label={t('open_whatsapp')} title={t('open_whatsapp')}>
          <i aria-hidden="true" />
          <span>WhatsApp</span>
        </Link>
        <button type="button" className="fab-pill ai-pill" onClick={() => setChat(!chat)} aria-label={t('ask_ai')} title={t('ask_ai')}>
          <Icon name="chat" />
          <span>Ask Desk</span>
        </button>
      </div>

      <AnimatePresence>
        {chat && <AssistantChat onClose={() => setChat(false)} />}
      </AnimatePresence>

      <CommandPalette open={cmdOpen} onClose={(next) => setCmdOpen(typeof next === 'boolean' ? next : false)} />
      <PdplCookieBanner />
    </>
  );
}

function Footer() {
  const { t } = useI18n();
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="grid g4">
          <div>
            <img src="/brand/logo-dark.webp" alt="emirattest.com — Attested in the UAE. Accepted Worldwide." style={{ height: 48, width: 'auto', display: 'block' }} />
            <p className="small mt" style={{ color: '#E2E8F0', fontWeight: 600 }}>Attested in the UAE. Accepted Worldwide.</p>
            <p className="tiny" style={{ color: '#94A3B8', lineHeight: 1.65 }}>
              UAE MOFA Attestation · Worldwide Embassy &amp; Hague Apostille Routing · MOJ Legal Translation · Corporate PRO.
            </p>
            <p className="tiny" style={{ color: '#64748B', marginTop: 8 }}>
              DET Activity 8299003 (8299.85) Framework · Dubai, United Arab Emirates · Mon–Fri 09:00–18:00 GST
            </p>
          </div>
          <div>
            <h4>Services</h4>
            <div className="col gap-s small">
              <Link to="/services?category=attestation">Attestation &amp; legal translation</Link>
              <Link to="/countries">Country &amp; Corridor Guides (18 Countries)</Link>
              <Link to="/countries#documents">12 Document Process Playbooks</Link>
              <Link to="/countries#mohesr">MOHESR Degree Recognition</Link>
              <Link to="/services?category=pro">PRO, residency &amp; Golden Visa</Link>
              <Link to="/requirements">Global Route Registry</Link>
              <Link to="/calculator">Minimum Charge Calculator</Link>
            </div>
          </div>
          <div>
            <h4>Platform &amp; Apps</h4>
            <div className="col gap-s small">
              <Link to="/mobile">Android App (APK v2.1.0) &amp; Safe Scan</Link>
              <Link to="/command-center">Verification &amp; Transparency Suite</Link>
              <Link to="/track">Track an Order</Link>
              <Link to="/business">Corporate &amp; HR Workspace</Link>
              <Link to="/whatsapp-demo">Bilingual WhatsApp Desk</Link>
              <Link to="/os">Emirattest OS (Staff Portal)</Link>
            </div>
          </div>
          <div>
            <h4>UAE Legal & Compliance</h4>
            <div className="col gap-s small">
              <Link to="/legal/terms">Terms of Service (UAE Law)</Link>
              <Link to="/legal/privacy">Privacy Policy (UAE PDPL 45/2021)</Link>
              <Link to="/legal/refund-policy">Cancellation & Refund Policy</Link>
              <Link to="/legal/disclaimer">Non-Government Disclaimer</Link>
              <Link to="/legal/aml-kyc">AML / CFT & Document Integrity</Link>
              <Link to="/legal/cookies">Cookie & Consent Preferences</Link>
              <Link to="/trust">Trust, CBUAE Escrow & Accountability</Link>
            </div>
          </div>
        </div>
        {/* Bottom App Store / Play Store Download Strip */}
        <div className="footer-store-strip">
          <div>
            <span className="footer-store-kicker">DOWNLOAD THE MOBILE APP</span>
            <b style={{ display: 'block', fontSize: 17, color: '#FFFFFF', marginTop: 2 }}>
              Get emirattest on your phone — ready on Day 1.
            </b>
            <span className="tiny" style={{ color: '#94A3B8' }}>
              Direct signed Android APK (v2.1.0 · 1.82 MB) available now · Apple App Store (iStore) coming soon.
            </span>
          </div>
          <StoreDownloadBadges variant="dark" />
        </div>

        <div className="row between small mt2" style={{ borderTop: '1px solid rgba(255,255,255,.12)', paddingTop: 18, gap: 14 }}>
          <p style={{ margin: 0, maxWidth: 820 }}>{t('footer_disclaimer')}</p>
          <span className="tiny" style={{ color: '#8CA699', whiteSpace: 'nowrap' }}>© {new Date().getFullYear()} emirattest.com · UAE</span>
        </div>
      </div>
    </footer>
  );
}

function AssistantChat({ onClose }) {
  const { t, lang } = useI18n();
  const [msgs, setMsgs] = useState([{ who: 'bot', text: t('ai_hello') }]);
  const [q, setQ] = useState('');
  const [busy, setBusy] = useState(false);
  const end = useRef();
  useEffect(() => end.current?.scrollIntoView({ behavior: 'smooth' }), [msgs]);

  const send = async (e) => {
    e.preventDefault();
    const text = q.trim();
    if (!text) return;
    setMsgs((m) => [...m, { who: 'me', text }]);
    setQ('');
    setBusy(true);
    try {
      const r = await post('/api/public/assistant', { question: text, lang });
      setMsgs((m) => [...m, { who: 'bot', text: r.answer, meta: r }]);
    } catch (err) {
      setMsgs((m) => [...m, { who: 'bot', text: err.message }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <motion.div
      className="chat"
      role="dialog"
      aria-modal="false"
      aria-label={t('ask_ai')}
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.96 }}
      transition={{ duration: 0.18 }}
    >
      <header>
        <b className="row gap-s" style={{ flexWrap: 'nowrap' }}><MessageCircle size={15} /> {t('ask_ai')}</b>
        <button type="button" className="btn sm ghost" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.4)' }} onClick={onClose}>✕</button>
      </header>
      <div className="msgs">
        {msgs.map((m, i) => (
          <div key={i} className={`bubble ${m.who}`}>
            {m.text}
            {m.meta?.sources?.length > 0 && <div className="tiny muted mt">Sources: {m.meta.sources.map((s) => s.title).join(' · ')}</div>}
            {m.meta?.handoff && <div className="mt"><Link to="/whatsapp-demo" className="tiny">Talk to a person →</Link></div>}
            {m.meta?.disclaimer && <div className="tiny muted mt">{m.meta.disclaimer}</div>}
          </div>
        ))}
        {busy && <div className="bubble bot"><Spinner /></div>}
        <div ref={end} />
      </div>
      <form onSubmit={send} className="row" style={{ padding: 10, flexWrap: 'nowrap' }}>
        <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('type_here')} aria-label={t('type_here')} />
        <button className="btn" disabled={busy}>{t('send')}</button>
      </form>
    </motion.div>
  );
}

export function Home() { return <ExperienceHome />; }

export function Services() {
  const [sp, setSp] = useSearchParams();
  const category = sp.get('category') || '';
  const [q, setQ] = useState('');
  const { lang, pick } = useI18n();
  const cats = useApi('/api/public/categories');
  const svcs = useApi(`/api/public/services${qs({ category, q })}`, []);
  return (
    <div className="wrap section">
      <div className="editorial-banner-img">
        <img src="/images/legal-translation.webp" alt="emirattest.com UAE and worldwide document attestation services" width="1200" height="800" loading="lazy" decoding="async" />
        <div className="editorial-banner-caption">
          <span className="eyebrow light" style={{ marginBottom: 4 }}>ATTESTATION · TRANSLATION · RESIDENCY · CORPORATE PRO</span>
          <h1 style={{ color: '#fff', margin: 0, fontSize: 'clamp(24px, 3vw, 38px)' }}>Service directory</h1>
        </div>
      </div>
      <p className="sub muted">
        Explore UAE &amp; worldwide document support across attestation, translation, residency, Golden Visa, logistics and corporate workspaces on emirattest.com.
      </p>
      <div className="row mb">
        <button type="button" className={`btn sm ${!category ? '' : 'ghost'}`} onClick={() => setSp({})}>All</button>
        {cats.data?.categories.map((c) => (
          <button type="button" key={c.key} className={`btn sm ${category === c.key ? '' : 'ghost'}`} onClick={() => setSp({ category: c.key })}>{c[lang]}</button>
        ))}
        <input className="input" style={{ maxWidth: 260, marginInlineStart: 'auto' }} placeholder="Search services" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search services" />
      </div>
      <Loading state={svcs} />
      <div className="grid g3">
        {svcs.data?.services.map((s) => (
          <motion.div key={s.slug} whileHover={{ y: -3 }} transition={{ duration: 0.16 }}>
            <Link to={`/services/${s.slug}`} className="card link" style={{ height: '100%' }}>
              <div className="row between"><div className="icon-box"><Icon name={s.icon} /></div><PriceTag s={s} /></div>
              <h3>{pick(s, 'name')}</h3>
              <p className="small muted">{pick(s, 'summary')}</p>
              <div className="row gap-s">
                {s.regulated && <Badge kind="amber">Authorised partner required</Badge>}
                <Badge>{s.kind === 'info' ? 'Free guidance' : s.kind === 'booking' ? 'Booking' : s.kind === 'subscription' ? 'Subscription' : 'Managed case'}</Badge>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const PriceTag = ({ s }) => s.pricing_basis === 'free'
  ? <Badge kind="green">Free</Badge>
  : s.pricing_basis === 'partner'
    ? <Badge>Partner terms</Badge>
    : s.pricing_basis === 'custom'
      ? <Badge>Custom</Badge>
      : s.pricing_basis === 'actual_plus_coordination'
        ? <Badge>Actual cost + coordination</Badge>
        : <Badge kind="blue">{s.pricing_basis === 'scoped' ? 'from ' : ''}{money(s.base_fee_aed)}</Badge>;

export function ServiceDetail() {
  const { slug } = useParams();
  const nav = useNavigate();
  const { user } = useAuth();
  const { pick, lang } = useI18n();
  const r = useApi(`/api/public/services/${slug}`);
  if (r.loading || r.error) return <div className="wrap section"><Loading state={r} /></div>;
  const { service: s, route, estimate: e } = r.data;
  const start = () => nav(user ? `/app/new?service=${s.slug}` : '/login', { state: { from: `/app/new?service=${s.slug}` } });

  return (
    <div className="wrap section">
      <Link to="/services" className="small">← All services</Link>
      <div className="grid g2 mt split-wide-left" style={{ alignItems: 'start' }}>
        <div>
          <div className="icon-box"><Icon name={s.icon} /></div>
          <h1>{pick(s, 'name')}</h1>
          <p className="lead muted">{pick(s, 'summary')}</p>
          {s.eligibility_note && <Alert kind="warn">{s.eligibility_note}</Alert>}
          {s.regulated && <Alert kind="info">Delivered through an appropriately authorised arrangement. Full catalogue availability does not imply automatic approval of every applicant or route.</Alert>}
          <h3 className="mt2">What you will need</h3>
          <ul>{s.requirements.map((x) => <li key={x}>{x}</li>)}</ul>
          {route && (
            <>
              <h3 className="mt2">Route on file</h3>
              <Card className="flat">
                <div className="row between">
                  <b>{route.title_en}</b>
                  <Badge kind={route.freshness.stale ? 'amber' : 'green'}>Reviewed {fdate(route.reviewed_on)} (v{route.version})</Badge>
                </div>
                <div className="stages mt">
                  {route.stages.map((st) => (
                    <div key={st.id} className={`stage ${st.necessity === 'unnecessary_if_done' ? 'skip' : ''}`}>
                      <span className="n">{st.seq}</span>
                      <div>
                        <b>{lang === 'ar' && st.name_ar ? st.name_ar : st.name}</b>
                        <div className="tiny muted">
                          {st.owner === 'authority' ? 'Authority estimate' : 'Partner estimate'}
                          {st.necessity === 'conditional' ? ' · only if required' : ''}
                          {st.necessity === 'unnecessary_if_done' ? ' · not required on this route' : ''}
                        </div>
                      </div>
                      <span className="small muted">{st.max_days ? `${st.min_days}–${st.max_days} d` : '—'}</span>
                    </div>
                  ))}
                </div>
                <p className="tiny muted mt">
                  Sources: {route.source_urls.length ? route.source_urls.map((u) => <a key={u} href={u} target="_blank" rel="noreferrer">{new URL(u).hostname}</a>) : 'internal specialist guidance'} · No universal sequence is implied.
                </p>
              </Card>
            </>
          )}
        </div>
        <div>
          <Card>
            <h3>{e ? 'Indicative cost (ESTIMATE)' : 'Pricing'}</h3>
            {e ? (
              <>
                <table>
                  <tbody>
                    {e.lines.map((l) => (
                      <tr key={l.code}>
                        <td>{l.label}<div className="tiny muted">{l.basis}</div></td>
                        <td className="num"><Money v={l.amount} /></td>
                      </tr>
                    ))}
                    <tr><td>VAT 5% on Emirattest fees</td><td className="num"><Money v={e.vat} /></td></tr>
                    <tr><td><b>Estimated total</b></td><td className="num"><b><Money v={e.total} /></b></td></tr>
                  </tbody>
                </table>
                <p className="tiny muted mt">1 document. A reviewed quotation confirms the final price. 1. Fixed exact official authority fees (0% markup) + 2. emirattest.com platform charge; optional pickup &amp; delivery only on request.</p>
              </>
            ) : (
              <p className="muted">{s.pricing_basis === 'free' ? 'This guidance is free.' : s.pricing_basis === 'custom' ? 'Contracted usage — contact our team.' : 'Priced per scope in an approved quotation.'}</p>
            )}
            <div className="col mt">
              {s.kind === 'case' && <Btn onClick={start}>Start a request</Btn>}
              {s.kind === 'booking' && <Btn onClick={() => nav(user ? `/app/bookings?service=${s.slug}` : '/login', { state: { from: `/app/bookings?service=${s.slug}` } })}>Get supplier quotes</Btn>}
              {s.kind === 'subscription' && <Btn to="/business">See business plans</Btn>}
              <Btn kind="secondary" to={`/calculator?service=${s.slug}`}>Open fee calculator</Btn>
              <Btn kind="ghost" to="/whatsapp-demo">Ask on WhatsApp</Btn>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

export function Calculator() {
  const { t, pick } = useI18n();
  const [sp] = useSearchParams();
  const svcs = useApi('/api/public/services');
  const cfg = useApi('/api/public/config');
  const [includePickup, setIncludePickup] = useState(false);
  const [f, setF] = useState({ serviceSlug: sp.get('service') || 'educational-attestation', docCount: 1, pickupEmirate: 'Dubai', deliveryEmirate: 'Dubai', expedited: false, apostille: false, business: false });
  const [est, setEst] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    const body = {
      ...f,
      pickupEmirate: includePickup ? f.pickupEmirate : undefined,
      deliveryEmirate: includePickup ? (f.deliveryEmirate || f.pickupEmirate) : undefined,
    };
    post('/api/public/estimate', body).then((r) => { setEst(r.estimate); setErr(''); }).catch((e) => setErr(e.message));
  }, [f, includePickup]);

  const set = (k, v) => setF((x) => ({ ...x, [k]: v }));
  const priced = svcs.data?.services.filter((s) => s.kind === 'case' || s.kind === 'booking');
  const authLines = est?.lines.filter((l) => l.party === 'authority') || [];
  const platformLines = est?.lines.filter((l) => l.party === 'emirattest') || [];
  const courierLines = est?.lines.filter((l) => l.party === 'courier') || [];
  const authSum = authLines.reduce((s, l) => s + Number(l.amount || 0), 0);
  const minOneTwoTotal = est ? +(authSum + est.subtotal_fee + est.vat).toFixed(2) : 0;

  return (
    <div className="wrap section">
      <div className="editorial-banner-img" style={{ height: 220 }}>
        <img src="/images/corridor-embassy-stamps.webp" alt="Diplomatic embossing seal and archival folio on warm travertine stone" width="1600" height="900" loading="lazy" decoding="async" />
        <div className="editorial-banner-caption">
          <h1 style={{ color: '#fff', margin: '0 0 6px', fontSize: 'clamp(22px, 2.8vw, 34px)' }}>{t('calc_title')}</h1>
          <p style={{ color: '#CBD5E1', margin: 0, fontSize: 13.5 }}>1. Fixed exact government charges (0% markup) + 2. emirattest.com platform fee · 3. Optional pickup &amp; delivery only if needed</p>
        </div>
      </div>
      <Alert kind="warn"><b>{t('estimate').toUpperCase()}.</b> {t('calc_note')}</Alert>
      <div className="grid g2 split-wide-right" style={{ alignItems: 'start' }}>
        <Card>
          <Field label={t('service')}><Select value={f.serviceSlug} onChange={(e) => set('serviceSlug', e.target.value)}>{priced?.map((s) => <option key={s.slug} value={s.slug}>{pick(s, 'name')}</option>)}</Select></Field>
          <Field label={t('docs')}><Input type="number" min="1" max="50" value={f.docCount} onChange={(e) => set('docCount', Number(e.target.value))} /></Field>
          <label className="check"><input type="checkbox" checked={f.business} onChange={(e) => set('business', e.target.checked)} /><span>Business account (volume terms — AED 19 platform fee)</span></label>
          <label className="check"><input type="checkbox" checked={f.apostille} onChange={(e) => set('apostille', e.target.checked)} /><span>Hague Apostille destination (worldwide member states)<div className="hint">Applies only where the receiving country accepts an Apostille; bypasses the bilateral embassy stage.</div></span></label>
          <label className="check"><input type="checkbox" checked={f.expedited} onChange={(e) => set('expedited', e.target.checked)} /><span>{t('expedite')}<div className="hint">Prices extra coordination effort. It does not guarantee an authority decision.</div></span></label>
          <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--em-border)' }}>
            <label className="check">
              <input type="checkbox" checked={includePickup} onChange={(e) => setIncludePickup(e.target.checked)} />
              <span><b>3. Add optional pickup &amp; delivery</b><div className="hint">Only if you require doorstep collection. Leave unchecked for digital MOFA or Dubai desk drop-off (AED 0).</div></span>
            </label>
            {includePickup && (
              <div className="grid g2 mt">
                <Field label={t('pickup')}><Select value={f.pickupEmirate} onChange={(e) => set('pickupEmirate', e.target.value)}>{cfg.data?.emirates.map((x) => <option key={x}>{x}</option>)}</Select></Field>
                <Field label="Return to"><Select value={f.deliveryEmirate} onChange={(e) => set('deliveryEmirate', e.target.value)}>{cfg.data?.emirates.map((x) => <option key={x}>{x}</option>)}</Select></Field>
              </div>
            )}
          </div>
        </Card>
        <Card>
          {err && <Alert kind="bad">{err}</Alert>}
          {est ? (
            <>
              <div className="row between"><h3>{est.service.name_en}</h3><Badge kind="amber">MINIMUM ESTIMATE</Badge></div>
              <div className="tablewrap">
                <table>
                  <tbody>
                    <tr style={{ background: '#F8FAFC' }}><td colSpan={2}><b style={{ color: '#0F2544', fontSize: 12.5 }}>1. FIXED EXACT GOVERNMENT CHARGES (0% MARKUP)</b></td></tr>
                    {authLines.length > 0 ? authLines.map((l) => (
                      <tr key={l.code}><td>{l.label}<div className="tiny muted">Official receipt · {l.basis}</div></td><td className="num"><Money v={l.amount} /></td></tr>
                    )) : (
                      <tr><td>Official government fee<div className="tiny muted">No mandatory ministry stamp on this track</div></td><td className="num"><Money v={0} /></td></tr>
                    )}

                    <tr style={{ background: '#F0FDFA' }}><td colSpan={2}><b style={{ color: '#0B877D', fontSize: 12.5 }}>2. EMIRATTEST.COM PLATFORM CHARGE (+5% UAE VAT)</b></td></tr>
                    {platformLines.map((l) => (
                      <tr key={l.code}><td>{l.label}<div className="tiny muted">emirattest.com platform fee · {l.basis}</div></td><td className="num"><Money v={l.amount} /></td></tr>
                    ))}
                    <tr><td>UAE 5% VAT (applied strictly to platform charge)</td><td className="num"><Money v={est.vat} /></td></tr>
                    <tr style={{ background: '#F4F7FC' }}><td><b>Minimum Total (1 + 2 Highlighted)</b></td><td className="num"><b style={{ fontSize: 18, color: '#0F2544' }}><Money v={minOneTwoTotal} /></b></td></tr>

                    {includePickup && courierLines.length > 0 && (
                      <>
                        <tr><td colSpan={2}><span className="tiny muted" style={{ fontWeight: 700 }}>3. OPTIONAL PICKUP &amp; DELIVERY (CLIENT REQUESTED)</span></td></tr>
                        {courierLines.map((l) => (
                          <tr key={l.code}><td>{l.label}<div className="tiny muted">Optional courier pass-through</div></td><td className="num"><Money v={l.amount} /></td></tr>
                        ))}
                        <tr><td><b>Total (1 + 2 + Optional 3)</b></td><td className="num"><b><Money v={est.total} /></b></td></tr>
                      </>
                    )}
                  </tbody>
                </table>
              </div>
              {est.max_total_with_conditional > est.total && <p className="small muted mt">Up to <Money v={est.max_total_with_conditional} /> if conditional stages (for example embassy legalisation) apply to your route.</p>}
              {est.authority_estimate_days && <p className="small mt">Timing (authority estimates, not a commitment): <b>{est.authority_estimate_days.min}–{est.authority_estimate_days.max} days</b></p>}
              {est.route && <p className="tiny muted">Route: {est.route.title_en} · v{est.route.version} · reviewed {fdate(est.route.reviewed_on)} by {est.route.reviewer}{est.route.stale ? ' · ⚠ registry due for review' : ''}</p>}
              <details className="small mt"><summary>Assumptions and exclusions</summary><ul>{[...est.assumptions, ...est.exclusions].map((a) => <li key={a}>{a}</li>)}</ul></details>
              <div className="row mt"><Btn to={`/services/${est.service.slug}`} kind="ghost">Service details</Btn><Btn to={`/app/new?service=${est.service.slug}`}>Start this request</Btn></div>
            </>
          ) : <Spinner />}
        </Card>
      </div>
    </div>
  );
}

export function Requirements() {
  const { lang } = useI18n();
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get('q') || '');
  const [cat, setCat] = useState(params.get('category') || '');
  const r = useApi(`/api/public/routes${qs({ q, category: cat })}`);
  return (
    <div className="wrap section">
      <div className="editorial-banner-img" style={{ height: 210 }}>
        <img src="/images/diplomatic-corridor.webp" alt="UAE architectural office colonnade at golden hour" width="1600" height="900" loading="lazy" decoding="async" />
        <div className="editorial-banner-caption">
          <h1 style={{ color: '#fff', margin: '0 0 6px', fontSize: 'clamp(24px, 3vw, 36px)' }}>Requirements &amp; routes</h1>
          <p style={{ color: '#CBD5E1', margin: 0, fontSize: 13.5 }}>Free maintained UAE &amp; worldwide attestation registry with official authority schedules</p>
        </div>
      </div>
      <p className="sub muted">
        Free guidance from our maintained UAE &amp; worldwide route registry. Each route shows required, conditional and unnecessary stages, sources and last review date. Official digital services are always a legitimate direct option.
      </p>
      <div className="row mb">
        <input className="input" style={{ maxWidth: 320 }} placeholder="Search e.g. degree, marriage, invoice" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search routes" />
        <Select value={cat} onChange={(e) => setCat(e.target.value)} style={{ maxWidth: 220 }}>
          <option value="">All document types</option>
          {['educational', 'personal', 'commercial', 'translation', 'recognition', 'pro'].map((c) => <option key={c} value={c}>{c}</option>)}
        </Select>
      </div>
      <Loading state={r} />
      {!r.loading && !r.error && r.data?.routes.length === 0 && (
        <Empty>No published route matches these filters yet. Try a broader search or <Link to="/services">request a document review</Link>.</Empty>
      )}
      <div className="col">
        {r.data?.routes.map((rt) => (
          <Card key={rt.slug}>
            <div className="row between">
              <div>
                <h3 style={{ marginBottom: 2 }}>{lang === 'ar' && rt.title_ar ? rt.title_ar : rt.title_en}</h3>
                <div className="small muted">{rt.purpose} · issued: {rt.issuing_country} · use: {rt.use_destination}</div>
              </div>
              <div className="row">
                <Badge kind={rt.apostille_applicable ? 'blue' : ''}>{rt.apostille_applicable ? 'Worldwide Hague Apostille' : 'UAE Diplomatic Route'}</Badge>
                <Badge kind={rt.freshness.stale ? 'amber' : 'green'}>{rt.freshness.stale ? `Due for review (${rt.freshness.age_days}d)` : `Reviewed ${fdate(rt.reviewed_on)}`}</Badge>
              </div>
            </div>
            <p className="small mt">{rt.summary}</p>
            <div className="grid g2">
              <div>
                <h4>Stages</h4>
                <div className="stages">
                  {rt.stages.map((s) => (
                    <div key={s.id} className={`stage ${s.necessity === 'unnecessary_if_done' ? 'skip' : ''}`}>
                      <span className="n">{s.seq}</span>
                      <div>
                        <b>{lang === 'ar' && s.name_ar ? s.name_ar : s.name}</b>
                        <div className="tiny muted">{s.necessity.replace(/_/g, ' ')} · {s.owner}{s.note ? ` · ${s.note}` : ''}</div>
                      </div>
                      <span className="small muted">{s.max_days ? `${s.min_days}–${s.max_days}d` : ''}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4>Checklist (free)</h4>
                <ul>{rt.requirements.map((x) => <li key={x.id}>{x.label}</li>)}</ul>
                <h4>Sources</h4>
                <ul className="small">{rt.source_urls.length ? rt.source_urls.map((u) => <li key={u}><a href={u} target="_blank" rel="noreferrer">{u}</a></li>) : <li>Specialist guidance — no public source</li>}</ul>
                <div className="row">
                  <Btn to={`/calculator?service=${rt.doc_category === 'translation' ? 'legal-translation' : rt.doc_category === 'personal' ? 'personal-attestation' : rt.doc_category === 'commercial' ? 'commercial-attestation' : rt.doc_category === 'pro' ? 'document-clearing' : 'educational-attestation'}`} size="sm">Estimate cost</Btn>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function Business() {
  return (
    <>
      <section className="editorial-hero" style={{ minHeight: 420 }}>
        <img className="hero-photo" src="/images/business-hq-lounge.webp" alt="Luxury Dubai corporate document concierge lounge overlooking skyline" width="1600" height="900" decoding="async" />
        <div className="hero-shade" />
        <div className="wrap" style={{ paddingBlock: 68, position: 'relative' }}>
          <Badge kind="green">Emirattest Business &amp; Partner Network</Badge>
          <h1 className="mt" style={{ color: '#fff', maxWidth: 680 }}>Document operations your team can audit.</h1>
          <p className="lead" style={{ color: '#D8E7DF', maxWidth: 640 }}>
            Typing centres, HR teams, agencies, SMEs, vetted attestation providers and enterprises: bulk intake, role-based approvals, employee readiness with consent, purchase controls, consolidated billing and an API — unified inside emirattest.com.
          </p>
          <div className="pill-row">
            <Btn to="/register" size="lg">Create an organisation account</Btn>
            <Btn to="/calculator" kind="glass" size="lg">Calculate corporate volume rate</Btn>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="grid g3">
            {[
              ['users', 'Roles & segregation', 'Owners manage memberships; submitters create requests; approvers authorise spending; finance sees billing; HR sees employee readiness; auditors get read-only evidence.'],
              ['layers', 'Bulk case intake', 'CSV import with validation, multi-file upload, client references and duplicate checks. Bulk never bypasses consent, readiness review or price approval.'],
              ['check', 'Employee readiness', 'Invite employees by link; they consent per purpose and upload their own documents. HR sees missing items and blockers — never family files.'],
              ['coin', 'Purchasing & split-settlement controls', 'Approval limits, PO numbers, departments, cost centres, credit limits and CBUAE Circular 15/2021 compliant provider settlements.'],
              ['shield', '5-Gate Partner Vetting & Agency Protection', 'Client aliases, authorised branded requests, DET licence verification and agreed non-solicitation terms inside emirattest.com.'],
              ['server', 'Scoped API & Webhooks', 'Scoped API keys, HMAC-signed webhooks with retries and idempotent writes.'],
            ].map(([i, h, p]) => (
              <Card key={h}><div className="icon-box"><Icon name={i} /></div><h3>{h}</h3><p className="small muted">{p}</p></Card>
            ))}
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap">
          <h2>Pricing (planning policy, AED)</h2>
          <div className="tablewrap mt">
            <table>
              <thead><tr><th>Line</th><th>Basis</th><th className="num">Published Rate (AED)</th></tr></thead>
              <tbody>
                <tr><td>Business document coordination</td><td>Per standard packet (covers up to 5 docs) under volume terms</td><td className="num"><b>AED 19</b></td></tr>
                <tr><td>MOJ Certified Legal Translation (B2B)</td><td>Sworn Arabic ⇄ English per page</td><td className="num"><b>AED 24 / page</b></td></tr>
                <tr><td>Corporate HR &amp; Global Mobility Workspace</td><td>Monthly subscription (unlimited seats, CSV bulk intake &amp; API)</td><td className="num"><b>AED 249 / month</b></td></tr>
                <tr><td>Enterprise &amp; Partner API</td><td>Contracted SLA, dedicated runner desk &amp; custom integrations</td><td className="num">Custom agreement</td></tr>
              </tbody>
            </table>
          </div>
          <p className="small muted mt">Excludes separately identified exact official authority charges (0% markup), optional pickup &amp; delivery if requested, and applicable 5% UAE VAT strictly on platform fees. Cancelling never removes access to purchased completion evidence.</p>
        </div>
      </section>
    </>
  );
}

export function TrackPublic() {
  const [f, setF] = useState({ ref: '', phoneLast4: '' });
  const [res, setRes] = useState(null);
  const [err, setErr] = useState('');
  const [run, busy] = useAction();

  const go = async (e) => {
    e.preventDefault();
    setErr('');
    setRes(null);
    const r = await run(() => post('/api/public/track', f), { quiet: true }).catch(() => null);
    if (r) setRes(r);
    else setErr('No matching case. Check the reference and last 4 phone digits, or sign in.');
  };

  return (
    <div className="wrap section" style={{ maxWidth: 720 }}>
      <div className="editorial-banner-img" style={{ height: 200 }}>
        <img src="/images/handover-sealed-pouch.webp" alt="Tamper-evident sealed document handover in Dubai" width="1350" height="900" loading="lazy" decoding="async" style={{ objectPosition: 'center 35%' }} />
        <div className="editorial-banner-caption">
          <h1 style={{ color: '#fff', margin: '0 0 4px', fontSize: 28 }}>Track your case</h1>
          <p style={{ color: '#CBD5E1', margin: 0, fontSize: 13.5 }}>Real-time sealed custody timeline and next responsible owner</p>
        </div>
      </div>
      <p className="muted">Enter your case reference and the last four digits of your phone number. For full details — documents, custody, messages — sign in.</p>
      <Card>
        <form onSubmit={go}>
          <Field label="Case reference"><Input value={f.ref} onChange={(e) => setF({ ...f, ref: e.target.value })} placeholder="EMT-26-000123" required /></Field>
          <Field label="Last 4 digits of phone"><Input value={f.phoneLast4} onChange={(e) => setF({ ...f, phoneLast4: e.target.value })} maxLength={4} required /></Field>
          <Btn disabled={busy}>Check status</Btn>
        </form>
      </Card>
      {err && <Alert kind="bad">{err}</Alert>}
      {res && (
        <Card className="mt">
          <div className="row between"><h3>{res.ref}</h3><StatusBadge status={res.status} label={res.status_label} /></div>
          <KV items={[['Next action', res.next_action], ['Responsible', res.next_action_owner], ['Next update due', res.next_update_due], ['Target date', res.target_date], ['Timing outlook', res.plan_status?.replace('_', ' ')]]} />
          <p className="tiny muted mt">Public tracking shows status only. Never share your password or a UAE Pass one-time code with anyone.</p>
        </Card>
      )}
    </div>
  );
}

export function Trust() {
  return (
    <div className="wrap section" style={{ maxWidth: 920 }}>
      <div className="editorial-banner-img" style={{ height: 220 }}>
        <img src="/images/trust-vault.webp" alt="Matte obsidian and emerald archival security box on travertine stone" width="1200" height="800" loading="lazy" decoding="async" />
        <div className="editorial-banner-caption">
          <h1 style={{ color: '#fff', margin: '0 0 4px', fontSize: 'clamp(24px, 3vw, 34px)' }}>Trust, accountability &amp; UAE compliance</h1>
          <p style={{ color: '#CBD5E1', margin: 0, fontSize: 13.5 }}>DET Activity 8299003 (8299.85) framework · CBUAE Circular 15/2021 · UAE PDPL Decree-Law 45/2021</p>
        </div>
      </div>
      {[
        ['Who we are (Independent Private Facilitator)', 'emirattest.com is an independent private facilitator and service coordinator (DET Activity 8299003 / 8299.85 Documents Clearing Services framework). Official attestations, immigration decisions, licences, insurance cover and banking decisions remain exclusively with the responsible authorities or authorised providers. We never use government emblems, falcons, flags or implied endorsements.'],
        ['CBUAE Circular 15/2021 & Zero Hidden Markup', 'Authority and courier charges are separated as pass-through actual costs with 0% commission. Held milestone disbursements route via CBUAE-licensed split-payment PSP infrastructure. Every variation requires explicit approval before additional spend.'],
        ['UAE Digital Commerce Law (Decree-Law 14/2023)', 'Zero hidden card or digital payment surcharges, fully itemised quotes prior to commitment, clear refund reason and processing windows, and a named resolution path for every exception.'],
        ['UAE PDPL (Decree-Law 45/2021) & Security', 'Documents are stored privately with expiring signed URLs and immutable hash-chained audit logs. Storage, renewal reminders, partner referrals and marketing are separate opt-in toggles. You can export or request deletion anytime. We never ask for passwords or UAE Pass OTPs.'],
        ['AI & Human Accountability', 'OCR classifies documents and parses provisional fields strictly for human confirmation. Prices and routes come from verified maintained data — never invented by AI. Uncertain routes, mismatches and legal eligibility are routed to qualified people.'],
        ['5-Gate Provider Vetting & Sponsored Labelling', 'Every processor on emirattest.com passes trade-licence, UAE corporate bank, custody-SLA and live audit checks. Sponsored visibility is always explicitly labelled and never affects organic eligibility or ranking.'],
      ].map(([h, p]) => <Card key={h} className="mb"><h3>{h}</h3><p>{p}</p></Card>)}
      <Alert kind="info">
        <b>UAE Regulatory Transparency:</b> emirattest.com operates as an independent private facilitator under UAE statutory frameworks. Direct official government portals (mofa.gov.ae, icp.gov.ae, gdrfad.gov.ae) remain open to all applicants at any time. See our full{' '}
        <Link to="/legal/terms">Terms of Service</Link>, <Link to="/legal/privacy">UAE PDPL Privacy Policy</Link>, and <Link to="/legal/refund-policy">Refund Policy</Link>.
      </Alert>
    </div>
  );
}

export function Legal() {
  return <LegalSuite />;
}
