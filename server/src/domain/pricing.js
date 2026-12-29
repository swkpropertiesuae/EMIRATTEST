import { config } from '../config.js';
import { money, todayStr } from '../lib/util.js';
import { COURIER_FEE, EXPEDITE_COORDINATION_FEE, READINESS_REVIEW_FEE } from './catalog-data.js';
import { getService, getRoute } from './catalog.js';

export const PROCESSING_PER_DOC = 0;        // Zero hidden partner processing charges — only 1. Fixed Govt + 2. emirattest.com Platform (+ optional 3. Pickup)
export const INCLUDED_DOCS = 5;             // documents covered by one managed packet fee
export const EXTRA_DOC_FEE = 39;            // per extra document beyond 5 included in a packet
export const QUOTE_VALID_DAYS = 7;

/**
 * Build itemised lines. party: emirattest | authority | courier. kind: fee | pass_through.
 * Strictly separates:
 *   1. Fixed exact government / authority charges (0% markup)
 *   2. emirattest.com platform charge (+5% UAE VAT strictly on platform fee)
 *   3. Optional pickup & delivery (included ONLY when requested by client)
 */
export function buildLines({ service, route, docCount = 1, expedited = false, pickupEmirate, deliveryEmirate, business = false, readinessCredit = false, includeConditional = false }) {
  const svc = typeof service === 'string' ? getService(service) : service;
  const rt = typeof route === 'string' ? getRoute(route) : route;
  const lines = [];
  const feeBase = business ? svc.business_fee_aed : svc.base_fee_aed;
  if (feeBase > 0) {
    lines.push({
      code: 'service_fee',
      label: `${svc.name_en} — emirattest.com platform charge`,
      party: 'emirattest',
      kind: 'fee',
      amount: money(feeBase),
      basis: svc.pricing_basis === 'scoped' ? 'Scoped platform fee (confirmed in quotation)' : `Direct packet fee (covers up to ${INCLUDED_DOCS} docs)`,
    });
  }
  if (docCount > INCLUDED_DOCS && feeBase > 0) {
    const extra = docCount - INCLUDED_DOCS;
    lines.push({
      code: 'extra_docs',
      label: `Additional document handling (${extra} × AED ${business ? 19 : EXTRA_DOC_FEE})`,
      party: 'emirattest',
      kind: 'fee',
      amount: money(extra * (business ? 19 : EXTRA_DOC_FEE)),
      basis: `Covers up to ${INCLUDED_DOCS} documents per packet`,
    });
  }
  if (rt) {
    for (const st of rt.stages) {
      if (st.official_fee_aed <= 0) continue;
      const optional = st.necessity !== 'required';
      if (optional && !includeConditional) continue;
      if (st.necessity === 'unnecessary_if_done') continue;
      lines.push({
        code: `authority_${st.id}`,
        label: `${st.name} (official charge × ${docCount})`,
        party: 'authority',
        kind: 'pass_through',
        amount: money(st.official_fee_aed * docCount),
        basis: 'Fixed exact government charge — 0% markup',
        conditional: optional || undefined,
        stage: st.name,
      });
    }
  }
  if (pickupEmirate && COURIER_FEE[pickupEmirate] !== undefined) {
    lines.push({ code: 'courier_pickup', label: `Pickup (optional) — ${pickupEmirate}`, party: 'courier', kind: 'pass_through', amount: COURIER_FEE[pickupEmirate], basis: 'Optional doorstep collection (client request only)' });
  }
  if (deliveryEmirate && COURIER_FEE[deliveryEmirate] !== undefined) {
    lines.push({ code: 'courier_return', label: `Return delivery (optional) — ${deliveryEmirate}`, party: 'courier', kind: 'pass_through', amount: COURIER_FEE[deliveryEmirate], basis: 'Optional doorstep return (client request only)' });
  }
  if (expedited) {
    lines.push({ code: 'expedite', label: 'Priority counter handling', party: 'emirattest', kind: 'fee', amount: EXPEDITE_COORDINATION_FEE, basis: 'Prices priority coordination effort; authority decision timelines remain independent' });
  }
  if (readinessCredit) {
    lines.push({ code: 'readiness_credit', label: 'Credit: detailed readiness review already paid', party: 'emirattest', kind: 'fee', amount: -READINESS_REVIEW_FEE, basis: 'Credited toward the platform charge' });
  }
  return lines;
}

export function totals(lines) {
  const fee = money(lines.filter((l) => l.kind === 'fee').reduce((a, l) => a + l.amount, 0));
  const passThrough = money(lines.filter((l) => l.kind === 'pass_through' && !l.conditional).reduce((a, l) => a + l.amount, 0));
  const conditional = money(lines.filter((l) => l.conditional).reduce((a, l) => a + l.amount, 0));
  const vat = money(Math.max(fee, 0) * config.vatRate);
  return { subtotal_fee: fee, pass_through_total: passThrough, conditional_total: conditional, vat, total: money(fee + vat + passThrough) };
}

export const STANDARD_ASSUMPTIONS = [
  'Only two mandatory components apply: 1. Fixed exact government charges (0% markup) and 2. emirattest.com platform charge.',
  `VAT at ${config.vatRate * 100}% applies strictly to emirattest.com platform fees under UAE Federal Decree-Law No. 8 of 2017.`,
  'Optional pickup & delivery (Line 3) is added only if requested by the client.',
  'Timing figures are official authority processing estimates, not commitments.',
];
export const STANDARD_EXCLUSIONS = [
  'Charges arising from laminated, damaged, or inaccurate source documents',
  'Additional documents or route changes after acceptance (require your explicit approval)',
  'Official decisions: approval of every applicant or country route remains exclusively with the authority',
];

export function estimate(input) {
  const service = getService(input.serviceSlug);
  if (!service) return null;
  let routeSlug = input.routeSlug || service.default_route_slug;
  if (!input.routeSlug && input.apostille && service.slug === 'educational-attestation') {
    routeSlug = 'edu-degree-uae-to-abroad-apostille';
  }
  const route = routeSlug ? getRoute(routeSlug) : null;
  const lines = buildLines({ ...input, service, route, includeConditional: false });
  const t = totals(lines);
  const withConditional = totals(buildLines({ ...input, service, route, includeConditional: true }));
  const days = route ? route.stages.filter((s) => s.necessity !== 'unnecessary_if_done' && s.necessity !== 'conditional').reduce((a, s) => ({ min: a.min + s.min_days, max: a.max + s.max_days }), { min: 0, max: 0 }) : null;
  return {
    label: 'ESTIMATE', service: { slug: service.slug, name_en: service.name_en, name_ar: service.name_ar, pricing_basis: service.pricing_basis },
    route: route && { slug: route.slug, title_en: route.title_en, title_ar: route.title_ar, version: route.version, reviewed_on: route.reviewed_on, reviewer: route.reviewer, stale: route.freshness.stale, source_urls: route.source_urls, apostille_applicable: route.apostille_applicable },
    lines, ...t, max_total_with_conditional: withConditional.total, authority_estimate_days: days,
    assumptions: STANDARD_ASSUMPTIONS, exclusions: STANDARD_EXCLUSIONS, generated_on: todayStr(), currency: 'AED',
  };
}
