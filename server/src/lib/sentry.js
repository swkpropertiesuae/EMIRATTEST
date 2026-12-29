import { config } from '../config.js';

let Sentry = null;

const SENSITIVE_KEYS = /password|secret|token|authorization|cookie|passport|emirates_id|eid|otp|filebase64|base64|card|cvc|iban/i;

function scrubObject(obj, depth = 0) {
  if (!obj || typeof obj !== 'object' || depth > 4) return obj;
  if (Array.isArray(obj)) return obj.map((v) => scrubObject(v, depth + 1));
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    if (SENSITIVE_KEYS.test(k)) {
      out[k] = '[REDACTED_PDPL]';
    } else if (v && typeof v === 'object') {
      out[k] = scrubObject(v, depth + 1);
    } else {
      out[k] = v;
    }
  }
  return out;
}

/**
 * Enterprise Sentry error & performance telemetry (UAE PDPL scrubbed).
 * Activated automatically when SENTRY_DSN is set (Sentry SaaS or self-hosted GlitchTip).
 */
export async function initSentry() {
  if (!config.observability.sentryDsn) return null;
  Sentry = await import('@sentry/node');
  Sentry.init({
    dsn: config.observability.sentryDsn,
    environment: config.observability.sentryEnvironment,
    release: config.observability.sentryRelease,
    tracesSampleRate: Number.isFinite(config.observability.sentryTracesSampleRate)
      ? config.observability.sentryTracesSampleRate
      : 0.1,
    sendDefaultPii: false,
    beforeSend(event) {
      if (event.request?.headers) event.request.headers = scrubObject(event.request.headers);
      if (event.request?.data) event.request.data = scrubObject(event.request.data);
      if (event.extra) event.extra = scrubObject(event.extra);
      if (event.user) {
        event.user = { id: event.user.id, role: event.user.role };
      }
      return event;
    },
  });
  return Sentry;
}

export function captureError(err, ctx = {}) {
  if (!Sentry) return;
  Sentry.withScope((scope) => {
    const safeCtx = scrubObject(ctx);
    for (const [k, v] of Object.entries(safeCtx)) scope.setExtra(k, v);
    if (safeCtx.role) scope.setTag('actor_role', String(safeCtx.role));
    if (safeCtx.path) scope.setTag('http_path', String(safeCtx.path));
    scope.setTag('aws_region', config.aws?.region || 'me-central-1');
    Sentry.captureException(err);
  });
}
