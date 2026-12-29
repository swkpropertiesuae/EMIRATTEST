import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  BadgeCheck, Building2, Cookie, FileCheck2, Gavel, Lock, RefreshCw, Scale, ShieldAlert, ShieldCheck
} from 'lucide-react';
import { Alert, Badge, Btn, Card, useToast } from '../ui.jsx';
import { SpringToggle } from '../components/ui21st.jsx';

const LEGAL_TABS = [
  { slug: 'terms', title: 'Terms of Service', short: 'Terms of Service', icon: Gavel, statute: 'UAE Decree-Law 14/2023 & Law 15/2020' },
  { slug: 'privacy', title: 'Privacy Policy (UAE PDPL)', short: 'Privacy (PDPL)', icon: Lock, statute: 'UAE Federal Decree-Law 45/2021' },
  { slug: 'refund-policy', title: 'Cancellation & Refund Policy', short: 'Refund Policy', icon: RefreshCw, statute: 'UAE Law 15/2020 & Cabinet Res 66/2023' },
  { slug: 'disclaimer', title: 'Non-Government Facilitator Disclaimer', short: 'Disclaimer', icon: ShieldAlert, statute: 'DET 8299.85 & Anti-Impersonation' },
  { slug: 'aml-kyc', title: 'AML, CFT & Document Integrity Policy', short: 'AML / KYC', icon: Scale, statute: 'UAE Decree-Law 20/2018 & 34/2021' },
  { slug: 'cookies', title: 'Cookie & Consent Preferences', short: 'Cookies & Consent', icon: Cookie, statute: 'UAE PDPL Opt-In Controls' },
];

