import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, BadgeCheck, Check, ChevronLeft, ChevronRight,
  Clock, FileCheck2, Fingerprint, Globe2, Lock, Pause, Play, QrCode,
  ScanLine, Stamp
} from 'lucide-react';
import { COUNTRY_CORRIDORS, CorridorFlagPair, CountryFlag } from './CompetitorPlus.jsx';

/* ============================================================================
   0. SITE-WIDE VISIBLE FLOATING GRADIENT CANVAS (100% CONSISTENT ACROSS ALL PAGES)
   ============================================================================ */
export function SiteFloatingGradients() {
  return (
    <div className="site-floating-gradients" aria-hidden="true">
      <span className="site-grad-orb orb-cerulean" />
      <span className="site-grad-orb orb-teal" />
      <span className="site-grad-orb orb-gold" />
      <span className="site-grad-orb orb-cobalt" />
    </div>
  );
}

export function FloatingGradientBackdrop({ variant = 'navy' }) {
  return (
    <div className={`ambient-float-layer variant-${variant}`} aria-hidden="true">
      <span className="ambient-orb orb-a" />
      <span className="ambient-orb orb-b" />
      <span className="ambient-orb orb-c" />
    </div>
  );
}

/* ============================================================================
   1. BESPOKE ANIMATED CONSULAR HERO STAGE (VISUAL-FIRST · ZERO CLUTTER)
   ============================================================================ */
const HERO_SCENARIOS = [
  {
    id: 'india-delhi',
    code: 'in',
    destCode: 'ae',
    tabLabel: 'India → UAE',
    docTitle: 'University Degree',
    docSubtitle: 'MOHRE Work Visa · Delhi Unified',
    serial: 'IND-DEL-8419',
    timeline: '5–8 days',
    govtAed: 'AED 350',
    platformAed: 'AED 39',
    routeSlug: 'educational-attestation',
    modeLabel: 'DELHI UNIFIED',
    stamps: [
      { id: 'notary', label: 'Notary', tone: 'cerulean' },
      { id: 'sdm', label: 'SDM Delhi', tone: 'indigo' },
      { id: 'mea', label: 'MEA India', tone: 'amber' },
      { id: 'mofa', label: 'Embassy + MOFA', tone: 'emerald' },
    ],
    sealBadge: 'UAE MOFA',
    hash: 'sha256:9f4a·8c2e',
  },
  {
    id: 'uae-digital',
    code: 'ae',
    destCode: 'ae',
    tabLabel: 'UAE MOFA',
    docTitle: 'Digital PCC & Birth',
    docSubtitle: 'Paperless Electronic MOFA QR',
    serial: 'UAE-DIG-3094',
    timeline: '~2 hrs',
    govtAed: 'AED 150',
    platformAed: 'AED 39',
    routeSlug: 'personal-attestation',
    modeLabel: 'PAPERLESS QR',
    stamps: [
      { id: 'ram', label: '0 B Scan', tone: 'cerulean' },
      { id: 'rule', label: 'PDF Valid', tone: 'indigo' },
      { id: 'pay', label: 'AED 150 Exact', tone: 'amber' },
      { id: 'qr', label: 'MOFA e-QR', tone: 'emerald' },
    ],
    sealBadge: 'DIGITAL QR',
    hash: 'sha256:3c7d·19e4',
  },
  {
    id: 'uk-london',
    code: 'gb',
    destCode: 'ae',
    tabLabel: 'UK → UAE',
    docTitle: 'UK Marriage & Degree',
    docSubtitle: 'FCDO + London Unified',
    serial: 'GBR-LDN-6120',
    timeline: '6–10 days',
    govtAed: 'AED 316',
    platformAed: 'AED 39',
    routeSlug: 'personal-attestation',
    modeLabel: 'LONDON UNIFIED',
    stamps: [
      { id: 'sol', label: 'Solicitor', tone: 'cerulean' },
      { id: 'fcdo', label: 'UK FCDO', tone: 'indigo' },
      { id: 'emb', label: 'UAE Embassy', tone: 'amber' },
      { id: 'mofa-uk', label: 'UAE MOFA', tone: 'emerald' },
    ],
    sealBadge: 'ATTESTED',
    hash: 'sha256:6b2e·50d1',
  },
  {
    id: 'corp-poa',
    code: 'ae',
    destCode: 'ap',
    tabLabel: 'Corp POA',
    docTitle: 'Commercial POA',
    docSubtitle: 'MOJ Arabic + MOFA Tariff',
    serial: 'UAE-POA-1182',
    timeline: '1–3 days',
    govtAed: 'AED 2,000',
    platformAed: 'AED 39',
    routeSlug: 'commercial-attestation',
    modeLabel: 'CORPORATE',
    stamps: [
      { id: 'moj', label: 'MOJ 29/pg', tone: 'cerulean' },
      { id: 'notary-ae', label: 'Notary', tone: 'indigo' },
      { id: 'chamber', label: 'eDAS / Trade', tone: 'amber' },
      { id: 'mofa-c', label: 'MOFA Corp', tone: 'emerald' },
    ],
    sealBadge: 'VERIFIED',
    hash: 'sha256:e41b·92c7',
  },
];

