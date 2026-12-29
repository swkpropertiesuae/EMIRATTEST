import { useEffect, useId, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronLeft, ChevronRight, Search, Check, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

/* 1. Scroll-Reveal Section Wrapper (Framer Motion) */
export function Reveal({ children, delay = 0, y = 18, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* 2. 21st.dev Numbers — Spring Animated Metric Counter */
export function AnimatedNumber({ value, prefix = '', suffix = '', decimals = 0 }) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);
  useEffect(() => {
    const start = prevRef.current;
    const end = Number(value) || 0;
    prevRef.current = end;
    const dur = 420;
    const t0 = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(start + (end - start) * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  const num = Number(display) || 0;
  const formatted = num.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return <span style={{ fontVariantNumeric: 'tabular-nums' }}>{prefix}{formatted}{suffix}</span>;
}

/* 3. 21st.dev Transition Panel (@ibelick pattern — mode="wait" prevents ghost overlap) */
export function TransitionPanel({ activeIndex, children }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={activeIndex}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

/* 4. 21st.dev Segmented Controls (Spring layoutId Pill) */
export function SegmentedControl({ options, value, onChange, ariaLabel = 'Switch view' }) {
  const uid = useId();
  return (
    <div className="seg-control" role="tablist" aria-label={ariaLabel}>
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            className={`seg-btn ${active ? 'active' : ''}`}
            onClick={() => onChange(opt.value)}
          >
            {active && (
              <motion.span
                layoutId={`seg-${uid}`}
                className="seg-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              />
            )}
            <span style={{ position: 'relative', zIndex: 1 }}>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* 5. 21st.dev Animated Tabs */
export function AnimatedTabs({ tabs, value, onChange }) {
  const uid = useId();
  return (
    <div className="tabs" role="tablist" style={{ borderBottom: '1px solid var(--em-border)' }}>
      {tabs.map((tab) => {
        const active = tab.value === value;
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.value)}
            style={{ position: 'relative', borderBottom: 'none', color: active ? 'var(--em-emerald-dark)' : 'var(--em-slate)' }}
          >
            {tab.label}
            {active && (
              <motion.span
                layoutId={`tab-${uid}`}
                style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 3, background: 'var(--em-emerald)', borderRadius: 2 }}
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

/* 6. 21st.dev Spring Toggle */
export function SpringToggle({ checked, onChange, label, hint }) {
  return (
    <div className="row between" style={{ gap: 12, alignItems: 'center', flexWrap: 'nowrap' }}>
      <div>
        {label && <div style={{ fontSize: 13, fontWeight: 600 }}>{label}</div>}
        {hint && <div className="tiny muted">{hint}</div>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label || 'Toggle'}
        className={`spring-toggle ${checked ? 'on' : ''}`}
        onClick={() => onChange(!checked)}
      >
        <motion.span layout className="spring-toggle-knob" transition={{ type: 'spring', stiffness: 520, damping: 32 }} />
      </button>
    </div>
  );
}

/* 7. 21st.dev Progress Indicator (@anurag-mishra22 pattern) */
export function ProgressIndicator({ value, max = 100, label }) {
  const pct = Math.max(0, Math.min(100, Math.round((value / Math.max(1, max)) * 100)));
  return (
    <div>
      {label && (
        <div className="row between tiny" style={{ marginBottom: 6 }}>
          <span style={{ fontWeight: 700, color: 'var(--em-obsidian)' }}>{label}</span>
          <span style={{ fontFamily: 'var(--em-font-mono)', fontWeight: 700, color: 'var(--em-emerald)' }}>{pct}%</span>
        </div>
      )}
      <div className="prog-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <motion.div
          className="prog-fill"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ type: 'spring', stiffness: 180, damping: 26 }}
        />
      </div>
    </div>
  );
}

/* 8. 21st.dev Radio Groups (Interactive Selection Cards) */
export function RadioGroupCards({ options, value, onChange, name }) {
  return (
    <div className="radio-card-grid" role="radiogroup" aria-label={name}>
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <motion.button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={selected}
            whileTap={{ scale: 0.98 }}
            onClick={() => onChange(opt.value)}
            className={`radio-card ${selected ? 'selected' : ''}`}
          >
            <div className="row between" style={{ gap: 6, flexWrap: 'nowrap' }}>
              <b>{opt.label}</b>
              {selected && <Check size={14} color="#0B877D" />}
            </div>
            {opt.desc && <small>{opt.desc}</small>}
          </motion.button>
        );
      })}
    </div>
  );
}

/* 9. 21st.dev Selects (Animated Corporate Combobox — Zero Native OS Double-Arrow) */
export function CustomSelect({ label, value, onChange, options, id }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const normalized = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o));
  const current = normalized.find((o) => o.value === value) || normalized[0];

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={wrapRef} style={{ display: 'flex', flexDirection: 'column', gap: 5, position: 'relative' }}>
      {label && <label htmlFor={id} style={{ fontSize: 12, fontWeight: 700, color: 'var(--em-obsidian)' }}>{label}</label>}
      <button
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((o) => !o)}
        className="input"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          textAlign: 'start',
          cursor: 'pointer',
          fontSize: 13.5,
          fontWeight: 600,
          color: '#0F2544',
          borderColor: open ? '#0B877D' : '#CBD5E1',
          boxShadow: open ? '0 0 0 3px rgba(13, 115, 119, 0.12)' : 'none',
        }}
      >
        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{current?.label}</span>
        <ChevronDown
          size={15}
          style={{
            flexShrink: 0,
            color: '#475569',
            transition: 'transform .15s ease',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            initial={{ opacity: 0, y: 4, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 3, scale: 0.99 }}
            transition={{ duration: 0.14 }}
            style={{
              position: 'absolute',
              top: 'calc(100% + 4px)',
              insetInline: 0,
              zIndex: 60,
              background: '#fff',
              border: '1px solid #CBD5E1',
              borderRadius: 10,
              boxShadow: '0 14px 34px rgba(15, 23, 42, 0.12)',
              padding: 4,
              maxHeight: 240,
              overflowY: 'auto',
            }}
          >
            {normalized.map((opt) => {
              const selected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => { onChange(opt.value); setOpen(false); }}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    padding: '8px 10px',
                    border: 0,
                    borderRadius: 7,
                    background: selected ? '#F0FDFA' : 'transparent',
                    color: selected ? '#09565A' : '#0F2544',
                    fontSize: 13,
                    fontWeight: selected ? 700 : 500,
                    textAlign: 'start',
                    cursor: 'pointer',
                  }}
                >
                  <span>{opt.label}</span>
                  {selected && <Check size={14} color="#0B877D" style={{ flexShrink: 0 }} />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* 10. 21st.dev Sliders */
export function FramerSlider({ label, value, min = 1, max = 25, onChange, unit = '' }) {
  return (
    <div className="framer-slider-wrap">
      <div className="row between">
        <span style={{ fontSize: 12, fontWeight: 700 }}>{label}</span>
        <span className="badge green" style={{ fontFamily: 'var(--em-font-mono)' }}>{value}{unit}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="framer-slider"
        aria-label={label}
      />
    </div>
  );
}

/* 11. 21st.dev Tags */
export function FilterTags({ tags, selected, onToggle }) {
  return (
    <div className="tag-row">
      {tags.map((t) => {
        const active = selected === t.value;
        return (
          <motion.button
            key={t.value}
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onToggle(t.value)}
            className={`tag-pill ${active ? 'active' : ''}`}
          >
            {t.label}
          </motion.button>
        );
      })}
    </div>
  );
}

/* 12. 21st.dev Tooltips */
export function AnimatedTooltip({ text, children }) {
  const [show, setShow] = useState(false);
  return (
    <span
      className="tooltip-wrap"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onFocus={() => setShow(true)}
      onBlur={() => setShow(false)}
    >
      {children}
      <AnimatePresence>
        {show && (
          <motion.span
            role="tooltip"
            className="tooltip-bubble"
            initial={{ opacity: 0, y: 4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 2, scale: 0.96 }}
            transition={{ duration: 0.14 }}
          >
            {text}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}

/* 13. 21st.dev Popovers & Dropdown Menus */
export function Popover({ trigger, children, align = 'start' }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);
  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-block' }}>
      <div onClick={() => setOpen((v) => !v)}>{trigger(open)}</div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            style={{
              position: 'absolute',
              top: 'calc(100% + 8px)',
              [align === 'end' ? 'insetInlineEnd' : 'insetInlineStart']: 0,
              zIndex: 70,
              minWidth: 280,
              background: '#fff',
              border: '1px solid var(--em-border)',
              borderRadius: 12,
              boxShadow: '0 20px 50px rgba(11,34,25,.16)',
              padding: 14,
            }}
          >
            {children(() => setOpen(false))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* 14. 21st.dev Pagination */
export function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  return (
    <div className="row between mt" style={{ paddingTop: 10 }}>
      <span className="tiny muted">Page {page} of {totalPages}</span>
      <div className="row gap-s">
        <button type="button" className="btn ghost sm" disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Previous page">
          <ChevronLeft size={15} /> Prev
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <button key={p} type="button" className={`btn sm ${p === page ? '' : 'ghost'}`} onClick={() => onChange(p)}>{p}</button>
        ))}
        <button type="button" className="btn ghost sm" disabled={page >= totalPages} onClick={() => onChange(page + 1)} aria-label="Next page">
          Next <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
}

/* 15. 21st.dev Skeletons & Spinner Loaders */
export const ShimmerSkeleton = ({ height = 16, width = '100%' }) => (
  <div className="shimmer-box" style={{ height, width }} aria-hidden="true" />
);
export const CorporateSpinner = ({ label = 'Processing' }) => (
  <span className="row gap-s small muted" role="status">
    <span className="spinner" /> {label}
  </span>
);

/* 16. 21st.dev Shortcuts Badge */
export const ShortcutKey = ({ keys = ['⌘', 'K'] }) => (
  <span className="kbd-chip">{keys.join(' ')}</span>
);

/* 17. 21st.dev Search Bar / Command Palette Modal (⌘K) */
const COMMAND_ITEMS = [
  { label: 'Document Verification & Transparency Tools', sub: 'Pre-submission check, fee audit, digital & Apostille routing, timeline planner & seal check', to: '/command-center', group: 'Verification' },
  { label: 'Private Zero-Storage Document Scan (Mobile & Web)', sub: 'RAM-only scan (0 bytes stored) · Exact authority steps & transparent direct/partner quotes', to: '/mobile', group: 'Safe Scan' },
  { label: 'Educational Certificate Attestation (MOFA + Embassy)', sub: 'AED 200 coordination · Pass-through fees at exact official cost', to: '/services/educational-attestation', group: 'Attestation' },
  { label: 'Personal Civil Documents (Marriage / Birth / PCC)', sub: 'Family sponsorship & international residency ready', to: '/services/personal-attestation', group: 'Attestation' },
  { label: 'Corporate POAs, Resolutions & eDAS 2.0 Invoices', sub: 'MOFA AED 2,000 corporate POA · eDAS 2.0 Invoices/COO AED 150 · Dubai Chamber AED 100', to: '/services/commercial-attestation', group: 'Corporate' },
  { label: 'UAE Golden Visa Documentation Support', sub: 'AED 2M mortgaged property Bank NOC & AED 30k specialist pathways', to: '/services/golden-visa', group: 'Residency' },
  { label: 'Global Apostille & Embassy Route Registry', sub: 'Worldwide inbound-to-UAE & outbound diplomatic / Hague Apostille requirements', to: '/requirements', group: 'Global Routes' },
  { label: 'Itemised Fee Calculator', sub: 'Transparent pass-through vs service fee + 5% UAE VAT on service fees only', to: '/calculator', group: 'Pricing' },
  { label: 'Track an Order (Reference + Phone Last 4)', sub: 'Live chain-of-custody milestone lookup', to: '/track', group: 'Tracking' },
  { label: 'Enterprise HR, Legal & Agency Workspace', sub: 'Bulk CSV intake, approval limits, partner desk & scoped API', to: '/business', group: 'Business' },
  { label: 'WhatsApp Assistant & Private Scan (Menu 8)', sub: 'Bilingual English / Arabic guidance and zero-storage scan', to: '/whatsapp-demo', group: 'WhatsApp' },
  { label: 'UAE Legal Terms, PDPL Privacy & Refund Policy', sub: 'UAE Decree-Law 14/2023, PDPL 45/2021, Consumer Protection 15/2020 & AML/KYC', to: '/legal/terms', group: 'Legal' },
  { label: 'Emirattest OS — Staff Operations Portal', sub: 'Authenticated internal operations OS for Emirattest staff & field runners', to: '/os', group: 'Staff OS' },
];

export function CommandPalette({ open, onClose }) {
  const [q, setQ] = useState('');
  const nav = useNavigate();
  const inputRef = useRef(null);
  useEffect(() => {
    if (open) { setQ(''); setTimeout(() => inputRef.current?.focus(), 40); }
  }, [open]);
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onClose(!open);
      } else if (e.key === 'Escape' && open) {
        onClose(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const filtered = COMMAND_ITEMS.filter((it) =>
    `${it.label} ${it.sub} ${it.group}`.toLowerCase().includes(q.trim().toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose(false)}
        >
          <motion.div
            className="cmd-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Search Emirattest services and routes"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
          >
            <div className="cmd-head">
              <Search size={18} color="#0B877D" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search UAE attestation, Apostille, Golden Visa, legal translation, calculator, legal..."
                aria-label="Search Emirattest"
              />
              <button type="button" className="btn ghost sm" onClick={() => onClose(false)} aria-label="Close search"><X size={15} /></button>
            </div>
            <div className="cmd-list">
              {filtered.length ? filtered.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className="cmd-item"
                  onClick={() => {
                    onClose(false);
                    if (item.href) window.open(item.href, '_blank', 'noopener,noreferrer');
                    else nav(item.to);
                  }}
                >
                  <div>
                    <b style={{ fontSize: 13.5 }}>{item.label}</b>
                    <small>{item.sub}</small>
                  </div>
                  <span className="badge green">{item.group}</span>
                </button>
              )) : <div className="empty">No matching route or service for “{q}”.</div>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* 18. 21st.dev Text Areas (With Live Counter & Compliance Note) */
export function CorporateTextArea({ label, value, onChange, maxLength = 400, placeholder }) {
  return (
    <div className="field">
      <div className="row between">
        <label style={{ fontSize: 12.5, fontWeight: 700 }}>{label}</label>
        <span className="tiny muted" style={{ fontFamily: 'var(--em-font-mono)' }}>{value.length}/{maxLength}</span>
      </div>
      <textarea
        className="input"
        value={value}
        maxLength={maxLength}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      <span className="hint">Never include passwords or UAE Pass one-time verification codes.</span>
    </div>
  );
}

/* 19. 21st.dev Floating Toolbar */
export function FloatingToolbar({ onOpenWelcome, onOpenSearch }) {
  const nav = useNavigate();
  return (
    <motion.div
      className="corp-toolbar"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, duration: 0.35 }}
      aria-label="Quick workflow toolbar"
    >
      <button type="button" onClick={onOpenWelcome}>Quick Guide</button>
      <button type="button" onClick={onOpenSearch}><Search size={14} /> Quick Search <ShortcutKey /></button>
      <button type="button" className="primary-pill" onClick={() => nav('/calculator')}>Fee Calculator ↗</button>
    </motion.div>
  );
}
