/**
 * UAE PDPL-Compliant Digital Marketing, Analytics & Conversion Telemetry Loader.
 * Supports Google Tag Manager (VITE_GTM_ID), Google Analytics 4 (VITE_GA4_ID),
 * Meta Pixel (VITE_META_PIXEL_ID), and LinkedIn Insight Tag (VITE_LINKEDIN_PARTNER_ID).
 *
 * Strictly opt-in under UAE Federal Decree-Law No. 45 of 2021 (PDPL):
 * No third-party ad/analytics scripts load until consent is granted via the PDPL Consent Banner.
 */

const GTM_ID = import.meta.env?.VITE_GTM_ID || '';
const GA4_ID = import.meta.env?.VITE_GA4_ID || '';
const META_PIXEL_ID = import.meta.env?.VITE_META_PIXEL_ID || '';
const LINKEDIN_ID = import.meta.env?.VITE_LINKEDIN_PARTNER_ID || '';

let loaded = { gtm: false, ga4: false, meta: false, linkedin: false };

function readConsent() {
  try {
    const raw = localStorage.getItem('emt_pdpl_consent_v1');
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return { analytics: false, marketing: false };
}

function injectScript(src, attrs = {}) {
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  for (const [k, v] of Object.entries(attrs)) s.setAttribute(k, v);
  document.head.appendChild(s);
}

function bootAllowedTags(consent) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];

  if (consent.analytics && GTM_ID && !loaded.gtm) {
    loaded.gtm = true;
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    injectScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`);
  }

  if (consent.analytics && GA4_ID && !loaded.ga4) {
    loaded.ga4 = true;
    window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA4_ID, { anonymize_ip: true, send_page_view: true });
    injectScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`);
  }

  if (consent.marketing && META_PIXEL_ID && !loaded.meta) {
    loaded.meta = true;
    if (!window.fbq) {
      const fbq = function fbq() { fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments); };
      fbq.queue = [];
      fbq.loaded = true;
      fbq.version = '2.0';
      window.fbq = fbq;
      injectScript('https://connect.facebook.net/en_US/fbevents.js');
    }
    window.fbq('init', META_PIXEL_ID);
    window.fbq('track', 'PageView');
  }

  if (consent.marketing && LINKEDIN_ID && !loaded.linkedin) {
    loaded.linkedin = true;
    window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
    window._linkedin_data_partner_ids.push(LINKEDIN_ID);
    injectScript('https://snap.licdn.com/li.lms-analytics/insight.min.js');
  }
}

export function trackMarketingEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;
  const consent = readConsent();
  if (!consent.analytics && !consent.marketing) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: eventName, ...params });
  if (typeof window.gtag === 'function' && consent.analytics) {
    window.gtag('event', eventName, params);
  }
  if (typeof window.fbq === 'function' && consent.marketing) {
    window.fbq('trackCustom', eventName, params);
  }
}

export function initMarketing() {
  if (typeof window === 'undefined') return;
  bootAllowedTags(readConsent());
  window.addEventListener('emt-consent-updated', (e) => {
    bootAllowedTags(e.detail || readConsent());
  });
}
