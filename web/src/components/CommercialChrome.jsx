import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, CheckCircle2, Cookie, ShieldCheck, X } from 'lucide-react';
import { loadConsentPrefs, saveConsentPrefs } from '../pages/LegalSuite.jsx';
import { SpringToggle } from './ui21st.jsx';

const REGULATORY_NOTIFICATIONS = [
  {
    id: 'mofa-2026',
    title: 'UAE MOFA Digital Attestation (~2 hrs)',
    body: 'QR-enabled UAE certificates clear via UAE MOFA digital channels (AED 150 official fee · 0% markup).',
    to: '/command-center?tab=digital',
    tag: 'UAE MOFA',
  },
  {
    id: 'gv-2026',
    title: 'Golden Visa AED 2M Property NOC Update',
    body: 'Mortgaged UAE properties valued at AED 2,000,000+ qualify with a local UAE Bank NOC without foreign MOFA attestation.',
    to: '/services/golden-visa',
    tag: 'Residency',
  },
  {
    id: 'safe-scan',
    title: 'Private Zero-Storage Document Check',
    body: 'Scan certificates in volatile RAM (0 bytes retained) to review exact authority steps and compare transparent quotes.',
    to: '/mobile',
    tag: 'Privacy',
  },
  {
    id: 'worldwide-apostille',
    title: 'Worldwide Hague Apostille & Embassy Desk',
    body: 'Direct outbound and inbound document routing connecting the UAE with global diplomatic and Apostille jurisdictions.',
    to: '/requirements',
    tag: 'Global Desk',
  },
];