export function ConsularHeroStage({ ar = false, onCinema = false }) {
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
    }, 6200);
    return () => clearInterval(timer);
  }, [prefersReduced, paused, inView]);

  const item = HERO_SCENARIOS[activeIdx];

  return (
    <motion.div
      ref={stageRef}
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
      className={`consular-stage-shell ${onCinema ? 'on-cinema' : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      aria-label={ar ? 'مسار تصديق الشهادات الحي' : 'Live animated certificate attestation preview'}
    >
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
        >
          {paused ? <Play size={12} /> : <Pause size={12} />}
        </button>
      </div>

      <div className="consular-folio-frame">
        <svg className="consular-guilloche-bg" viewBox="0 0 480 260" fill="none" aria-hidden="true">
          <defs>
            <pattern id="em-ledger-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(4,129,196,0.065)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="480" height="260" fill="url(#em-ledger-grid)" />
          <path d="M16 32 V16 H32 M448 16 H464 V32 M16 228 V244 H32 M448 244 H464 V228" stroke="rgba(15,37,68,0.16)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>

        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="consular-folio-content"
          >
            <div className="consular-folio-head">
              <div className="consular-folio-corridor">
                <CorridorFlagPair originCode={item.code} destCode={item.destCode} size="xs" />
                <span className="consular-mode-tag">{item.modeLabel}</span>
              </div>
              <span className="consular-zero-ram">
                <Lock size={11} /> 0 B Stored
              </span>
            </div>

            <div className="consular-cert-sheet">
              {!prefersReduced && inView && (
                <motion.div
                  key={`scan-${item.id}`}
                  className="consular-scan-beam"
                  aria-hidden="true"
                  initial={{ y: 0, opacity: 0 }}
                  animate={{ y: [4, 92, 4], opacity: [0, 0.9, 0.9, 0] }}
                  transition={{ duration: 3.4, ease: [0.16, 1, 0.3, 1], repeat: Infinity, repeatDelay: 2.0 }}
                />
              )}
              <div className="consular-cert-meta">
                <span className="consular-cert-serial">{item.serial}</span>
                <h3>{item.docTitle}</h3>
                <p>{item.docSubtitle}</p>
                <div className="consular-cert-lines" aria-hidden="true">
                  <span style={{ width: '82%' }} />
                  <span style={{ width: '58%' }} />
                </div>
              </div>

              <motion.div
                className="consular-emboss-seal"
                initial={prefersReduced ? { opacity: 1, scale: 1, rotate: -6 } : { opacity: 0, scale: 1.36, rotate: -18 }}
                animate={{ opacity: 1, scale: 1, rotate: -6 }}
                transition={{ duration: 0.42, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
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

            <div className="consular-stamp-track" aria-label="Attestation stages">
              {item.stamps.map((st, sIdx) => (
                <motion.div
                  key={st.id}
                  className={`consular-stamp-node tone-${st.tone}`}
                  initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: 0.06 + sIdx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="consular-stamp-dot">
                    <Check size={11} strokeWidth={3} />
                  </div>
                  <b>{st.label}</b>
                </motion.div>
              ))}
            </div>

            <div className="consular-receipt-bar">
              <div className="consular-receipt-cols">
                <div className="consular-receipt-item">
                  <span>1. Govt</span>
                  <b>{item.govtAed}</b>
                </div>
                <div className="consular-receipt-plus" aria-hidden="true">+</div>
                <div className="consular-receipt-item accent">
                  <span>2. Fee</span>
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
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

/* ============================================================================
   1B. CONTINUOUS MULTI-VIDEO UHD DUBAI CINEMA REEL (5 ROYALTY-FREE SCENES)
       Dual-deck double-buffered crossfade engine: zero black frames, zero stall,
       Pexels Free Commercial License (#35046256, #35972202, #5519941, #20242129, #8814711)
   ============================================================================ */
const CINEMA_REEL = [
  {
    id: 'future-museum',
    label: 'Museum of the Future',
    src: '/video/hero-dubai-uhd.mp4',
    poster: '/video/hero-dubai-poster.jpg',
    objectPosition: 'center 44%',
  },
  {
    id: 'downtown-burj',
    label: 'Downtown Dubai',
    src: '/video/hero-reel-02-burj.mp4',
    poster: '/video/hero-reel-02-burj.jpg',
    objectPosition: 'center 42%',
  },
  {
    id: 'consular-signing',
    label: 'Consular Signing',
    src: '/video/hero-reel-03-signing.mp4',
    poster: '/video/hero-reel-03-signing.jpg',
    objectPosition: 'center 50%',
  },
  {
    id: 'dubai-twilight',
    label: 'Dubai Skyline',
    src: '/video/hero-reel-04-twilight.mp4',
    poster: '/video/hero-reel-04-twilight.jpg',
    objectPosition: 'center 46%',
  },
  {
    id: 'custody-handover',
    label: 'Custody Handover',
    src: '/video/hero-reel-05-dossier.mp4',
    poster: '/video/hero-reel-05-dossier.jpg',
    objectPosition: 'center 48%',
  },
];

const REEL_SCENE_MS = 7600;
const REEL_FADE_MS = 1150;

export function CinemaHeroVideoBackdrop({ paused, onTogglePause }) {
  const prefersReduced = useReducedMotion();
  const effectivePaused = Boolean(paused || prefersReduced);

  const deckRefs = [useRef(null), useRef(null)];
  const [activeSlot, setActiveSlot] = useState(0);
  const [slotClips, setSlotClips] = useState([0, 1]);
  const [currentClip, setCurrentClip] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);

  const activeSlotRef = useRef(0);
  const slotClipsRef = useRef([0, 1]);
  const currentClipRef = useRef(0);
  const transitioningRef = useRef(false);
  const timerRef = useRef(null);
  const cleanupTimerRef = useRef(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (timerRef.current) clearTimeout(timerRef.current);
      if (cleanupTimerRef.current) clearTimeout(cleanupTimerRef.current);
    };
  }, []);

  const [deckPreloadReady, setDeckPreloadReady] = useState(false);

  const switchToClip = (rawIdx) => {
    const targetIdx = ((rawIdx % CINEMA_REEL.length) + CINEMA_REEL.length) % CINEMA_REEL.length;
    if (transitioningRef.current && targetIdx === currentClipRef.current) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    if (cleanupTimerRef.current) clearTimeout(cleanupTimerRef.current);

    transitioningRef.current = true;
    const outgoingSlot = activeSlotRef.current;
    const incomingSlot = 1 - outgoingSlot;
    const incomingEl = deckRefs[incomingSlot].current;
    const outgoingEl = deckRefs[outgoingSlot].current;
    const clip = CINEMA_REEL[targetIdx];

    if (slotClipsRef.current[incomingSlot] !== targetIdx) {
      const nextSlots = [...slotClipsRef.current];
      nextSlots[incomingSlot] = targetIdx;
      slotClipsRef.current = nextSlots;
      setSlotClips(nextSlots);
      if (incomingEl && incomingEl.getAttribute('src') !== clip.src) {
        incomingEl.setAttribute('poster', clip.poster);
        incomingEl.setAttribute('src', clip.src);
        incomingEl.preload = 'auto';
        incomingEl.load();
      }
    }

    let committed = false;
    let fallbackTimer = null;

    const commitSwap = () => {
      if (committed || !mountedRef.current) return;
      committed = true;
      if (fallbackTimer) clearTimeout(fallbackTimer);
      if (incomingEl) {
        incomingEl.removeEventListener('canplay', commitSwap);
        incomingEl.removeEventListener('loadeddata', commitSwap);
        incomingEl.muted = true;
        if (!effectivePaused) {
          const p2 = incomingEl.play();
          if (p2 && typeof p2.catch === 'function') p2.catch(() => {});
        }
      }

      activeSlotRef.current = incomingSlot;
      currentClipRef.current = targetIdx;
      setActiveSlot(incomingSlot);
      setCurrentClip(targetIdx);
      setCycleKey((k) => k + 1);

      // Keep outgoing video playing smoothly during the crossfade, then pause & preload upcoming clip
      cleanupTimerRef.current = setTimeout(() => {
        if (!mountedRef.current) return;
        const preloadIdx = (targetIdx + 1) % CINEMA_REEL.length;
        const nextSlots = [...slotClipsRef.current];
        nextSlots[outgoingSlot] = preloadIdx;
        slotClipsRef.current = nextSlots;
        setSlotClips(nextSlots);

        if (outgoingEl) {
          outgoingEl.pause();
          const up = CINEMA_REEL[preloadIdx];
          if (outgoingEl.getAttribute('src') !== up.src) {
            outgoingEl.setAttribute('poster', up.poster);
            outgoingEl.setAttribute('src', up.src);
            outgoingEl.preload = 'auto';
            outgoingEl.load();
          }
        }
        transitioningRef.current = false;
      }, REEL_FADE_MS + 120);
    };

    if (incomingEl) {
      try { incomingEl.currentTime = 0; } catch {}
      incomingEl.muted = true;
      if (incomingEl.readyState >= 2) {
        commitSwap();
      } else {
        if (!effectivePaused) {
          const p = incomingEl.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
        incomingEl.addEventListener('canplay', commitSwap, { once: true });
        incomingEl.addEventListener('loadeddata', commitSwap, { once: true });
        fallbackTimer = setTimeout(commitSwap, 480);
      }
    } else {
      commitSwap();
    }
  };

  // Sync play/pause state on active deck + continuous cadence timer
  useEffect(() => {
    const activeEl = deckRefs[activeSlotRef.current].current;
    const standbyEl = deckRefs[1 - activeSlotRef.current].current;
    if (timerRef.current) clearTimeout(timerRef.current);

    if (effectivePaused) {
      if (activeEl) activeEl.pause();
      if (standbyEl) standbyEl.pause();
      return undefined;
    }

    if (activeEl) {
      activeEl.muted = true;
      const p = activeEl.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }

    timerRef.current = setTimeout(() => {
      if (!transitioningRef.current) {
        switchToClip((currentClipRef.current + 1) % CINEMA_REEL.length);
      }
    }, REEL_SCENE_MS);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [effectivePaused, currentClip, cycleKey]);

  // Resume smoothly when returning to the browser tab
  useEffect(() => {
    const onVis = () => {
      if (document.hidden || effectivePaused) return;
      const activeEl = deckRefs[activeSlotRef.current].current;
      if (activeEl && activeEl.paused) {
        const p = activeEl.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [effectivePaused]);

  const handleDeckTimeUpdate = (slotIdx, e) => {
    if (effectivePaused || slotIdx !== activeSlotRef.current || transitioningRef.current) return;
    const v = e.currentTarget;
    if (Number.isFinite(v.duration) && v.duration > 3 && v.duration - v.currentTime <= 1.2) {
      switchToClip((currentClipRef.current + 1) % CINEMA_REEL.length);
    }
  };

  const handleDeckEndedOrError = (slotIdx) => {
    if (effectivePaused || slotIdx !== activeSlotRef.current || transitioningRef.current) return;
    switchToClip((currentClipRef.current + 1) % CINEMA_REEL.length);
  };

  const activeMeta = CINEMA_REEL[currentClip];

  return (
    <>
      <div className="cinema-video-layer" aria-hidden="true">
        {[0, 1].map((slotIdx) => {
          const clip = CINEMA_REEL[slotClips[slotIdx]];
          const isActive = activeSlot === slotIdx;
          return (
            <video
              key={slotIdx}
              ref={deckRefs[slotIdx]}
              data-reel-slot={slotIdx}
              data-reel-clip={clip.id}
              data-reel-active={isActive ? 'true' : 'false'}
              className={`cinema-video-el ${isActive ? 'is-active' : 'is-standby'} ${effectivePaused ? 'is-paused' : ''}`}
              style={{ objectPosition: clip.objectPosition }}
              src={clip.src}
              poster={clip.poster}
              autoPlay={isActive && !effectivePaused}
              muted
              playsInline
              preload={slotIdx === 0 || deckPreloadReady ? 'auto' : 'metadata'}
              onPlaying={() => { if (!deckPreloadReady) setDeckPreloadReady(true); }}
              onTimeUpdate={(e) => handleDeckTimeUpdate(slotIdx, e)}
              onEnded={() => handleDeckEndedOrError(slotIdx)}
              onError={() => handleDeckEndedOrError(slotIdx)}
            />
          );
        })}
        <div className="cinema-video-scrim" />
        <div className="cinema-ambient-glow" />
      </div>

      <div className="cinema-reel-dock" role="region" aria-label="Background Dubai film reel controls">
        <div className="cinema-reel-bars" role="tablist" aria-label="Select hero video scene">
          {CINEMA_REEL.map((scene, idx) => {
            const isCurr = idx === currentClip;
            const isDone = idx < currentClip;
            return (
              <button
                key={scene.id}
                type="button"
                role="tab"
                aria-selected={isCurr}
                aria-label={`Play scene ${idx + 1}: ${scene.label}`}
                className={`cinema-reel-bar ${isCurr ? 'is-current' : ''} ${isDone ? 'is-done' : ''}`}
                onClick={() => switchToClip(idx)}
              >
                {isCurr && (
                  <span
                    key={`${idx}-${cycleKey}`}
                    className={`cinema-reel-bar-fill ${effectivePaused ? 'is-paused' : ''}`}
                    style={{ animationDuration: `${REEL_SCENE_MS}ms` }}
                  />
                )}
              </button>
            );
          })}
        </div>
        <span className="cinema-reel-label">
          0{currentClip + 1}/0{CINEMA_REEL.length} · {activeMeta.label}
        </span>
        <button
          type="button"
          className="cinema-reel-icon-btn"
          onClick={() => switchToClip((currentClip + 1) % CINEMA_REEL.length)}
          aria-label="Next Dubai scene"
          title="Next scene"
        >
          <ChevronRight size={13} />
        </button>
        <button
          type="button"
          className="cinema-reel-icon-btn"
          onClick={onTogglePause}
          aria-label={effectivePaused ? 'Play background video reel' : 'Pause background video reel'}
          title={effectivePaused ? 'Play reel' : 'Pause reel'}
        >
          {effectivePaused ? <Play size={12} /> : <Pause size={12} />}
        </button>
      </div>
    </>
  );
}

/* ============================================================================
   2. ULTRA-CLEAN SINGLE-RIBBON SLOW MARQUEE (ZERO CLUTTER · DAYLIGHT FROST)
      Mixes real country flags + neutral architectural submission-authority chips.
   ============================================================================ */
function DepartmentCrest({ glyph, color }) {
  return (
    <svg viewBox="0 0 28 28" className="dept-crest-mini" aria-hidden="true">
      <rect x="1" y="1" width="26" height="26" rx="7" fill={`${color}16`} stroke={`${color}48`} strokeWidth="1.2" />
      {glyph === 'arch' && (
        <g stroke={color} strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 20 H21 M9 20 V13 M14 20 V11.5 M19 20 V13 M7 12 L14 8 L21 12" />
        </g>
      )}
      {glyph === 'scales' && (
        <g stroke={color} strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 7 V20 M10 20 H18 M8.5 10.5 H19.5 M8.5 10.5 L6.5 15 H10.5 Z M19.5 10.5 L17.5 15 H21.5 Z" />
        </g>
      )}
      {glyph === 'cap' && (
        <g stroke={color} strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6.5 12 L14 8 L21.5 12 L14 16 Z M9.5 14 V18.2 C9.5 19.5 18.5 19.5 18.5 18.2 V14" />
        </g>
      )}
      {glyph === 'shield' && (
        <g stroke={color} strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 7.5 L20 10 V14.8 C20 18.2 17.5 20.5 14 21.5 C10.5 20.5 8 18.2 8 14.8 V10 Z" />
          <path d="M11.3 14.6 L13.2 16.5 L17 12.5" />
        </g>
      )}
      {glyph === 'globe' && (
        <g stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="14" cy="14" r="6.8" />
          <ellipse cx="14" cy="14" rx="3.2" ry="6.8" />
          <path d="M7.5 14 H20.5" />
        </g>
      )}
      {glyph === 'stamp' && (
        <g stroke={color} strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="14" cy="14" r="6.8" strokeDasharray="2.5 2" />
          <path d="M11.3 14.3 L13.2 16.2 L17 12.2" />
        </g>
      )}
    </svg>
  );
}

const SIMPLE_MARQUEE_ITEMS = [
  { type: 'dept', label: 'UAE MOFA', glyph: 'arch', color: '#0481C4', to: '/services/personal-attestation' },
  { type: 'country', code: 'IN', label: 'India' },
  { type: 'dept', label: 'UAE MOJ', glyph: 'scales', color: '#0B877D', to: '/services/legal-translation' },
  { type: 'country', code: 'GB', label: 'UK' },
  { type: 'dept', label: 'MOHESR', glyph: 'cap', color: '#4F46E5', to: '/countries#mohesr' },
  { type: 'country', code: 'US', label: 'USA' },
  { type: 'dept', label: 'MOHRE', glyph: 'shield', color: '#0284C7', to: '/services/educational-attestation' },
  { type: 'country', code: 'PH', label: 'Philippines' },
  { type: 'dept', label: 'ICP · GDRFA', glyph: 'shield', color: '#0F766E', to: '/services/personal-attestation' },
  { type: 'country', code: 'PK', label: 'Pakistan' },
  { type: 'dept', label: 'MEA India', glyph: 'stamp', color: '#D97706', to: '/countries?code=IN' },
  { type: 'country', code: 'CA', label: 'Canada' },
  { type: 'dept', label: 'UK FCDO', glyph: 'arch', color: '#1D4ED8', to: '/countries?code=GB' },
  { type: 'country', code: 'AU', label: 'Australia' },
  { type: 'country', code: 'DE', label: 'Germany' },
  { type: 'country', code: 'FR', label: 'France' },
  { type: 'country', code: 'SG', label: 'Singapore' },
  { type: 'country', code: 'EG', label: 'Egypt' },
  { type: 'dept', label: 'Hague Apostille', glyph: 'globe', color: '#4338CA', to: '/countries' },
  { type: 'country', code: 'AE', label: 'UAE' },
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
    <section className="clean-marquee-band" aria-label="Supported countries and submission authorities">
      <div className="marquee-viewport">
        <div className="marquee-track track-slow">
          {[0, 1].map((dup) => (
            <div key={dup} className="marquee-group clean-gap" aria-hidden={dup === 1}>
              {SIMPLE_MARQUEE_ITEMS.map((item) => {
                if (item.type === 'dept') {
                  return (
                    <Link
                      key={`${dup}-d-${item.label}`}
                      to={item.to}
                      tabIndex={dup === 1 ? -1 : 0}
                      className="clean-marquee-pill dept"
                      title={`${item.label} — filing authority (independent private facilitator)`}
                    >
                      <DepartmentCrest glyph={item.glyph} color={item.color} />
                      <span>{item.label}</span>
                    </Link>
                  );
                }
                return (
                  <button
                    key={`${dup}-c-${item.code}`}
                    type="button"
                    tabIndex={dup === 1 ? -1 : 0}
                    className="clean-marquee-pill country"
                    onClick={() => handleCountryClick(item.code)}
                  >
                    <CountryFlag code={item.code} name={item.label} size="xs" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <p className="clean-marquee-note">
        Filing authorities &amp; 18 corridors · Independent private facilitator (DET 8299003 / 8299.85, no official government emblem used)
      </p>
    </section>
  );
}

/* ============================================================================
   3. LIVE ANIMATED VISUAL WORKFLOW DIAGRAM (MINIMAL WORDS · SCHEMATIC FIRST)
   ============================================================================ */
const PIPELINE_STAGES = [
  {
    num: '01',
    id: 'route',
    tone: 'cerulean',
    title: 'Select Country',
    metric: '1 + 2 Split · 0% Markup',
    ctaLabel: 'Fee Calculator',
    ctaTo: '/calculator',
    icon: Globe2,
  },
  {
    num: '02',
    id: 'scan',
    tone: 'amber',
    title: '0 B Safe Scan',
    metric: 'RAM Pre-Check',
    ctaLabel: 'Free Safe Scan',
    ctaTo: '/mobile',
    icon: ScanLine,
  },
  {
    num: '03',
    id: 'stamps',
    tone: 'indigo',
    title: 'Embassy & MOFA',
    metric: '4-Stage Chain',
    ctaLabel: 'Country Chains',
    ctaTo: '/countries',
    icon: Stamp,
  },
  {
    num: '04',
    id: 'handover',
    tone: 'emerald',
    title: 'QR & Custody',
    metric: 'SHA-256 Seal',
    ctaLabel: 'Verify Seal',
    ctaTo: '/command-center',
    icon: FileCheck2,
  },
];

function WorkflowStageIllustration({ stageId, reduced }) {
  if (stageId === 'route') {
    return (
      <div className="wf-visual-card">
        <div className="wf-route-flags">
          <div className="wf-flag-bubble"><CountryFlag code="in" name="India" size="md" /><span>Origin</span></div>
          <svg viewBox="0 0 160 32" className="wf-route-connector" aria-hidden="true">
            <path d="M8 16 H144" stroke="#DCE7F3" strokeWidth="2.5" strokeLinecap="round" />
            <motion.path
              d="M8 16 H144"
              stroke="#0481C4"
              strokeWidth="2.5"
              strokeDasharray="7 6"
              strokeLinecap="round"
              animate={reduced ? undefined : { strokeDashoffset: [26, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            />
            {!reduced && (
              <motion.circle
                cy="16"
                r="4.5"
                fill="#0B877D"
                animate={{ cx: [12, 138] }}
                transition={{ duration: 2.1, repeat: Infinity, ease: [0.16, 1, 0.3, 1] }}
              />
            )}
            <path d="M138 10 L148 16 L138 22" fill="none" stroke="#0B877D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="wf-flag-bubble"><CountryFlag code="ae" name="UAE" size="md" /><span>UAE MOFA</span></div>
        </div>
        <div className="wf-ledger-rows">
          <motion.div
            className="wf-ledger-row cerulean"
            initial={reduced ? { opacity: 1 } : { opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.28, delay: 0.04 }}
          >
            <span><b>1.</b> Fixed Govt Receipts (0% Markup)</span><strong>AED 350</strong>
          </motion.div>
          <motion.div
            className="wf-ledger-row emerald"
            initial={reduced ? { opacity: 1 } : { opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.28, delay: 0.12 }}
          >
            <span><b>2.</b> emirattest.com Platform Charge</span><strong>AED 39</strong>
          </motion.div>
          <motion.div
            className="wf-ledger-row muted-opt"
            initial={reduced ? { opacity: 1 } : { opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.28, delay: 0.20 }}
          >
            <span><b>3.</b> Pickup &amp; Delivery (Optional)</span><strong>OFF</strong>
          </motion.div>
        </div>
      </div>
    );
  }

  if (stageId === 'scan') {
    const checks = ['Original Unlaminated', 'Name Match OK', 'Digital MOFA Rule'];
    return (
      <div className="wf-visual-card">
        <div className="wf-scanner-box">
          <div className="wf-scanner-doc">
            <span className="wf-doc-bar w80" />
            <span className="wf-doc-bar w60" />
            <span className="wf-doc-bar w72" />
          </div>
          {!reduced && (
            <motion.div
              className="wf-scanner-laser"
              aria-hidden="true"
              animate={{ y: [0, 74, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
          <div className="wf-scanner-checks">
            {checks.map((ck, idx) => (
              <motion.span
                key={ck}
                initial={reduced ? { opacity: 1 } : { opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.24, delay: 0.08 + idx * 0.11 }}
              >
                <Check size={13} /> {ck}
              </motion.span>
            ))}
          </div>
        </div>
        <div className="wf-ram-wipe">
          <Lock size={13} />
          <span>AES-256-GCM Volatile RAM · 0 Bytes Written to Disk</span>
        </div>
      </div>
    );
  }

  if (stageId === 'stamps') {
    const stations = [
      { n: '1', label: 'Notary Public', sub: 'Origin seal' },
      { n: '2', label: 'SDM New Delhi', sub: 'State auth' },
      { n: '3', label: 'MEA New Delhi', sub: 'Ministry stamp' },
      { n: '4', label: 'UAE Embassy & MOFA', sub: 'Delhi unified' },
    ];
    return (
      <div className="wf-visual-card">
        <div className="wf-stamps-chain">
          {stations.map((st, i) => (
            <motion.div
              key={st.n}
              className="wf-station-pill"
              initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.28, delay: i * 0.11, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="wf-station-num">{st.n}</span>
              <div>
                <b>{st.label}</b>
                <small>{st.sub}</small>
              </div>
              <motion.span
                className="wf-station-ok"
                initial={reduced ? { scale: 1 } : { scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.26, delay: 0.12 + i * 0.11, ease: [0.16, 1, 0.3, 1] }}
              >
                <BadgeCheck size={16} />
              </motion.span>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="wf-visual-card">
      <div className="wf-handover-grid">
        <motion.div
          className="wf-qr-tile"
          initial={reduced ? { scale: 1 } : { scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        >
          <QrCode size={48} strokeWidth={1.6} color="#0F2544" />
          <span>MOFA e-QR</span>
        </motion.div>
        <div className="wf-handover-meta">
          <b>Verified &amp; Accepted UAE-Wide</b>
          <div className="wf-accept-pills">
            <span>MOHRE ✓</span>
            <span>ICP ✓</span>
            <span>GDRFA ✓</span>
            <span>Courts ✓</span>
          </div>
          <div className="wf-hash-badge">
            <Fingerprint size={13} />
            <code>SHA-256 · CUSTODY VERIFIED</code>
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
      <div className="wf-rail" role="tablist" aria-label="4-step attestation workflow">
        <div className="wf-rail-line" aria-hidden="true">
          <motion.div
            className="wf-rail-fill"
            animate={{ scaleX: (active + 1) / PIPELINE_STAGES.length }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
        {PIPELINE_STAGES.map((st, idx) => {
          const IconComp = st.icon;
          const isCurrent = idx === active;
          return (
            <button
              key={st.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              className={`wf-step-node compact tone-${st.tone} ${isCurrent ? 'active' : ''}`}
              onClick={() => setActive(idx)}
            >
              <div className="wf-step-node-top">
                <span className="wf-step-icon"><IconComp size={18} /></span>
                <span className="wf-step-badge">{st.num}</span>
              </div>
              <h3>{st.title}</h3>
              <span className="wf-step-metric">{st.metric}</span>
              <span className="wf-step-timer-track" aria-hidden="true">
                {isCurrent && !prefersReduced && !paused && inView ? (
                  <motion.span
                    key={`timer-${active}`}
                    className="wf-step-timer-fill"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 5.0, ease: 'linear' }}
                  />
                ) : (
                  <span className="wf-step-timer-fill" style={{ transform: isCurrent ? 'scaleX(1)' : 'scaleX(0)' }} />
                )}
              </span>
            </button>
          );
        })}
      </div>

      <div className="wf-stage-split">
        <div className="wf-stage-copy">
          <span className={`wf-stage-tag tone-${current.tone}`}>
            STEP {current.num} · {current.metric.toUpperCase()}
          </span>
          <h3>{current.title}</h3>
          <div className="wf-stage-actions">
            <Link to={current.ctaTo} className="ts-action-btn">
              <span>{current.ctaLabel}</span>
            </Link>
            <div className="wf-stage-arrows">
              <button
                type="button"
                className="carousel-nav-btn"
                aria-label="Previous step"
                onClick={() => setActive((v) => (v - 1 + PIPELINE_STAGES.length) % PIPELINE_STAGES.length)}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                className="carousel-nav-btn"
                aria-label="Next step"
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
   4. VISUAL PHOTO SCENARIO CAROUSEL (CLEAN IMAGES · REAL FLAGS · ZERO WALLS OF TEXT)
   ============================================================================ */
const SCENARIO_CARDS = [
  {
    id: 'mofa-desk',
    catGroup: 'employment',
    flag: 'in',
    destFlag: 'ae',
    photo: '/images/hero-dubai-attestation-desk.webp',
    badge: 'Delhi Unified',
    title: 'Degree Certificate Attestation',
    price: 'AED 350 + AED 39',
    to: '/calculator?service=educational-attestation',
  },
  {
    id: 'mohesr-grad',
    catGroup: 'employment',
    flag: 'gb',
    destFlag: 'ae',
    photo: '/images/mohesr-graduate-dubai.webp',
    badge: 'Golden Visa',
    title: 'MOHESR Degree Equivalency',
    price: 'AED 99 + 0% Official',
    to: '/countries#mohesr',
  },
  {
    id: 'family-reloc',
    catGroup: 'family',
    flag: 'ph',
    destFlag: 'ae',
    photo: '/images/scenario-family-relocation.webp',
    badge: 'Family Visa',
    title: 'Marriage & Birth Attestation',
    price: 'AED 150 + AED 39',
    to: '/services/personal-attestation',
  },
  {
    id: 'moj-trans',
    catGroup: 'corporate',
    flag: 'ae',
    destFlag: 'ae',
    photo: '/images/moj-legal-translator-desk.webp',
    badge: 'MOJ Sworn',
    title: 'MOJ Legal Translation',
    price: 'AED 29 / page',
    to: '/services/legal-translation',
  },
  {
    id: 'corp-legal',
    catGroup: 'corporate',
    flag: 'ae',
    destFlag: 'ap',
    photo: '/images/scenario-corporate-legal.webp',
    badge: 'Corporate',
    title: 'Commercial POA & eDAS 2.0',
    price: 'AED 2,000 POA · AED 150 eDAS',
    to: '/services/commercial-attestation',
  },
  {
    id: 'hr-bulk',
    catGroup: 'corporate',
    flag: 'pk',
    destFlag: 'ae',
    photo: '/images/scenario-hr-onboarding.webp',
    badge: 'HR B2B Desk',
    title: 'Bulk Visa Onboarding',
    price: 'AED 19 B2B Fee',
    to: '/business',
  },
  {
    id: 'embassy-stamps',
    catGroup: 'family',
    flag: 'us',
    destFlag: 'ae',
    photo: '/images/corridor-embassy-stamps.webp',
    badge: '18 Corridors',
    title: 'Embassy & MOFA Stamping',
    price: '0% Govt Markup',
    to: '/countries',
  },
  {
    id: 'sealed-handover',
    catGroup: 'employment',
    flag: 'ae',
    destFlag: 'ae',
    photo: '/images/handover-sealed-pouch.webp',
    badge: 'SHA-256 Seal',
    title: 'Verified Handover & QR',
    price: 'Desk Free · Optional Courier',
    to: '/command-center',
  },
];

const SCENARIO_FILTERS = [
  { id: 'all', label: 'All (8)' },
  { id: 'employment', label: 'Degrees' },
  { id: 'family', label: 'Family' },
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
    const step = Math.min(340, el.clientWidth * 0.82);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setActiveSlide(Math.min(visibleCards.length - 1, Math.max(0, Math.round(el.scrollLeft / 316))));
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
          <button type="button" className="carousel-nav-btn" aria-label="Previous scenario" onClick={() => scrollByCard(-1)}>
            <ChevronLeft size={17} />
          </button>
          <button type="button" className="carousel-nav-btn" aria-label="Next scenario" onClick={() => scrollByCard(1)}>
            <ChevronRight size={17} />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="scenario-carousel-track"
        onScroll={handleScroll}
        role="region"
        aria-label="UAE attestation scenarios"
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
              <div className="scenario-card-body compact">
                <h3>{card.title}</h3>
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
   5. COMPACT VISUAL ROUTE PLAYBOOK CAROUSEL (FLAGS · NODES · 1 + 2 TARIFF)
   ============================================================================ */
const PLAYBOOK_ROUTES = [
  {
    id: 'ind-eng',
    flag: 'in',
    destFlag: 'ae',
    title: 'Indian Degree',
    nodes: ['Notary', 'SDM', 'MEA', 'Delhi MOFA'],
    govt: 'AED 350',
    platform: '+ AED 39',
    time: '5–8d',
    to: '/calculator?service=educational-attestation',
  },
  {
    id: 'uk-family',
    flag: 'gb',
    destFlag: 'ae',
    title: 'UK Marriage & Birth',
    nodes: ['Solicitor', 'FCDO', 'London MOFA'],
    govt: 'AED 316',
    platform: '+ AED 39',
    time: '6–10d',
    to: '/calculator?service=personal-attestation',
  },
  {
    id: 'uae-pcc',
    flag: 'ae',
    destFlag: 'ae',
    title: 'Digital UAE PCC',
    nodes: ['0 B Scan', 'MOFA e-QR'],
    govt: 'AED 150',
    platform: '+ AED 39',
    time: '~2 hrs',
    to: '/calculator?service=personal-attestation',
  },
  {
    id: 'ph-nurse',
    flag: 'ph',
    destFlag: 'ae',
    title: 'Philippines Degree',
    nodes: ['CHED', 'DFA', 'Embassy', 'MOFA'],
    govt: 'AED 150+',
    platform: '+ AED 39',
    time: '8–12d',
    to: '/countries?code=PH',
  },
  {
    id: 'corp-poa-route',
    flag: 'ae',
    destFlag: 'ap',
    title: 'Commercial POA',
    nodes: ['MOJ 29/pg', 'Notary', 'MOFA'],
    govt: 'AED 2,000',
    platform: '+ AED 39',
    time: '1–3d',
    to: '/services/commercial-attestation',
  },
  {
    id: 'eu-apostille',
    flag: 'de',
    destFlag: 'ap',
    title: 'Hague Apostille',
    nodes: ['Check', 'Single Apostille'],
    govt: 'Official',
    platform: '+ AED 39',
    time: '3–6d',
    to: '/countries?code=DE',
  },
];

export function UseCasePlaybookCarousel() {
  const trackRef = useRef(null);

  const nudge = (dir) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <div className="playbook-carousel-section">
      <div className="row between mb" style={{ alignItems: 'flex-end', gap: 16, marginBottom: 18 }}>
        <h2 style={{ fontSize: 'clamp(1.55rem, 2.5vw, 2.15rem)', margin: 0, color: '#0F2544' }}>
          Popular attestation routes
        </h2>
        <div className="scenario-carousel-controls">
          <button type="button" className="carousel-nav-btn" aria-label="Previous route" onClick={() => nudge(-1)}>
            <ChevronLeft size={17} />
          </button>
          <button type="button" className="carousel-nav-btn" aria-label="Next route" onClick={() => nudge(1)}>
            <ChevronRight size={17} />
          </button>
        </div>
      </div>

      <div ref={trackRef} className="playbook-carousel-track" role="region" aria-label="Popular UAE attestation routes">
        {PLAYBOOK_ROUTES.map((rt) => (
          <Link key={rt.id} to={rt.to} className="playbook-route-card">
            <div className="playbook-card-inner compact">
              <div className="playbook-card-head">
                <CorridorFlagPair originCode={rt.flag} destCode={rt.destFlag} size="xs" />
                <span className="playbook-time-pill"><Clock size={11} /> {rt.time}</span>
              </div>
              <h3>{rt.title}</h3>
              <div className="playbook-node-chips">
                {rt.nodes.map((n, i) => (
                  <span key={n} className="playbook-node-chip">
                    {i > 0 && <i aria-hidden="true">→</i>}
                    {n}
                  </span>
                ))}
              </div>
              <div className="playbook-fee-footer">
                <div>
                  <b>{rt.govt}</b>
                  <small>{rt.platform}</small>
                </div>
                <span className="playbook-go-chip">Quote <ArrowRight size={13} /></span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
