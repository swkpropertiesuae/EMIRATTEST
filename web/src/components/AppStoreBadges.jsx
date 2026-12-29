import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Check, CheckCircle2, Copy, Download, Globe2, Lock,
  ShieldCheck, Smartphone, Sparkles, X
} from 'lucide-react';
import { post } from '../api.js';
import { useAction, useToast } from '../ui.jsx';

export const ANDROID_APK_URL = '/downloads/emirattest-v2.0.0.apk';
export const ANDROID_APK_FILENAME = 'emirattest-v2.0.0.apk';
export const ANDROID_APK_VERSION = 'v2.0.0';
export const ANDROID_APK_SIZE = '1.59 MB';
export const ANDROID_APK_SHA256 = '85F0FD0DFF35A53C2A1B0F6F68C0F96272EF8D92976C784C8742D89B4CD47A48';

/* Authentic 4-Color Google Play Vector Icon */
export function PlayStoreIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3.6 2.3C3.22 2.7 3 3.31 3 4.1V19.9C3 20.69 3.22 21.3 3.6 21.7L3.7 21.79L13.15 12.34V12.11V11.88L3.7 2.43L3.6 2.3Z" fill="#00D2FF" />
      <path d="M16.3 15.49L13.15 12.34V12.11V11.88L16.3 8.73L16.37 8.77L20.1 10.89C21.16 11.49 21.16 12.48 20.1 13.09L16.37 15.21L16.3 15.49Z" fill="#FFCA28" />
      <path d="M16.37 15.21L13.15 12L3.6 21.55C3.95 21.92 4.53 21.97 5.19 21.6L16.37 15.21Z" fill="#FF3A44" />
      <path d="M16.37 8.77L5.19 2.38C4.53 2.01 3.95 2.06 3.6 2.43L13.15 11.98L16.37 8.77Z" fill="#00F076" />
    </svg>
  );
}

/* Crisp Apple / iStore Vector Icon */
export function AppleStoreIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.05 20.28C16.07 21.23 15 21.08 13.97 20.63C12.88 20.17 11.88 20.15 10.73 20.63C9.29 21.25 8.53 21.07 7.67 20.28C2.79 15.25 3.51 7.59 9.05 7.31C10.4 7.38 11.34 8.05 12.13 8.11C13.31 7.87 14.44 7.18 15.7 7.27C17.21 7.39 18.35 7.99 19.1 9.07C15.98 10.94 16.72 15.05 19.58 16.2C19.01 17.7 18.27 19.18 17.04 20.29L17.05 20.28ZM12.03 7.25C11.88 5.02 13.69 3.18 15.77 3C16.06 5.58 13.43 7.5 12.03 7.25Z" />
    </svg>
  );
}

/* ============================================================================
   STORE DOWNLOAD BADGE PAIR (Play Store -> Matching APK UI | iStore -> Coming Soon)
   ============================================================================ */
export function StoreDownloadBadges({ variant = 'dark', compact = false }) {
  const [modalMode, setModalMode] = useState(null); // null | 'android' | 'ios'

  return (
    <>
      <div className={`store-badges-row ${variant === 'light' ? 'on-light' : 'on-dark'} ${compact ? 'compact' : ''}`}>
        {/* GOOGLE PLAY -> DIRECT SIGNED APK IN MATCHING UI */}
        <motion.button
          type="button"
          className="store-badge-btn playstore"
          whileHover={{ y: -2, scale: 1.015 }}
          whileTap={{ scale: 0.985 }}
          onClick={() => setModalMode('android')}
          aria-label="Download emirattest Android APK (Google Play)"
        >
          <span className="store-badge-icon"><PlayStoreIcon size={compact ? 22 : 25} /></span>
          <span className="store-badge-copy">
            <small>DOWNLOAD ANDROID</small>
            <b>Google Play · APK</b>
          </span>
          <span className="store-badge-pill live">APK {ANDROID_APK_VERSION}</span>
        </motion.button>

        {/* APPLE APP STORE / iSTORE -> COMING SOON */}
        <motion.button
          type="button"
          className="store-badge-btn istore"
          whileHover={{ y: -2, scale: 1.015 }}
          whileTap={{ scale: 0.985 }}
          onClick={() => setModalMode('ios')}
          aria-label="emirattest on App Store / iStore — Coming Soon"
        >
          <span className="store-badge-icon"><AppleStoreIcon size={compact ? 22 : 25} /></span>
          <span className="store-badge-copy">
            <small>APP STORE · iOS</small>
            <b>iStore</b>
          </span>
          <span className="store-badge-pill soon">Coming Soon</span>
        </motion.button>
      </div>

      <StoreDownloadModal mode={modalMode} onSwitchMode={setModalMode} onClose={() => setModalMode(null)} />
    </>
  );
}