/* 1. Subtle Institutional Announcement Bar (Zero Marketing Hype) */
export function CommercialAnnouncementBar() {
  const [hidden, setHidden] = useState(() => {
    try { return sessionStorage.getItem('emt_ann_dismissed') === '1'; } catch { return false; }
  });
  if (hidden) return null;
  const dismiss = () => {
    setHidden(true);
    try { sessionStorage.setItem('emt_ann_dismissed', '1'); } catch { /* ignore */ }
  };

  return (
    <div
      role="region"
      aria-label="Service notice"
      style={{
        background: '#0F2544',
        color: '#E2E8F0',
        fontSize: 12,
        padding: '7px 16px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      <div className="wrap row between" style={{ gap: 12, flexWrap: 'nowrap' }}>
        <div className="row gap-s" style={{ flexWrap: 'wrap', alignItems: 'center' }}>
          <span
            style={{
              background: 'rgba(217, 138, 27, 0.2)',
              border: '1px solid rgba(245, 180, 56, 0.45)',
              color: '#FDE68A',
              fontWeight: 700,
              letterSpacing: '.05em',
              fontSize: 10.5,
              padding: '2px 8px',
              borderRadius: 999,
            }}
          >
            1 + 2 TRANSPARENT PRICING
          </span>
          <span style={{ color: '#E2E8F0' }}>
            1. Fixed exact govt fees (0% markup) + 2. emirattest.com platform charge AED 39 direct (AED 19 B2B) · MOJ translation AED 29/page ·{' '}
            <Link to="/calculator" style={{ color: '#5EEAD4', fontWeight: 700, textDecoration: 'underline' }}>
              Check minimum charge →
            </Link>
          </span>
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss notice"
          style={{ background: 'transparent', border: 0, color: '#94A3B8', cursor: 'pointer', padding: 4, display: 'inline-flex', flexShrink: 0 }}
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}

/* 2. Header Regulatory & Service Notification Center (Supports Controlled Single-Open Header State) */
export function PublicNotificationBell({ open: controlledOpen, onToggle }) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = typeof controlledOpen === 'boolean' ? controlledOpen : internalOpen;
  const setOpen = (next) => {
    const val = typeof next === 'function' ? next(open) : next;
    if (onToggle) onToggle(val);
    else setInternalOpen(val);
  };
  const [readIds, setReadIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem('emt_notif_read') || '[]'); } catch { return []; }
  });
  const ref = useRef(null);

  useEffect(() => {
    if (typeof controlledOpen === 'boolean') return undefined;
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setInternalOpen(false); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [controlledOpen]);

  const unread = REGULATORY_NOTIFICATIONS.filter((n) => !readIds.includes(n.id)).length;
  const markAllRead = () => {
    const allIds = REGULATORY_NOTIFICATIONS.map((n) => n.id);
    setReadIds(allIds);
    try { localStorage.setItem('emt_notif_read', JSON.stringify(allIds)); } catch { /* ignore */ }
  };

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        type="button"
        className="btn ghost sm"
        onClick={() => setOpen((v) => !v)}
        aria-label="UAE regulatory notifications"
        aria-expanded={open}
        style={{ position: 'relative', padding: '7px 9px' }}
      >
        <Bell size={16} />
        {unread > 0 && (
          <span
            style={{
              position: 'absolute',
              top: 2,
              right: 2,
              minWidth: 15,
              height: 15,
              borderRadius: 999,
              background: '#0D7377',
              color: '#fff',
              fontSize: 9.5,
              fontWeight: 700,
              display: 'grid',
              placeItems: 'center',
              padding: '0 3px',
            }}
          >
            {unread}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.14 }}
            style={{
              position: 'absolute',
              top: 'calc(100% + 10px)',
              insetInlineEnd: 0,
              width: 'min(360px, 92vw)',
              background: '#FFFFFF',
              border: '1px solid var(--em-border)',
              borderRadius: 12,
              boxShadow: '0 20px 48px rgba(15, 23, 42, 0.16)',
              zIndex: 140,
              overflow: 'hidden',
            }}
          >
            <div className="row between" style={{ padding: '12px 14px', borderBottom: '1px solid var(--em-border)', background: '#F8FAFC' }}>
              <b style={{ fontSize: 13 }}>UAE Regulatory &amp; Service Alerts</b>
              {unread > 0 ? (
                <button type="button" className="tiny" style={{ border: 0, background: 'transparent', color: '#0D7377', fontWeight: 700, cursor: 'pointer' }} onClick={markAllRead}>
                  Mark all read
                </button>
              ) : (
                <span className="tiny muted">Up to date</span>
              )}
            </div>
            <div style={{ maxHeight: 340, overflowY: 'auto' }}>
              {REGULATORY_NOTIFICATIONS.map((n) => {
                const isUnread = !readIds.includes(n.id);
                return (
                  <Link
                    key={n.id}
                    to={n.to}
                    onClick={() => {
                      if (isUnread) {
                        const next = [...readIds, n.id];
                        setReadIds(next);
                        try { localStorage.setItem('emt_notif_read', JSON.stringify(next)); } catch { /* ignore */ }
                      }
                      setOpen(false);
                    }}
                    style={{
                      display: 'block',
                      padding: '12px 14px',
                      borderBottom: '1px solid #F1F5F9',
                      textDecoration: 'none',
                      color: 'inherit',
                      background: isUnread ? '#F0FDFA' : '#FFFFFF',
                    }}
                  >
                    <div className="row between" style={{ marginBottom: 3 }}>
                      <b style={{ fontSize: 12.5, color: '#0F172A' }}>{n.title}</b>
                      <span className="badge green" style={{ fontSize: 10 }}>{n.tag}</span>
                    </div>
                    <p className="tiny muted" style={{ margin: 0, lineHeight: 1.5 }}>{n.body}</p>
                  </Link>
                );
              })}
            </div>
            <div className="row between" style={{ padding: '9px 14px', background: '#F8FAFC', fontSize: 11.5 }}>
              <Link to="/requirements" onClick={() => setOpen(false)} style={{ fontWeight: 700 }}>Route Registry →</Link>
              <Link to="/legal/disclaimer" onClick={() => setOpen(false)} className="muted">Compliance Notice</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* 3. UAE PDPL (Decree-Law 45/2021) Opt-In Cookie & Consent Banner */
export function PdplCookieBanner() {
  const [prefs, setPrefs] = useState(loadConsentPrefs);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const sync = (e) => setPrefs(e.detail || loadConsentPrefs());
    window.addEventListener('emt-consent-updated', sync);
    return () => window.removeEventListener('emt-consent-updated', sync);
  }, []);

  if (prefs.decided && !modalOpen) return null;

  const acceptAll = () => {
    setPrefs(saveConsentPrefs({ analytics: true, reminders: true, marketing: false }));
    setModalOpen(false);
  };
  const essentialOnly = () => {
    setPrefs(saveConsentPrefs({ analytics: false, reminders: false, marketing: false }));
    setModalOpen(false);
  };
  const saveCustom = () => {
    setPrefs(saveConsentPrefs(prefs));
    setModalOpen(false);
  };

  return (
    <>
      {!prefs.decided && !modalOpen && (
        <motion.div
          role="dialog"
          aria-label="UAE PDPL Cookie and Privacy Consent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="print-hide pdpl-cookie-box"
          style={{
            position: 'fixed',
            bottom: 18,
            insetInlineStart: 18,
            zIndex: 85,
            width: 'min(490px, calc(100vw - 36px))',
            background: '#0F172A',
            color: '#F1F5F9',
            border: '1px solid rgba(148, 163, 184, 0.24)',
            borderRadius: 12,
            padding: '16px 18px',
            boxShadow: '0 20px 50px rgba(15, 23, 42, 0.28)',
          }}
        >
          <div className="row between" style={{ marginBottom: 6 }}>
            <div className="row gap-s">
              <Cookie size={15} color="#5EEAD4" />
              <b style={{ fontSize: 13, color: '#FFFFFF' }}>Privacy &amp; Cookie Consent (UAE PDPL 45/2021)</b>
            </div>
          </div>
          <p className="tiny" style={{ color: '#CBD5E1', margin: '0 0 12px', lineHeight: 1.55 }}>
            Essential session cookies keep emirattest.com secure. Optional analytics and document expiry alerts remain off unless you opt in. Private document scans store 0 bytes.{' '}
            <Link to="/legal/privacy" style={{ color: '#5EEAD4', textDecoration: 'underline' }}>Privacy Policy</Link>
          </p>
          <div className="row gap-s" style={{ justifyContent: 'flex-end' }}>
            <button type="button" className="btn ghost-dark sm" onClick={() => setModalOpen(true)}>Preferences</button>
            <button type="button" className="btn ghost-dark sm" onClick={essentialOnly}>Essential Only</button>
            <button type="button" className="btn sm" onClick={acceptAll}>Accept Recommended</button>
          </div>
        </motion.div>
      )}

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="modal-back"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => e.target === e.currentTarget && setModalOpen(false)}
            style={{ zIndex: 140 }}
          >
            <motion.div
              className="modal"
              role="dialog"
              aria-modal="true"
              aria-label="Manage UAE PDPL Cookie Preferences"
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              style={{ width: 'min(520px, 100%)', padding: 24 }}
            >
              <div className="row between mb">
                <div className="row gap-s">
                  <ShieldCheck size={18} color="#0D7377" />
                  <b style={{ fontSize: 16 }}>UAE PDPL Consent Preferences</b>
                </div>
                <button type="button" className="btn ghost sm" onClick={() => setModalOpen(false)} aria-label="Close"><X size={15} /></button>
              </div>
              <div className="col" style={{ gap: 12 }}>
                <div className="card flat tint" style={{ padding: 12 }}>
                  <div className="row between">
                    <b style={{ fontSize: 13 }}>Essential Session &amp; Security</b>
                    <span className="badge green">Required</span>
                  </div>
                  <div className="tiny muted">Authentication, CSRF defence, Arabic/English toggle &amp; consent record.</div>
                </div>
                <div className="card flat" style={{ padding: 12 }}>
                  <SpringToggle checked={prefs.analytics} onChange={(v) => setPrefs((p) => ({ ...p, analytics: v }))} label="Performance & Route Reliability Analytics" hint="Measures page speed and estimator reliability without selling personal data." />
                </div>
                <div className="card flat" style={{ padding: 12 }}>
                  <SpringToggle checked={prefs.reminders} onChange={(v) => setPrefs((p) => ({ ...p, reminders: v }))} label="Regulatory & Validity Alerts" hint="Notifications for UAE authority updates and 90-day PCC validity windows." />
                </div>
                <div className="card flat" style={{ padding: 12 }}>
                  <SpringToggle checked={prefs.marketing} onChange={(v) => setPrefs((p) => ({ ...p, marketing: v }))} label="Corporate & Service Communications" hint="Optional opt-in only. Unsubscribe at any time." />
                </div>
              </div>
              <div className="row between mt2">
                <Link to="/legal/cookies" onClick={() => setModalOpen(false)} className="tiny">Full Cookie Notice</Link>
                <div className="row gap-s">
                  <button type="button" className="btn ghost sm" onClick={essentialOnly}>Essential Only</button>
                  <button type="button" className="btn sm" onClick={saveCustom}><CheckCircle2 size={14} /> Save</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