export function loadConsentPrefs() {
  try {
    const raw = localStorage.getItem('emt_pdpl_consent_v1');
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return { decided: false, essential: true, analytics: false, reminders: false, marketing: false, updated_at: null };
}

export function saveConsentPrefs(next) {
  const payload = { ...next, essential: true, decided: true, updated_at: new Date().toISOString() };
  try { localStorage.setItem('emt_pdpl_consent_v1', JSON.stringify(payload)); } catch { /* ignore */ }
  window.dispatchEvent(new CustomEvent('emt-consent-updated', { detail: payload }));
  return payload;
}

export function LegalSuite() {
  const { doc } = useParams();
  const activeSlug = LEGAL_TABS.some((t) => t.slug === doc) ? doc : 'terms';
  const activeTab = LEGAL_TABS.find((t) => t.slug === activeSlug) || LEGAL_TABS[0];
  const toast = useToast();
  const [prefs, setPrefs] = useState(loadConsentPrefs);

  const commitPrefs = (next) => {
    const saved = saveConsentPrefs(next);
    setPrefs(saved);
    toast('UAE PDPL consent preferences saved.', 'good');
  };

  return (
    <div className="wrap section">
      <div className="row between mb" style={{ alignItems: 'flex-end', gap: 16 }}>
        <div>
          <span className="eyebrow" style={{ marginBottom: 6 }}>UAE STATUTORY COMPLIANCE & LEGAL GOVERNANCE · EMIRATTEST.COM</span>
          <h1 style={{ fontSize: 'clamp(28px, 3vw, 40px)', letterSpacing: '-0.04em', marginBottom: 6 }}>
            {activeTab.title}
          </h1>
          <div className="row gap-s">
            <Badge kind="green">{activeTab.statute}</Badge>
            <span className="tiny muted">Effective Version 2026.1 · Governing Law: United Arab Emirates (Dubai Courts)</span>
          </div>
        </div>
        <Btn to="/trust" kind="secondary" size="sm">Trust & Accountability Overview</Btn>
      </div>

      <div className="legal-suite-grid">
        {/* Legal Navigation Sidebar */}
        <aside className="col" style={{ gap: 8 }}>
          <Card className="flat" style={{ padding: 12 }}>
            <div className="tiny muted" style={{ fontWeight: 700, padding: '4px 8px 8px', letterSpacing: '.08em', textTransform: 'uppercase' }}>
              Legal Documents (UAE)
            </div>
            <div className="col" style={{ gap: 4 }}>
              {LEGAL_TABS.map((item) => {
                const Ic = item.icon;
                const on = item.slug === activeSlug;
                return (
                  <Link
                    key={item.slug}
                    to={`/legal/${item.slug}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '10px 12px',
                      borderRadius: 9,
                      textDecoration: 'none',
                      fontSize: 13.5,
                      fontWeight: on ? 700 : 600,
                      background: on ? '#F0FDFA' : 'transparent',
                      color: on ? '#09565A' : '#0F2544',
                      border: `1px solid ${on ? '#99F6E4' : 'transparent'}`,
                    }}
                  >
                    <Ic size={16} />
                    <span>{item.short}</span>
                  </Link>
                );
              })}
            </div>
          </Card>

          <Card className="flat tint" style={{ padding: 0, overflow: 'hidden' }}>
            <img src="/images/trust-vault.webp" alt="UAE PDPL archival security vault box" width="1200" height="800" loading="lazy" decoding="async" style={{ width: '100%', height: 120, objectFit: 'cover', display: 'block' }} />
            <div style={{ padding: 14 }}>
            <div className="row gap-s" style={{ marginBottom: 6 }}>
              <Building2 size={15} color="#0B877D" />
              <b style={{ fontSize: 12.5 }}>Operator Identification</b>
            </div>
            <div className="tiny muted" style={{ lineHeight: 1.65 }}>
              <b>Platform:</b> Emirattest.com<br />
              <b>Activity Classification:</b> Documents Clearing Services (DET Activity 8299003 / 8299.85)<br />
              <b>Jurisdiction:</b> Dubai, United Arab Emirates<br />
              <b>Privacy & DPO Desk:</b> privacy@emirattest.com<br />
              <b>Legal & Compliance:</b> legal@emirattest.com
            </div>
            </div>
          </Card>
        </aside>

        {/* Active Legal Document Body */}
        <article className="col" style={{ gap: 18, minWidth: 0 }}>
          {activeSlug === 'terms' && (
            <Card style={{ padding: 30 }}>
              <h2 style={{ marginTop: 0 }}>1. Contracting Entity, Scope & Independent Status</h2>
              <p>
                These Terms of Service (“Terms”) govern your access to and use of <b>emirattest.com</b>, our web applications, mobile applications (iOS & Android), WhatsApp Business assistant, and corporate workspaces (collectively, the “Platform”). Emirattest operates strictly as an <b>independent private document-clearing facilitator and service coordinator</b> under the UAE Department of Economy & Tourism (DET) Documents Clearing Services framework (Activity 8299.85).
              </p>
              <p>
                Emirattest is <b>not</b> a government authority, ministry, embassy, consulate, or judicial body. Final approval, rejection, stamping, visa issuance, equivalency recognition, or legalisation timing remains exclusively within the statutory discretion of the relevant UAE or foreign authorities (including UAE MOFA, ICP, GDRFA, MoHESR, MoJ, DET, and diplomatic missions).
              </p>

              <h3>2. Statutory Compliance (UAE Digital Commerce & Consumer Protection)</h3>
              <p>
                In compliance with <b>UAE Federal Decree-Law No. 14 of 2023 on Trading by Modern Technological Means</b> and <b>UAE Federal Law No. 15 of 2020 on Consumer Protection</b> (as amended, together with Cabinet Resolution No. 66 of 2023):
              </p>
              <ul>
                <li><b>Transparent Itemised Pricing:</b> Every quotation separates (a) Official Authority & Embassy pass-through charges (billed strictly at actual official cost with <b>0% markup or commission</b>), (b) Courier & physical logistics charges, (c) Emirattest or Vetted Partner service fees, and (d) UAE 5% Value Added Tax (VAT).</li>
                <li><b>UAE VAT Compliance (Federal Decree-Law No. 8 of 2017):</b> 5% UAE VAT applies strictly to Emirattest coordination/platform fees and taxable UAE courier/translation services, and is never applied illegally as a surcharge on exempt sovereign government disbursements.</li>
                <li><b>Zero Hidden Payment Surcharges:</b> No hidden debit/credit card surcharges are added at checkout.</li>
                <li><b>Explicit Variation Approval:</b> If an authority introduces a conditional requirement (e.g., extra verification, university confirmation, or missing page translation), Emirattest pauses spend and submits a written itemised variation requiring your explicit approval before charging any additional dirham.</li>
              </ul>

              <h3>3. Escrow / Split-Payment Disbursement Architecture</h3>
              <p>
                Client payments covering third-party government fees and vetted registered provider milestones are processed exclusively via UAE Central Bank (CBUAE) licensed Payment Service Providers (Circular No. 15/2021 — Retail Payment Services and Card Schemes Regulation) supporting regulated split-settlement and verifiable milestone release.
              </p>

              <h3>4. Original Document Custody, Courier Handover & Liability</h3>
              <ul>
                <li>All physical originals collected across the 7 Emirates are sealed in tamper-evident, numbered security pouches at pickup with dual-party photographic and timestamped digital custody proof.</li>
                <li>Return delivery requires identity verification of the named holder or an authorised recipient designated in advance via the Platform.</li>
                <li>While originals are in Emirattest’s direct physical custody (prior to surrender to a government authority or embassy counter), Emirattest maintains commercial transit protection and provides full re-issuance coordination support in the rare event of documented physical loss or damage caused by Emirattest negligence, subject to UAE Civil Transactions Law (Federal Law No. 5 of 1985).</li>
                <li>Emirattest is not liable for loss, damage, or processing delays occurring inside sovereign embassies, consulates, ministries, or third-party postal authorities beyond our operational control, though we actively escalate using official receipt numbers.</li>
              </ul>

              <h3>5. Client Responsibilities & Prohibited Submissions</h3>
              <p>
                You warrant that all certificates, identity documents, and corporate authorisations submitted are genuine, unaltered, and lawfully held by you or submitted with verifiable authority from the document holder. You agree never to share passwords or UAE Pass one-time verification codes (OTPs) with any staff member, courier, or automated channel.
              </p>

              <h3>6. Corporate Workspaces, Vetted Partners & Sponsored Labelling</h3>
              <p>
                Organisations using Business Workspaces must obtain explicit employee consent before collecting personal documents; HR administrators receive readiness visibility only and never gain access to unrelated personal or family files. All providers listed on the Platform pass 5-gate trade-licence and SLA vetting; any sponsored placement is transparently labelled and never overrides organic eligibility or on-time metrics.
              </p>

              <h3>7. Governing Law & Dispute Resolution</h3>
              <p>
                These Terms are governed by the laws of the United Arab Emirates as applicable in the Emirate of Dubai. Any dispute that cannot be resolved amicably through Emirattest’s formal complaints desk (acknowledged within 4 business hours, target resolution within 5 business days) shall be subject to the exclusive jurisdiction of the competent Courts of Dubai, United Arab Emirates.
              </p>
            </Card>
          )}

          {activeSlug === 'privacy' && (
            <Card style={{ padding: 30 }}>
              <h2 style={{ marginTop: 0 }}>1. UAE PDPL Governance & Data Controller</h2>
              <p>
                Emirattest processes personal data in strict alignment with <b>UAE Federal Decree-Law No. 45 of 2021 regarding the Protection of Personal Data (PDPL)</b> and UAE Federal Decree-Law No. 34 of 2021 on Combatting Rumours and Cybercrimes.
              </p>

              <h3>2. Zero-Storage Safe Vault Scanner Guarantee (0 Bytes Stored)</h3>
              <Alert kind="good">
                <b>Cryptographic Ephemeral Processing:</b> When you use the Mobile App or WhatsApp Menu 8 Safe Vault Scanner to evaluate document steps and costs (including for Educational / DIY purposes), your uploaded image or PDF is encrypted strictly inside volatile server RAM using a single-use <b>AES-256-GCM</b> key, inspected for structural integrity and route classification, and immediately overwritten with zero bytes (<code>buffer.fill(0)</code>) prior to returning the HTTP response. <b>Zero bytes of your certificate are ever written to disk, object storage, or SQLite.</b>
              </Alert>

              <h3>3. Categories of Personal Data Processed for Active Orders</h3>
              <ul>
                <li><b>Identity & Contact Data:</b> Full legal name, UAE/international phone number, email address, nationality, Emirates ID / passport details (strictly when required to process a confirmed order).</li>
                <li><b>Document & Custody Records:</b> Uploaded scans, official authority receipt numbers, tamper-evident pouch seal IDs, pickup/delivery addresses across the 7 Emirates, and SHA-256 tamper-evident completion seal proofs (note: public verification seals expose <b>zero PII</b>).</li>
                <li><b>Transaction & Audit Data:</b> Itemised invoices, payment verification tokens (full card numbers are never stored on Emirattest servers — handled exclusively by PCI-DSS / CBUAE-licensed payment processors), and hash-chained access logs.</li>
              </ul>

              <h3>4. Lawful Basis & Granular Opt-In Consent</h3>
              <p>
                Emirattest enforces separate, unbundled opt-in consent toggles inside your Account Settings and Cookie Preferences for: (a) Active Case Execution (contractual necessity), (b) Encrypted Vault Retention after case completion, (c) Document Expiry & Renewal Reminders (e.g., 90-day PCC / Visa Radar), (d) Authorised Partner Referrals, and (e) Marketing Communications. We never bundle marketing consent with essential service delivery.
              </p>

              <h3>5. Cross-Border Data Transfers</h3>
              <p>
                Where your requested attestation route requires physical or digital submission to an issuing country authority (e.g., India HRD/MEA, UK FCDO, Pakistan HEC, Philippines DFA, US State Dept, or foreign diplomatic missions), personal data transfers occur solely as strictly necessary for performing your requested contract under Articles 22–23 of the UAE PDPL, protected by contractual confidentiality and access logging.
              </p>

              <h3>6. Your Statutory Rights Under UAE PDPL (Articles 13–18)</h3>
              <ul>
                <li><b>Right to Access & Data Portability:</b> Download a machine-readable JSON/PDF export of your personal records directly from your Account Settings at any time.</li>
                <li><b>Right to Rectification & Restriction:</b> Correct inaccurate profile fields or restrict processing.</li>
                <li><b>Right to Erasure (“Right to be Forgotten”):</b> Request permanent deletion of personal files and scans once statutory UAE FTA tax-invoice retention (5 years under UAE Tax Procedures Law) and active custody obligations are satisfied.</li>
                <li><b>Right to Withdraw Consent & Human Review:</b> Withdraw optional consent anytime and request human review of any automated OCR pre-flight flag.</li>
              </ul>
              <p className="small muted">
                To exercise any PDPL right, use the self-service Privacy Controls in your Account Settings or email our Data Protection Officer at <b>privacy@emirattest.com</b>. You also retain the right to lodge a complaint with the UAE Data Office.
              </p>
            </Card>
          )}

          {activeSlug === 'refund-policy' && (
            <Card style={{ padding: 30 }}>
              <h2 style={{ marginTop: 0 }}>UAE Consumer-Compliant Cancellation, Variation & Refund Schedule</h2>
              <p>
                In full accordance with <b>UAE Federal Law No. 15 of 2020 on Consumer Protection</b> and <b>Federal Decree-Law No. 14 of 2023</b>, every cancellation and refund is logged with an explicit reason code, amount breakdown, and verifiable settlement timeline.
              </p>
              <div className="tablewrap mt mb">
                <table>
                  <thead>
                    <tr>
                      <th>Case Stage at Cancellation</th>
                      <th>Official Govt Pass-Through Fees</th>
                      <th>Emirattest Coordination Fee</th>
                      <th>Courier Charges</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><b>Before Pickup / Before Work Starts</b></td>
                      <td><b>100% Refunded</b></td>
                      <td><b>100% Refunded</b></td>
                      <td><b>100% Refunded</b></td>
                    </tr>
                    <tr>
                      <td><b>After Pickup, Before Authority Submission</b></td>
                      <td><b>100% Refunded</b></td>
                      <td><b>80% Refunded</b> (20% pre-flight review & admin)</td>
                      <td>Actual completed pickup + return courier deducted</td>
                    </tr>
                    <tr>
                      <td><b>After Paid Submission to Embassy / MOFA</b></td>
                      <td>Non-refundable by sovereign authority (receipt provided)</td>
                      <td>Pro-rata refund of unstarted downstream stages</td>
                      <td>Actual courier legs only</td>
                    </tr>
                    <tr>
                      <td><b>Rejection Due to Emirattest / Partner Error</b></td>
                      <td><b>100% Absorbed / Re-submitted at Emirattest cost</b></td>
                      <td><b>100% Refunded or Free Re-processing</b></td>
                      <td><b>100% Covered by Emirattest</b></td>
                    </tr>
                    <tr>
                      <td><b>Rejection Due to Undisclosed Forgery / Lamination / Authority Policy</b></td>
                      <td>Official authority receipt governs</td>
                      <td>Non-refundable for completed handling stage</td>
                      <td>Actual return courier applies</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <h3>Processing Timeline & Payment Method</h3>
              <ul>
                <li>Approved refunds are initiated within <b>3 business days</b> and settle to your original payment method (card or UAE bank IBAN) within <b>7 to 14 working days</b> depending on your issuing bank.</li>
                <li>If you decline a proposed price variation triggered by a conditional authority requirement, your case is paused immediately and all unspent authority deposits and unstarted service fees are refunded in full.</li>
              </ul>
            </Card>
          )}

          {activeSlug === 'disclaimer' && (
            <Card style={{ padding: 30 }}>
              <Alert kind="warn">
                <b>INDEPENDENT PRIVATE SERVICE NOTICE:</b> Emirattest.com is a private UAE document-clearing facilitator and technology platform. We are NOT affiliated with, endorsed by, or acting as an official portal of the UAE Ministry of Foreign Affairs (MOFA), Federal Authority for Identity, Citizenship, Customs & Port Security (ICP), GDRFA Dubai, Ministry of Higher Education & Scientific Research (MoHESR), Ministry of Justice (MoJ), DET, or any foreign embassy or consulate.
              </Alert>
              <h3>1. Direct Government Channels Always Remain Open</h3>
              <p>
                Applicants always have the legal right to submit documents directly to UAE MOFA (mofa.gov.ae), ICP, GDRFA Amer centres, or foreign diplomatic missions without using a private facilitator. Emirattest charges exclusively for optional route verification, pre-flight auditing, sealed doorstep collection/return, physical counter representation, bilingual tracking, and corporate workspace tools.
              </p>
              <h3>2. No Guarantee of Sovereign Authority Decisions</h3>
              <p>
                All processing durations shown on Emirattest.com are historical authority/partner estimates — never guaranteed sovereign turnaround commitments. Paying an expedited handling fee covers priority logistics and dedicated counter scheduling only; it does not influence or guarantee a government decision.
              </p>
              <h3>3. AI, OCR & Guidance Accuracy</h3>
              <p>
                Automated document verification, Pre-Submission Audits, Fee Transparency Checks, and our bilingual assistants provide structured operational guidance based on our dated route registry. Provisional fields always require human verification, and legal/immigration eligibility determinations remain exclusively with licensed UAE advocates or competent government authorities.
              </p>
              <h3>4. Zero Official Emblems & Anti-Scam Policy</h3>
              <p>
                Emirattest strictly refrains from displaying UAE national emblems, official coat-of-arms falcons, or lookalike government domains. Verify all payment links exclusively on <b>emirattest.com</b> — we will never request your UAE Pass OTP, bank PIN, or personal passwords via WhatsApp, SMS, or phone.
              </p>
            </Card>
          )}

          {activeSlug === 'aml-kyc' && (
            <Card style={{ padding: 30 }}>
              <h2 style={{ marginTop: 0 }}>UAE AML / CFT, Sanctions & Anti-Forgery Compliance</h2>
              <p>
                Emirattest enforces rigorous anti-money laundering (AML), counter-terrorist financing (CFT), and document integrity controls aligned with <b>UAE Federal Decree-Law No. 20 of 2018</b>, Cabinet Decision No. 10 of 2019, UAE Executive Office for Control & Non-Proliferation (EOCN) Targeted Financial Sanctions lists, and <b>UAE Federal Decree-Law No. 31 of 2021 (Penal Code)</b>.
              </p>
              <ul>
                <li><b>Zero Tolerance for Document Forgery or Tampering:</b> Any suspected counterfeit degree, forged stamp, altered civil record, or unauthorised power of attorney results in immediate service refusal, preservation of audit records, and mandatory referral to competent UAE authorities where required by law.</li>
                <li><b>5-Gate Vetted Partner Onboarding:</b> Every external attestation centre, legal translation office, and clearing partner listed on Emirattest.com undergoes verified DET/Freezone trade-licence checks, UBO/beneficial ownership screening, UAE corporate bank IBAN verification, custody SLA execution, and continuous mystery-order audits.</li>
                <li><b>Corporate B2B KYB Verification:</b> Organisation accounts requesting monthly consolidated credit terms undergo UAE Trade Licence, Establishment Card, and Authorised Signatory verification prior to credit limit activation.</li>
                <li><b>Sanctions & High-Risk Corridor Screening:</b> Commercial invoices, corporate POAs, and high-value cross-border legalisations are screened against UAE EOCN and UN consolidated sanctions lists prior to acceptance.</li>
              </ul>
            </Card>
          )}

          {activeSlug === 'cookies' && (
            <Card style={{ padding: 30 }}>
              <h2 style={{ marginTop: 0 }}>Cookie Policy & UAE PDPL Consent Manager</h2>
              <p>
                emirattest.com uses strictly necessary cookies to maintain authenticated sessions, CSRF protection, language selection (<span className="code">en</span>/<span className="code">ar</span>), and cart/estimator continuity. Optional analytics, expiry reminders, and communications are <b>disabled by default</b> until you explicitly opt in under UAE PDPL (Decree-Law 45/2021).
              </p>

              <div className="col mt2" style={{ gap: 14 }}>
                <Card className="flat tint">
                  <div className="row between">
                    <div>
                      <b>Strictly Necessary & Security Cookies</b>
                      <div className="tiny muted">Session authentication (<span className="code">httpOnly</span>), language toggle, anti-CSRF protection, and PDPL consent state. Always active.</div>
                    </div>
                    <Badge kind="green">Always Active</Badge>
                  </div>
                </Card>

                <Card className="flat">
                  <SpringToggle
                    checked={prefs.analytics}
                    onChange={(v) => setPrefs((p) => ({ ...p, analytics: v }))}
                    label="Privacy-Preserving Performance & Route Analytics"
                    hint="Helps us measure corridor page speed and estimator reliability without selling personal data."
                  />
                </Card>

                <Card className="flat">
                  <SpringToggle
                    checked={prefs.reminders}
                    onChange={(v) => setPrefs((p) => ({ ...p, reminders: v }))}
                    label="Document Expiry & Regulatory Alert Notifications"
                    hint="Allows local alert notifications for UAE MOFA / Golden Visa rule updates and 90-day PCC validity."
                  />
                </Card>

                <Card className="flat">
                  <SpringToggle
                    checked={prefs.marketing}
                    onChange={(v) => setPrefs((p) => ({ ...p, marketing: v }))}
                    label="Optional Offers & Corporate Desk Updates"
                    hint="Strictly opt-in. Unsubscribe with one click at any time."
                  />
                </Card>
              </div>

              <div className="row between mt2">
                <span className="tiny muted">
                  {prefs.updated_at ? `Last updated: ${new Date(prefs.updated_at).toLocaleString()}` : 'No custom preference saved yet (Essential Only default active).'}
                </span>
                <div className="row gap-s">
                  <button type="button" className="btn ghost sm" onClick={() => commitPrefs({ analytics: false, reminders: false, marketing: false })}>
                    Essential Only
                  </button>
                  <button type="button" className="btn sm" onClick={() => commitPrefs(prefs)}>
                    <BadgeCheck size={15} /> Save Preferences
                  </button>
                </div>
              </div>
            </Card>
          )}
        </article>
      </div>
    </div>
  );
}
