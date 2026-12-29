import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, BadgeCheck, Check, Home as HomeIcon, Lock, ShieldCheck } from 'lucide-react';
import { useAuth, homeFor } from '../auth.jsx';
import { useI18n } from '../i18n.jsx';
import { useApi, Card, Field, Input, Select, Btn, Alert, Loading, Badge, useAction } from '../ui.jsx';
import { post, isNative, API_BASE } from '../api.js';

/* ============================================================================
   Shared Architectural Auth Shell with Bulletproof Back / Previous Navigation
   ============================================================================ */
export function AuthShell({ mode = 'login', title, subtitle, children }) {
  const nav = useNavigate();
  const loc = useLocation();

  const handleBack = () => {
    if (loc.state?.returnTo) {
      nav(loc.state.returnTo);
    } else if (window.history.state && typeof window.history.state.idx === 'number' && window.history.state.idx > 0) {
      nav(-1);
    } else if (window.history.length > 2) {
      nav(-1);
    } else {
      nav('/');
    }
  };

  return (
    <div className="auth-shell-wrap">
      <div className="wrap">
        {/* Always-Visible Back / Previous Navigation Bar */}
        <div className="auth-nav-escape">
          <button type="button" className="auth-back-btn" onClick={handleBack}>
            <ArrowLeft size={16} /> Back to previous page
          </button>
          <div className="auth-escape-links">
            <Link to="/" className="auth-home-link">
              <HomeIcon size={14} /> Home
            </Link>
            <Link to="/calculator" className="auth-home-link">
              Fee calculator
            </Link>
            <Link to="/countries" className="auth-home-link">
              Country guides
            </Link>
          </div>
        </div>

        <motion.div
          className="auth-split-card"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Left Architectural Editorial Visual Panel */}
          <div className="auth-visual-col">
            <img
              src="/images/auth-dubai-arch-panel.webp"
              alt="Contemporary Dubai travertine limestone arches and glass towers"
              width="1200"
              height="1600"
              decoding="async"
            />
            <div className="auth-visual-scrim" />
            <div className="auth-visual-body">
              <Link to="/" aria-label="Return to emirattest.com home">
                <img src="/brand/logo-dark.webp" alt="emirattest.com" style={{ height: 42, width: 'auto', display: 'block' }} />
              </Link>

              <div style={{ marginTop: 'auto' }}>
                <span className="auth-visual-kicker">UAE PDPL ENCRYPTED WORKSPACE</span>
                <h2>Attested in the UAE.<br />Accepted Worldwide.</h2>
                <ul className="auth-visual-points">
                  <li><Check size={15} /> <span><b>1. Fixed exact government fees</b> billed at 0% markup</span></li>
                  <li><Check size={15} /> <span><b>2. AED 39 platform charge</b> (AED 19 corporate B2B)</span></li>
                  <li><Check size={15} /> <span>Zero passwords or UAE Pass OTPs ever requested in chat</span></li>
                </ul>
                <button type="button" className="auth-visual-exit" onClick={handleBack}>
                  <ArrowLeft size={14} /> Continue browsing without signing in
                </button>
              </div>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="auth-form-col">
            {(mode === 'login' || mode === 'register') && (
              <div className="auth-mode-tabs" role="tablist" aria-label="Account access mode">
                <Link
                  to="/login"
                  state={loc.state}
                  role="tab"
                  aria-selected={mode === 'login'}
                  className={`auth-mode-tab ${mode === 'login' ? 'active' : ''}`}
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  state={loc.state}
                  role="tab"
                  aria-selected={mode === 'register'}
                  className={`auth-mode-tab ${mode === 'register' ? 'active' : ''}`}
                >
                  Create account
                </Link>
              </div>
            )}

            <h1 className="auth-form-title">{title}</h1>
            {subtitle && <p className="muted small" style={{ marginTop: 0, marginBottom: 18 }}>{subtitle}</p>}

            {children}

            <div className="auth-bottom-back">
              <button type="button" className="auth-text-back" onClick={handleBack}>
                <ArrowLeft size={14} /> Opened by mistake? Return to previous section
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export function Login() {
  const { t } = useI18n();
  const { login } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const sso = useApi('/api/auth/sso/config');
  const [f, setF] = useState({ email: '', password: '', otp: '' });
  const [mfa, setMfa] = useState(false);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const go = async (e) => {
    e.preventDefault();
    setBusy(true);
    setErr('');
    try {
      const r = await login(f.email, f.password, f.otp || undefined);
      if (r.mfa) {
        setMfa(true);
      } else {
        nav(loc.state?.from || homeFor(r.user), { replace: true });
      }
    } catch (er) {
      setErr(er.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell
      mode="login"
      title={t('login_title')}
      subtitle="Access your live attestation timeline, official government receipts, and encrypted documents."
    >
      <form onSubmit={go}>
        {err && <Alert kind="bad">{err}</Alert>}
        {!mfa ? (
          <>
            <Field label={t('email')}>
              <Input type="email" autoComplete="username" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} placeholder="name@company.ae" required />
            </Field>
            <Field label={t('password')}>
              <Input type="password" autoComplete="current-password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} required />
            </Field>
          </>
        ) : (
          <>
            <button
              type="button"
              className="auth-text-back"
              style={{ marginBottom: 12 }}
              onClick={() => { setMfa(false); setErr(''); setF((x) => ({ ...x, otp: '' })); }}
            >
              <ArrowLeft size={14} /> Back to email &amp; password
            </button>
            <Field label="Authentication code" hint="6-digit code from your authenticator app">
              <Input inputMode="numeric" value={f.otp} onChange={(e) => setF({ ...f, otp: e.target.value })} autoFocus required />
            </Field>
          </>
        )}
        {isNative() && (
          <details className="small mb">
            <summary>Server</summary>
            <Field label="API server URL" hint="The Emirattest server this app connects to">
              <Input defaultValue={API_BASE()} placeholder="https://emirattest.com" onChange={(e) => { try { localStorage.setItem('emt_api_base', e.target.value.trim()); } catch { /* ignore */ } }} />
            </Field>
          </details>
        )}
        <Btn disabled={busy} style={{ width: '100%' }}>{mfa ? 'Verify & Sign in' : t('signin')}</Btn>
      </form>

      {sso.data?.enabled && (
        <a className="btn secondary" style={{ display: 'block', textAlign: 'center', marginTop: 12 }} href={`${API_BASE()}/api/auth/sso/start`}>
          {sso.data.label}
        </a>
      )}
      {loc.state?.reset && <Alert kind="good">Password changed. Sign in with your new password.</Alert>}

      <p className="small mt">
        No account? <Link to="/register" state={loc.state}>{t('signup')}</Link> · <Link to="/forgot-password">Forgot password?</Link>
      </p>
      <p className="tiny muted" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <Lock size={12} /> We never ask for your password or UAE Pass one-time codes by chat, email or phone.
      </p>
    </AuthShell>
  );
}

export function Register() {
  const { t, lang } = useI18n();
  const { register } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const [accountType, setAccountType] = useState('individual');
  const [f, setF] = useState({ name: '', email: '', phone: '', password: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const go = async (e) => {
    e.preventDefault();
    setBusy(true);
    setErr('');
    try {
      await register({ ...f, lang });
      nav('/app');
    } catch (er) {
      setErr(er.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell
      mode="register"
      title={t('register_title')}
      subtitle="Free account — transparent AED 39 direct packet or AED 19 corporate B2B tariff with 0% government fee markup."
    >
      <div className="auth-type-switch" role="radiogroup" aria-label="Account type">
        <button
          type="button"
          className={accountType === 'individual' ? 'active' : ''}
          onClick={() => setAccountType('individual')}
        >
          <b>Personal / Family</b>
          <span>AED 39 direct packet</span>
        </button>
        <button
          type="button"
          className={accountType === 'business' ? 'active' : ''}
          onClick={() => setAccountType('business')}
        >
          <b>Corporate / HR</b>
          <span>AED 19 volume tariff</span>
        </button>
      </div>

      <form onSubmit={go}>
        {err && <Alert kind="bad">{err}</Alert>}
        <Field label={accountType === 'business' ? 'Full name (account owner)' : t('name')}>
          <Input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="Full name as on Emirates ID / passport" required />
        </Field>
        <Field label={t('email')}>
          <Input type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} placeholder="name@example.com" required />
        </Field>
        <Field label={t('phone')} hint="Used to recognise your cases on WhatsApp. Optional.">
          <Input value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} placeholder="+971 5x xxx xxxx" />
        </Field>
        <Field label={t('password')} hint="At least 10 characters with letters and numbers">
          <Input type="password" autoComplete="new-password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} required />
        </Field>
        <Btn disabled={busy} style={{ width: '100%' }}>{t('signup')}</Btn>
      </form>

      <p className="small mt">
        Already registered? <Link to="/login" state={loc.state}>{t('signin')}</Link>
      </p>
      <p className="tiny muted">
        By creating an account you confirm acceptance of our <Link to="/legal/terms">UAE Terms</Link> and <Link to="/legal/privacy">PDPL Privacy Policy</Link>.
      </p>
    </AuthShell>
  );
}

export function Demo() {
  const { t } = useI18n(); const { login } = useAuth(); const nav = useNavigate(); const r = useApi('/api/auth/demo-personas'); const [run, busy] = useAction();
  const go = (email) => run(async () => { const x = await login(email, r.data.password); nav(homeFor(x.user)); });
  const list = r.data?.personas || [];
  const roleOf = (p) => (['admin', 'ops', 'support', 'finance'].includes(p.role) ? 1 : ['provider', 'agent'].includes(p.role) ? 2 : /Employer|Typing|sub-agent|organisation/i.test(p.demo_label) ? 3 : 0);
  const sections = [['Consumers & families', 0], ['Organisations (business workspace)', 3], ['Operations, support & finance', 1], ['Provider & field network', 2]];
  return (
    <div className="wrap section">
      <div className="mb">
        <button type="button" className="auth-back-btn" onClick={() => (window.history.length > 1 ? nav(-1) : nav('/'))}>
          <ArrowLeft size={15} /> Back
        </button>
      </div>
      <h1>{t('demo_title')}</h1>
      <p className="sub muted">{t('demo_lead')} Password for every persona: <span className="code">{r.data?.password}</span></p>
      <Loading state={r} />
      {sections.map(([title, k]) => (
        <div key={title} className="mb">
          <h3>{title}</h3>
          <div className="grid g3">
            {list.filter((p) => roleOf(p) === k).map((p) => (
              <Card key={p.email} className="link" style={{ cursor: 'pointer' }} onClick={() => !busy && go(p.email)} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && go(p.email)}>
                <div className="row between"><b>{p.name}</b><Badge>{p.role}</Badge></div>
                <p className="small muted mt">{p.demo_label}</p>
                <div className="tiny code">{p.email}</div>
              </Card>
            ))}
          </div>
        </div>
      ))}
      <Alert kind="info">Try the WhatsApp assistant as <b>Sara</b> (+971 50 123 4567) or <b>منى</b> (+971 50 345 6789) on the <Link to="/whatsapp-demo">WhatsApp demo</Link>.</Alert>
    </div>
  );
}

export function Pay() {
  const nav = useNavigate();
  const { token } = (window.location.pathname.match(/\/pay\/(.+)$/) && { token: window.location.pathname.split('/pay/')[1] }) || {};
  const p = useApi(`/api/payments/${token}`); const [card, setCard] = useState('4242 4242 4242 4242'); const [res, setRes] = useState(null); const [run, busy] = useAction();
  const pay = (e) => { e.preventDefault(); run(async () => { try { setRes(await post(`/api/payments/${token}/charge`, { card })); } catch (er) { setRes({ status: 'failed', error: er.message }); } }, { quiet: true }); };
  if (p.loading || p.error) return <div className="wrap section"><Loading state={p} /></div>;
  const d = p.data;
  return (
    <div className="wrap section" style={{ maxWidth: 520 }}>
      <div className="row between mb">
        <button type="button" className="auth-back-btn" onClick={() => (window.history.length > 1 ? nav(-1) : nav('/'))}>
          <ArrowLeft size={15} /> Back
        </button>
        <Link to="/"><img src="/brand/logo-light.webp" alt="emirattest.com" style={{ height: 36, width: 'auto' }} /></Link>
      </div>
      <h1>Secure payment</h1>
      <Card>
        <KVPay d={d} />
        {(res?.status === 'verified' || d.status === 'verified') ? (
          <>
            <Alert kind="good"><b>Payment verified.</b> Receipt {res?.receipt_no || d.receipt_no}. Your case advances once the server has verified the payment.</Alert>
            <Btn to="/app">Back to my workspace</Btn>
          </>
        ) : d.provider === 'mock' ? (
          <form onSubmit={pay}>
            <Alert kind="warn">Demo gateway — no real money moves. Use test card 4242 4242 4242 4242 (success) or 4000 0000 0000 0002 (declined).</Alert>
            {res?.status === 'failed' && <Alert kind="bad">{res.error}</Alert>}
            <Field label="Card number"><Input value={card} onChange={(e) => setCard(e.target.value)} inputMode="numeric" /></Field>
            <div className="grid g2"><Field label="Expiry"><Input defaultValue="12/30" /></Field><Field label="CVC"><Input defaultValue="123" /></Field></div>
            <Btn disabled={busy} style={{ width: '100%' }}>Pay AED {d.amount}</Btn>
          </form>
        ) : (
          <Alert kind="info">This payment uses an external checkout (CBUAE-regulated PSP). Return to your case and choose “Pay”.</Alert>
        )}
      </Card>
    </div>
  );
}
const KVPay = ({ d }) => <div className="row between mb"><div><div className="muted small">{d.ref}</div><b>{d.title}</b></div><div style={{ fontSize: '1.6rem', fontWeight: 700 }}>AED {d.amount}</div></div>;

export function Invite() {
  const nav = useNavigate();
  const token = window.location.pathname.split('/invite/')[1]; const r = useApi(`/api/invites/${token}`); const [done, setDone] = useState(null); const [file, setFile] = useState(null); const [kind, setKind] = useState('passport'); const [run, busy] = useAction();
  const consent = (agree) => run(async () => { const x = await post(`/api/invites/${token}/consent`, { agree }); setDone(x.status); r.reload(); });
  const upload = () => run(async () => { const buf = await file.arrayBuffer(); const x = await fetch(`/api/invites/${token}/documents?kind=${kind}&filename=${encodeURIComponent(file.name)}`, { method: 'POST', headers: { 'Content-Type': 'application/octet-stream' }, body: buf }); if (!x.ok) throw new Error((await x.json()).error); setFile(null); }, { ok: 'Uploaded and scanned' });
  if (r.loading || r.error) return <div className="wrap section"><Loading state={r} /></div>;
  const d = r.data;
  return (
    <div className="wrap section" style={{ maxWidth: 640 }}>
      <div className="mb">
        <button type="button" className="auth-back-btn" onClick={() => (window.history.length > 1 ? nav(-1) : nav('/'))}>
          <ArrowLeft size={15} /> Back
        </button>
      </div>
      <h1>{d.org} invited you</h1>
      <p className="muted">Hello {d.name}. Your employer asked you to prepare documents for UAE employment and residency coordination.</p>
      <Card>
        <h3>What you agree to</h3><ul>{d.purposes.map((x) => <li key={x}>{x}</li>)}</ul>
        <h4>What never happens</h4><ul>{d.never.map((x) => <li key={x}>{x}</li>)}</ul>
        {d.status === 'invited' ? (
          <div className="row"><Btn onClick={() => consent(true)} disabled={busy}>I agree</Btn><Btn kind="ghost" onClick={() => consent(false)} disabled={busy}>Decline</Btn></div>
        ) : d.status === 'consented' ? (
          <>
            <Alert kind="good">Consent recorded. Upload your documents below.</Alert>
            <div className="row">
              <Select value={kind} onChange={(e) => setKind(e.target.value)} style={{ maxWidth: 220 }}>{['passport', 'photo', 'degree', 'offer_letter', 'other'].map((k) => <option key={k}>{k}</option>)}</Select>
              <input type="file" onChange={(e) => setFile(e.target.files[0])} accept=".pdf,.png,.jpg,.jpeg,.webp" />
              <Btn onClick={upload} disabled={!file || busy}>Upload</Btn>
            </div>
          </>
        ) : (
          <Alert kind="warn">You declined. No documents will be collected.</Alert>
        )}
        {done && <p className="small muted">Status: {done}</p>}
      </Card>
    </div>
  );
}

export function WhatsAppDemo() {
  const cfg = useApi('/api/public/config'); const demo = useApi('/api/auth/demo-personas');
  const [phone, setPhone] = useState('+971501234567'); const [msgs, setMsgs] = useState([]); const [text, setText] = useState(''); const [busy, setBusy] = useState(false);
  const [handoff, setHandoff] = useState(false);
  const load = async (ph) => { try { const r = await fetch(`/api/whatsapp/simulate/${encodeURIComponent(ph)}`); const j = await r.json(); setMsgs((j.messages || []).map((m) => ({ dir: m.direction, text: m.body }))); setHandoff(!!j.handoff); } catch { /* ignore */ } };
  useEffect(() => { load('+971501234567'); }, []);
  const send = async (t, media) => {
    if (!t && !media) return; setBusy(true); setMsgs((m) => [...m, { dir: 'in', text: media ? `📎 ${media.filename}` : t }]); setText('');
    try { const r = await post('/api/whatsapp/simulate', { phone, name: 'Demo user', text: t || '', media }); setMsgs((m) => [...m, ...r.replies.map((x) => ({ dir: 'out', text: x }))]); setHandoff(r.handoff); }
    catch (e) { setMsgs((m) => [...m, { dir: 'out', text: `⚠️ ${e.message}` }]); } finally { setBusy(false); }
  };
  const attach = (e) => { const f = e.target.files[0]; if (!f) return; const rd = new FileReader(); rd.onload = () => send('', { filename: f.name, mime: f.type, base64: String(rd.result).split(',')[1] }); rd.readAsDataURL(f); e.target.value = ''; };
  const quick = ['menu', '8', 'India degree for UAE job in Dubai', 'EDU', 'PROCEED', '1', '2', '3', 'How long does attestation take?'];
  const personas = (demo.data?.personas || []).filter((p) => p.role === 'customer');
  const sw = (ph) => { setPhone(ph); setMsgs([]); load(ph); };
  return (
    <div className="wrap section">
      <h1>WhatsApp assistant</h1>
      <p className="sub muted">The same conversation engine serves the live WhatsApp Business webhook (Meta Cloud API or Twilio). Switch the sender number to see how the bot recognises a linked customer, or try an unknown number.</p>
      <div className="wa-sim-grid">
        <div>
          <div className="phone">
            <div className="wa-head"><img src="/icons/icon-192.png" alt="" /><div><b>emirattest.com</b><div className="tiny">Business account · {handoff ? 'with a person' : 'assistant'}</div></div></div>
            <div className="wa-body">{msgs.length === 0 && <div className="wa-msg out">Say <b>hi</b> or <b>menu</b> to start. / اكتب <b>مرحبا</b> للبدء.</div>}{msgs.map((m, i) => <div key={i} className={`wa-msg ${m.dir}`}>{m.text}</div>)}{busy && <div className="wa-msg out">…</div>}</div>
            <div className="quick">{quick.map((q) => <button key={q} onClick={() => send(q)}>{q}</button>)}</div>
            <form className="wa-in" onSubmit={(e) => { e.preventDefault(); send(text); }}><label className="btn sm ghost" style={{ cursor: 'pointer' }} title="Attach document">📎<input type="file" hidden onChange={attach} /></label><input value={text} onChange={(e) => setText(e.target.value)} placeholder="Message" aria-label="Message" /><button className="btn sm">➤</button></form>
          </div>
        </div>
        <div className="col">
          <Card>
            <h3>Sender</h3>
            <Field label="WhatsApp number"><Input value={phone} onChange={(e) => setPhone(e.target.value)} onBlur={() => sw(phone)} /></Field>
            <div className="row">{personas.map((p) => <button key={p.email} className="btn sm ghost" onClick={() => sw({ 'sara@emirattest.example': '+971501234567', 'rahul@emirattest.example': '+971502345678', 'mona@emirattest.example': '+971503456789' }[p.email] || phone)}>{p.name.split(' ')[0]}</button>).filter((_, i) => i < 3)}<button className="btn sm ghost" onClick={() => sw('+971555000111')}>Unknown number</button></div>
          </Card>
          <Card>
            <h3>What the bot does</h3>
            <ul className="small">
              <li><b>Menu 8 — Zero-Storage Document Check:</b> Encrypts your scanned document in ephemeral RAM (AES-256-GCM), wipes it immediately (0 bytes stored), outputs exact steps + fixed exact govt charge + AED 39 platform charge (optional pickup only if requested), and lets you choose <b>EDU</b> or <b>PROCEED</b></li>
              <li>Requirements per document, country and apostille route, with sources and review date</li>
              <li>Itemised minimum fee estimates separating 1. Fixed Govt Fees and 2. Platform Fees</li>
              <li>Case tracking — only for the number linked to the customer account</li>
              <li>Quote approval (<span className="code">APPROVE EMT-26-000123</span>) returning a secure payment link</li>
              <li>Human handoff with full context, Arabic &amp; English · Never asks for passwords or UAE Pass OTPs</li>
            </ul>
          </Card>
          <Card className="tint"><h3>Go live</h3><p className="small">Webhook URLs: <span className="code">/api/whatsapp/webhook</span> (Meta Cloud API) and <span className="code">/api/whatsapp/twilio</span>. Mode now: <b>{cfg.data?.integrations?.whatsapp || '…'}</b>.</p></Card>
        </div>
      </div>
    </div>
  );
}
