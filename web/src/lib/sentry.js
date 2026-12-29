/**
 * Lightweight, UAE PDPL-scrubbed frontend Sentry reporter.
 * Zero extra bundle weight; activates automatically when VITE_SENTRY_DSN is set at build time.
 * Captures unhandled React ErrorBoundary crashes, window errors, and unhandled promise rejections.
 */

const DSN = import.meta.env?.VITE_SENTRY_DSN || '';
const ENV = import.meta.env?.VITE_SENTRY_ENVIRONMENT || (import.meta.env?.PROD ? 'production' : 'development');
const RELEASE = import.meta.env?.VITE_SENTRY_RELEASE || 'emirattest-web@1.0.0';

let parsed = null;
function parseDsn(raw) {
  if (!raw) return null;
  try {
    const u = new URL(raw);
    const projectId = u.pathname.replace(/^\/+/, '').split('/')[0];
    if (!u.username || !projectId) return null;
    return {
      envelopeUrl: `${u.protocol}//${u.host}/api/${projectId}/envelope/`,
      dsn: raw,
      publicKey: u.username,
    };
  } catch {
    return null;
  }
}

function scrubString(val) {
  return String(val || '')
    .replace(/\b\d{3}-\d{4}-\d{7}-\d\b/g, '[REDACTED_EID]')
    .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, '[REDACTED_EMAIL]')
    .replace(/(?:\+971|00971|05)\d[\d\s-]{6,11}/g, '[REDACTED_PHONE]');
}

export function captureFrontendError(err, extra = {}) {
  if (!parsed) return;
  try {
    const message = scrubString(err?.message || String(err || 'Unknown frontend error'));
    const stack = scrubString(err?.stack || '');
    const eventId = (crypto?.randomUUID?.() || `${Date.now()}${Math.random()}`).replace(/-/g, '').slice(0, 32);
    const header = JSON.stringify({
      event_id: eventId,
      dsn: parsed.dsn,
      sent_at: new Date().toISOString(),
    });
    const itemHeader = JSON.stringify({ type: 'event' });
    const payload = JSON.stringify({
      event_id: eventId,
      timestamp: Date.now() / 1000,
      platform: 'javascript',
      level: 'error',
      environment: ENV,
      release: RELEASE,
      tags: {
        app: 'emirattest-web',
        route: window.location?.pathname || '/',
      },
      request: {
        url: `${window.location?.origin || ''}${window.location?.pathname || '/'}`,
        headers: { 'User-Agent': navigator.userAgent },
      },
      exception: {
        values: [
          {
            type: err?.name || 'Error',
            value: message,
            mechanism: { type: extra.source || 'generic', handled: true },
          },
        ],
      },
      extra: {
        ...extra,
        stackPreview: stack.slice(0, 1200),
      },
    });
    const body = `${header}\n${itemHeader}\n${payload}`;
    if (navigator.sendBeacon) {
      navigator.sendBeacon(parsed.envelopeUrl, new Blob([body], { type: 'text/plain;charset=UTF-8' }));
    } else {
      fetch(parsed.envelopeUrl, { method: 'POST', body, keepalive: true }).catch(() => {});
    }
  } catch {
    // Telemetry must never break user flows
  }
}

export function initFrontendSentry() {
  parsed = parseDsn(DSN);
  if (!parsed || typeof window === 'undefined') return;
  window.addEventListener('error', (event) => {
    captureFrontendError(event.error || new Error(event.message || 'Window error'), { source: 'window.onerror' });
  });
  window.addEventListener('unhandledrejection', (event) => {
    captureFrontendError(event.reason || new Error('Unhandled promise rejection'), { source: 'unhandledrejection' });
  });
}
