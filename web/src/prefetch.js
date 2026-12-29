// Non-blocking route chunk prefetchers triggered on nav hover/focus so lazy routes open in 0ms
const prefetched = new Set();

function runOnce(key, loader) {
  if (prefetched.has(key)) return;
  prefetched.add(key);
  loader().catch(() => prefetched.delete(key));
}

export const prefetchCommandCenter = () => runOnce('cc', () => import('./pages/CommandCenter.jsx'));
export const prefetchMobileApp = () => runOnce('mob', () => import('./pages/MobileApp.jsx'));
export const prefetchCountries = () => runOnce('cty', () => import('./components/CompetitorPlus.jsx'));
export const prefetchDownloadApk = () => runOnce('apk', () => import('./components/AppStoreBadges.jsx'));
export const prefetchAuth = () => runOnce('auth', () => import('./pages/auth.jsx'));
export const prefetchLegal = () => runOnce('legal', () => import('./pages/LegalSuite.jsx'));

export function prefetchForRoute(path = '') {
  if (!path) return;
  if (path.startsWith('/command-center') || path.startsWith('/compare')) return prefetchCommandCenter();
  if (path.startsWith('/mobile')) return prefetchMobileApp();
  if (path.startsWith('/countries')) return prefetchCountries();
  if (path.startsWith('/download-android')) return prefetchDownloadApk();
  if (path.startsWith('/login') || path.startsWith('/register') || path.startsWith('/whatsapp-demo')) return prefetchAuth();
  if (path.startsWith('/legal')) return prefetchLegal();
}