/* ============================================================================
   MATCHING CORPORATE APK DOWNLOAD & iSTORE COMING SOON MODAL
   ============================================================================ */
export function StoreDownloadModal({ mode, onSwitchMode, onClose }) {
  const toast = useToast();
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [iosContact, setIosContact] = useState('');
  const [runNotify, notifyBusy] = useAction();

  useEffect(() => {
    if (!mode) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, onClose]);

  const copyHash = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(ANDROID_APK_SHA256).then(() => {
        setCopied(true);
        toast('SHA-256 checksum copied.', 'good');
        setTimeout(() => setCopied(false), 2200);
      }).catch(() => {});
    }
  };

  const notifyIos = async (e) => {
    e.preventDefault();
    if (!iosContact.trim()) return toast('Enter your email or UAE WhatsApp number.', 'bad');
    const r = await runNotify(
      () => post('/api/public/callback', { name: 'iOS Waitlist', phone: iosContact.trim(), topic: 'Notify me when emirattest iOS App Store launches' }),
      { ok: 'You are on the iOS App Store launch alert list!' }
    );
    if (r) setIosContact('');
  };

  return (
    <AnimatePresence>
      {mode && (
        <motion.div
          className="modal-back"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
          style={{ zIndex: 145 }}
        >
          <motion.div
            className="apk-modal-card"
            role="dialog"
            aria-modal="true"
            aria-label={mode === 'android' ? 'Download emirattest Android APK' : 'emirattest iOS App Store Coming Soon'}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.18 }}
          >
            {/* Top 4-Color Brand Hairline */}
            <div className="apk-modal-ribbon" />

            {/* Matching Sovereign Navy -> Cerulean -> Emerald Header */}
            <div className="apk-modal-head">
              <div className="row gap-s" style={{ alignItems: 'center', flexWrap: 'nowrap' }}>
                <div className="apk-app-squircle">
                  <img src="/icons/icon-192.png" alt="emirattest app icon" width="44" height="44" />
                </div>
                <div>
                  <div className="row gap-s" style={{ alignItems: 'center' }}>
                    <b style={{ color: '#FFFFFF', fontSize: 18 }}>
                      {mode === 'android' ? 'emirattest for Android' : 'emirattest for iPhone & iPad'}
                    </b>
                    <span className={`apk-status-chip ${mode === 'android' ? 'live' : 'soon'}`}>
                      {mode === 'android' ? `Signed APK ${ANDROID_APK_VERSION}` : 'Coming Soon'}
                    </span>
                  </div>
                  <span style={{ fontSize: 12.5, color: '#BAE6FD' }}>
                    {mode === 'android'
                      ? 'Direct Signed Release APK · Android 8.0+ (API 26–35)'
                      : 'Apple App Store (iStore) release under review'}
                  </span>
                </div>
              </div>
              <button type="button" className="apk-close-btn" onClick={onClose} aria-label="Close">
                <X size={18} />
              </button>
            </div>

            {/* Mode Switcher Tabs (Play Store APK vs iStore Coming Soon) */}
            <div className="apk-mode-tabs">
              <button
                type="button"
                className={mode === 'android' ? 'active' : ''}
                onClick={() => onSwitchMode('android')}
              >
                <PlayStoreIcon size={16} /> Google Play · Direct APK
              </button>
              <button
                type="button"
                className={mode === 'ios' ? 'active' : ''}
                onClick={() => onSwitchMode('ios')}
              >
                <AppleStoreIcon size={16} /> iStore · Coming Soon
              </button>
            </div>

            {/* BODY: ANDROID APK DOWNLOAD UI */}
            {mode === 'android' ? (
              <div className="apk-modal-body">
                <div className="apk-specs-row">
                  <div className="apk-spec-pill cerulean">
                    <span>File Size</span>
                    <b>{ANDROID_APK_SIZE}</b>
                  </div>
                  <div className="apk-spec-pill emerald">
                    <span>Version</span>
                    <b>{ANDROID_APK_VERSION} (API 35)</b>
                  </div>
                  <div className="apk-spec-pill indigo">
                    <span>Package ID</span>
                    <b>com.emirattest.app</b>
                  </div>
                </div>

                {/* Big Primary Direct APK Download Button */}
                <a
                  href={ANDROID_APK_URL}
                  download={ANDROID_APK_FILENAME}
                  className="apk-primary-dl-btn"
                  onClick={() => {
                    setDownloaded(true);
                    toast('Downloading emirattest-v2.0.0.apk (1.59 MB)…', 'good');
                  }}
                >
                  <PlayStoreIcon size={22} />
                  <span>
                    <b>{downloaded ? 'Download Started — Tap Again if Needed' : `Download Android APK (${ANDROID_APK_SIZE})`}</b>
                    <small>{ANDROID_APK_FILENAME} · Direct official signed release</small>
                  </span>
                  <Download size={20} />
                </a>

                {/* Simple 3-Step Install Guide */}
                <div className="apk-install-steps">
                  <h4>Install on any Android phone in 30 seconds</h4>
                  <div className="apk-step-grid">
                    <div className="apk-step-box tone-1">
                      <span>01</span>
                      <b>Tap Download APK</b>
                      <p>Downloads the signed 1.59 MB official release directly from emirattest.com.</p>
                    </div>
                    <div className="apk-step-box tone-2">
                      <span>02</span>
                      <b>Open &amp; Tap Install</b>
                      <p>If Android prompts once, allow installs from your browser to continue.</p>
                    </div>
                    <div className="apk-step-box tone-3">
                      <span>03</span>
                      <b>Ready on Day 1</b>
                      <p>Real flags for 18 countries, 1 + 2 fee checker &amp; free 0-byte Safe Scan.</p>
                    </div>
                  </div>
                </div>

                {/* Verified SHA-256 Checksum Bar */}
                <div className="apk-verify-bar">
                  <div style={{ minWidth: 0 }}>
                    <div className="row gap-s" style={{ alignItems: 'center', marginBottom: 2 }}>
                      <ShieldCheck size={14} color="#0B877D" />
                      <b style={{ fontSize: 12, color: '#0F2544' }}>Verified Release SHA-256</b>
                    </div>
                    <code className="apk-hash-code">{ANDROID_APK_SHA256}</code>
                  </div>
                  <button type="button" className="apk-copy-btn" onClick={copyHash}>
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="row between" style={{ marginTop: 14, gap: 10 }}>
                  <button type="button" className="auth-text-back" onClick={onClose}>
                    <ArrowLeft size={14} /> Back to page
                  </button>
                  <Link to="/download-android" onClick={onClose} style={{ fontSize: 13, fontWeight: 700, color: '#0481C4' }}>
                    Open full download page →
                  </Link>
                </div>
              </div>
            ) : (
              /* BODY: iSTORE / iOS APP STORE COMING SOON */
              <div className="apk-modal-body">
                <div className="ios-soon-hero">
                  <span className="ios-soon-icon"><AppleStoreIcon size={30} /></span>
                  <h3>emirattest for iOS — Coming Soon to App Store</h3>
                  <p>
                    Our native iPhone &amp; iPad app is being finalized for the Apple App Store with Face ID, Live Activities, and zero-storage camera scan.
                  </p>
                </div>

                <div className="ios-pwa-tip">
                  <Sparkles size={17} color="#0481C4" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <b>Use emirattest like an app on iPhone today:</b> Open <b>emirattest.com</b> in Safari, tap the <b>Share</b> button, and choose <b>Add to Home Screen</b> — works immediately with full zero-storage Safe Scan &amp; real-flag tracking.
                  </div>
                </div>

                <form onSubmit={notifyIos} className="ios-notify-form">
                  <label htmlFor="ios-notify-input">Get notified the day iStore launches</label>
                  <div className="row gap-s" style={{ flexWrap: 'nowrap' }}>
                    <input
                      id="ios-notify-input"
                      className="input"
                      value={iosContact}
                      onChange={(e) => setIosContact(e.target.value)}
                      placeholder="Email or +971 5x xxx xxxx"
                      required
                    />
                    <button type="submit" className="ts-action-btn" disabled={notifyBusy} style={{ flexShrink: 0 }}>
                      <span>{notifyBusy ? 'Saving…' : 'Notify me'}</span>
                    </button>
                  </div>
                </form>

                <div className="row between" style={{ marginTop: 14, gap: 10 }}>
                  <button type="button" className="auth-text-back" onClick={onClose}>
                    <ArrowLeft size={14} /> Back to page
                  </button>
                  <button type="button" className="auth-text-back" style={{ color: '#0B877D' }} onClick={() => onSwitchMode('android')}>
                    Using Android? Download APK →
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ============================================================================
   DEDICATED /download-android PAGE (DIRECT LINKABLE MATCHING APK DOWNLOAD HUB)
   ============================================================================ */
export function AndroidApkDownloadPage() {
  const nav = useNavigate();
  const toast = useToast();
  const [copied, setCopied] = useState(false);

  const copyHash = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(ANDROID_APK_SHA256).then(() => {
        setCopied(true);
        toast('SHA-256 checksum copied.', 'good');
        setTimeout(() => setCopied(false), 2200);
      }).catch(() => {});
    }
  };

  return (
    <div className="wrap section" style={{ maxWidth: 960 }}>
      <div className="row between mb" style={{ alignItems: 'center' }}>
        <button
          type="button"
          className="auth-back-btn"
          onClick={() => (window.history.length > 1 ? nav(-1) : nav('/'))}
        >
          <ArrowLeft size={15} /> Back
        </button>
        <Link to="/mobile" style={{ fontSize: 13.5, fontWeight: 700, color: '#0481C4' }}>
          Try Interactive Web Safe Scan →
        </Link>
      </div>

      <div className="apk-page-shell">
        <div className="apk-modal-ribbon" />
        <div className="apk-page-grid">
          <div>
            <div className="row gap-s" style={{ alignItems: 'center', marginBottom: 14 }}>
              <div className="apk-app-squircle lg">
                <img src="/icons/icon-192.png" alt="emirattest app icon" width="54" height="54" />
              </div>
              <div>
                <span className="eyebrow colorful-eyebrow" style={{ marginBottom: 2 }}>OFFICIAL ANDROID APK · GOOGLE PLAY RELEASE</span>
                <h1 style={{ margin: 0, fontSize: 'clamp(1.6rem, 2.8vw, 2.3rem)', color: '#0F2544' }}>
                  Download emirattest for Android
                </h1>
              </div>
            </div>

            <p className="muted" style={{ fontSize: 15, lineHeight: 1.6, marginBottom: 20 }}>
              Built for Day-1 simplicity: tap real flags for 18 countries, check <b>1. Fixed exact government fees + 2. AED 39 platform fee</b>, scan certificates in zero-storage RAM (`0 bytes saved`), and track live UAE MOFA status.
            </p>

            <div className="apk-specs-row" style={{ marginBottom: 20 }}>
              <div className="apk-spec-pill cerulean"><span>Version</span><b>{ANDROID_APK_VERSION}</b></div>
              <div className="apk-spec-pill emerald"><span>APK Size</span><b>{ANDROID_APK_SIZE}</b></div>
              <div className="apk-spec-pill indigo"><span>Android</span><b>8.0 – 15 (API 35)</b></div>
            </div>

            <a
              href={ANDROID_APK_URL}
              download={ANDROID_APK_FILENAME}
              className="apk-primary-dl-btn"
              onClick={() => toast('Downloading emirattest-v2.0.0.apk (1.59 MB)…', 'good')}
            >
              <PlayStoreIcon size={24} />
              <span>
                <b>Download Signed APK ({ANDROID_APK_SIZE})</b>
                <small>{ANDROID_APK_FILENAME} · Zero ads · Zero certificate storage</small>
              </span>
              <Download size={22} />
            </a>

            <div className="apk-verify-bar" style={{ marginTop: 16 }}>
              <div style={{ minWidth: 0 }}>
                <div className="row gap-s" style={{ alignItems: 'center', marginBottom: 2 }}>
                  <ShieldCheck size={14} color="#0B877D" />
                  <b style={{ fontSize: 12, color: '#0F2544' }}>Signed Release SHA-256 Checksum</b>
                </div>
                <code className="apk-hash-code">{ANDROID_APK_SHA256}</code>
              </div>
              <button type="button" className="apk-copy-btn" onClick={copyHash}>
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          <div className="col" style={{ gap: 14 }}>
            <div className="apk-feature-panel">
              <h3 style={{ margin: '0 0 12px', fontSize: 17, color: '#0F2544' }}>Included in v2.0.0</h3>
              <ul className="equiv-list">
                <li><CheckCircle2 size={16} color="#0481C4" /> <span><b>Real Country Flags (18 Countries):</b> Tap India, UK, USA, Philippines, Pakistan, Germany &amp; UAE MOFA.</span></li>
                <li><CheckCircle2 size={16} color="#0B877D" /> <span><b>1 + 2 Minimum Fee Checker:</b> Fixed exact govt charges (0% markup) + AED 39 platform fee. Pickup strictly optional.</span></li>
                <li><CheckCircle2 size={16} color="#4F46E5" /> <span><b>Free Zero-Storage Safe Scan:</b> AES-256-GCM volatile RAM check (0 bytes written to phone or server).</span></li>
                <li><CheckCircle2 size={16} color="#D97706" /> <span><b>1-Tap Order Tracking &amp; Live Bilingual Chat:</b> Track cases, verify SHA-256 seals &amp; message Dubai Desk in EN/AR.</span></li>
              </ul>
            </div>

            <div className="ios-soon-inline">
              <div className="row gap-s" style={{ alignItems: 'center', marginBottom: 6 }}>
                <AppleStoreIcon size={20} />
                <b style={{ fontSize: 15, color: '#0F2544' }}>Apple App Store (iStore) — Coming Soon</b>
              </div>
              <p className="tiny muted" style={{ margin: 0, lineHeight: 1.55 }}>
                iPhone &amp; iPad native release is coming soon. On iOS Safari, tap <b>Share → Add to Home Screen</b> on <b>emirattest.com</b> to install the instant web app today.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
