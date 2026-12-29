import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AuthProvider, Protected, useAuth, homeFor } from './auth.jsx';
import { I18nProvider, useI18n } from './i18n.jsx';
import { Spinner, ToastProvider } from './ui.jsx';
import { PublicLayout, Home, Services, ServiceDetail, Calculator, Requirements, Business, TrackPublic, Trust, Legal } from './pages/public.jsx';
import { SeoHead } from './components/SeoHead.jsx';

// Route-level code splitting for fast mobile & desktop First Contentful Paint
const CountriesPage = lazy(() => import('./components/CompetitorPlus.jsx').then((m) => ({ default: m.CountriesPage })));
const AndroidApkDownloadPage = lazy(() => import('./components/AppStoreBadges.jsx').then((m) => ({ default: m.AndroidApkDownloadPage })));
const CommandCenter = lazy(() => import('./pages/CommandCenter.jsx').then((m) => ({ default: m.CommandCenter })));
const MobileApp = lazy(() => import('./pages/MobileApp.jsx').then((m) => ({ default: m.MobileApp })));
const EmirattestOS = lazy(() => import('./pages/EmirattestOS.jsx').then((m) => ({ default: m.EmirattestOS })));
const Login = lazy(() => import('./pages/auth.jsx').then((m) => ({ default: m.Login })));
const Register = lazy(() => import('./pages/auth.jsx').then((m) => ({ default: m.Register })));
const Demo = lazy(() => import('./pages/auth.jsx').then((m) => ({ default: m.Demo })));
const Pay = lazy(() => import('./pages/auth.jsx').then((m) => ({ default: m.Pay })));
const Invite = lazy(() => import('./pages/auth.jsx').then((m) => ({ default: m.Invite })));
const WhatsAppDemo = lazy(() => import('./pages/auth.jsx').then((m) => ({ default: m.WhatsAppDemo })));
const ForgotPassword = lazy(() => import('./pages/account.jsx').then((m) => ({ default: m.ForgotPassword })));
const ResetPassword = lazy(() => import('./pages/account.jsx').then((m) => ({ default: m.ResetPassword })));
const VerifyEmail = lazy(() => import('./pages/account.jsx').then((m) => ({ default: m.VerifyEmail })));

const Shell = lazy(() => import('./app/Shell.jsx').then((m) => ({ default: m.Shell })));
const CaseDetail = lazy(() => import('./app/case.jsx'));
const Dashboard = lazy(() => import('./app/customer.jsx').then((m) => ({ default: m.Dashboard })));
const Requests = lazy(() => import('./app/customer.jsx').then((m) => ({ default: m.Requests })));
const NewRequest = lazy(() => import('./app/customer.jsx').then((m) => ({ default: m.NewRequest })));
const Documents = lazy(() => import('./app/customer.jsx').then((m) => ({ default: m.Documents })));
const Family = lazy(() => import('./app/customer.jsx').then((m) => ({ default: m.Family })));
const Planner = lazy(() => import('./app/customer.jsx').then((m) => ({ default: m.Planner })));
const Bookings = lazy(() => import('./app/customer.jsx').then((m) => ({ default: m.Bookings })));
const Settings = lazy(() => import('./app/customer.jsx').then((m) => ({ default: m.Settings })));
const Search = lazy(() => import('./app/customer.jsx').then((m) => ({ default: m.Search })));

const OrgLayout = lazy(() => import('./app/org.jsx').then((m) => ({ default: m.OrgLayout })));
const OrgOverview = lazy(() => import('./app/org.jsx').then((m) => ({ default: m.OrgOverview })));
const OrgCases = lazy(() => import('./app/org.jsx').then((m) => ({ default: m.OrgCases })));
const OrgBulk = lazy(() => import('./app/org.jsx').then((m) => ({ default: m.OrgBulk })));
const OrgEmployees = lazy(() => import('./app/org.jsx').then((m) => ({ default: m.OrgEmployees })));
const OrgPurchasing = lazy(() => import('./app/org.jsx').then((m) => ({ default: m.OrgPurchasing })));
const OrgBilling = lazy(() => import('./app/org.jsx').then((m) => ({ default: m.OrgBilling })));
const OrgReports = lazy(() => import('./app/org.jsx').then((m) => ({ default: m.OrgReports })));
const OrgTeam = lazy(() => import('./app/org.jsx').then((m) => ({ default: m.OrgTeam })));
const OrgIntegrations = lazy(() => import('./app/org.jsx').then((m) => ({ default: m.OrgIntegrations })));

const ProviderHome = lazy(() => import('./app/provider.jsx').then((m) => ({ default: m.ProviderHome })));
const ProviderCase = lazy(() => import('./app/provider.jsx').then((m) => ({ default: m.ProviderCase })));
const ProviderProfile = lazy(() => import('./app/provider.jsx').then((m) => ({ default: m.ProviderProfile })));
const ProviderSettlements = lazy(() => import('./app/provider.jsx').then((m) => ({ default: m.ProviderSettlements })));

const AgentHome = lazy(() => import('./app/agent.jsx').then((m) => ({ default: m.AgentHome })));
const AgentTask = lazy(() => import('./app/agent.jsx').then((m) => ({ default: m.AgentTask })));

const OpsDashboard = lazy(() => import('./app/ops.jsx').then((m) => ({ default: m.OpsDashboard })));
const OpsCases = lazy(() => import('./app/ops.jsx').then((m) => ({ default: m.OpsCases })));
const OpsCase = lazy(() => import('./app/ops.jsx').then((m) => ({ default: m.OpsCase })));
const OpsNetwork = lazy(() => import('./app/ops.jsx').then((m) => ({ default: m.OpsNetwork })));
const OpsRegistry = lazy(() => import('./app/ops.jsx').then((m) => ({ default: m.OpsRegistry })));
const OpsProviders = lazy(() => import('./app/ops.jsx').then((m) => ({ default: m.OpsProviders })));
const OpsSupport = lazy(() => import('./app/ops.jsx').then((m) => ({ default: m.OpsSupport })));
const OpsFinance = lazy(() => import('./app/ops.jsx').then((m) => ({ default: m.OpsFinance })));
const OpsAdmin = lazy(() => import('./app/ops.jsx').then((m) => ({ default: m.OpsAdmin })));
const OpsAudit = lazy(() => import('./app/ops.jsx').then((m) => ({ default: m.OpsAudit })));
const OpsSettings = lazy(() => import('./app/ops.jsx').then((m) => ({ default: m.OpsSettings })));
const OpsPrivacy = lazy(() => import('./app/ops.jsx').then((m) => ({ default: m.OpsPrivacy })));
const OpsSystem = lazy(() => import('./app/ops.jsx').then((m) => ({ default: m.OpsSystem })));

function PageLoader() {
  return (
    <div style={{ minHeight: '42vh', display: 'grid', placeItems: 'center', padding: 32 }}>
      <Spinner />
    </div>
  );
}

function CustomerShell() {
  const { t } = useI18n(); const { orgs } = useAuth();
  const menu = [{ to: '/app', icon: 'home', label: t('dashboard'), short: 'Home', end: true }, { to: '/app/requests', icon: 'list', label: t('requests'), short: 'Requests' }, { to: '/app/new', icon: 'plus', label: t('new_request'), short: 'New' }, { to: '/app/documents', icon: 'file', label: t('documents'), short: 'Docs' }, { to: '/app/family', icon: 'family', label: t('family'), short: 'Family' }, { to: '/app/planner', icon: 'calendar', label: t('planner'), short: 'Plan' }, { to: '/app/bookings', icon: 'plane', label: t('bookings'), short: 'Book' }, { to: '/app/search', icon: 'search', label: 'Search', short: 'Search' },
    ...orgs.map((o) => ({ to: `/app/business/${o.id}`, icon: 'building', label: o.name, short: 'Business' })), { to: '/app/settings', icon: 'settings', label: t('settings'), short: 'Settings' }];
  return <Shell menu={menu} bottom={[menu[0], menu[1], menu[2], menu[4], menu[menu.length - 1]]} title="Emirattest" />;
}
const providerMenu = [{ to: '/provider', icon: 'list', label: 'Assignments', end: true }, { to: '/provider/profile', icon: 'building', label: 'Profile & coverage', short: 'Profile' }, { to: '/provider/settlements', icon: 'coin', label: 'Settlements', short: 'Money' }];
const agentMenu = [{ to: '/agent', icon: 'truck', label: 'My tasks', end: true, short: 'Tasks' }];
function OpsShell() {
  const { user } = useAuth(); const fin = user.role === 'finance';
  const menu = fin ? [{ to: '/os', icon: 'shield', label: 'Emirattest OS', short: 'OS' }, { to: '/ops/finance', icon: 'coin', label: 'Finance', short: 'Finance' }, { to: '/ops/audit', icon: 'shield', label: 'Audit log', short: 'Audit' }] : [{ to: '/os', icon: 'shield', label: 'Emirattest OS', short: 'OS' }, { to: '/ops', icon: 'chart', label: 'Overview', end: true }, { to: '/ops/cases', icon: 'list', label: 'Case queue', short: 'Cases' }, { to: '/ops/network', icon: 'truck', label: 'Field network', short: 'Network' }, { to: '/ops/registry', icon: 'stamp', label: 'Registry', short: 'Registry' }, { to: '/ops/providers', icon: 'building', label: 'Providers', short: 'Partners' }, { to: '/ops/support', icon: 'chat', label: 'Support', short: 'Support' }, ...(user.role === 'admin' ? [{ to: '/ops/finance', icon: 'coin', label: 'Finance', short: 'Finance' }, { to: '/ops/admin', icon: 'users', label: 'Users & orgs', short: 'Users' }, { to: '/ops/audit', icon: 'shield', label: 'Audit log', short: 'Audit' }, { to: '/ops/privacy', icon: 'shield', label: 'Privacy requests', short: 'Privacy' }, { to: '/ops/system', icon: 'chart', label: 'System & backups', short: 'System' }, { to: '/ops/settings', icon: 'settings', label: 'Settings', short: 'Settings' }] : user.role === 'ops' ? [{ to: '/ops/audit', icon: 'shield', label: 'Audit log', short: 'Audit' }] : [])];
  return <Shell menu={menu} title={`Operations · ${user.role}`} />;
}
function Landing() { const { user, loading } = useAuth(); return loading ? null : <Navigate to={homeFor(user)} replace />; }
function SW() { useEffect(() => { if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !window.Capacitor?.isNativePlatform?.()) navigator.serviceWorker.register('/sw.js').catch(() => {}); }, []); return null; }

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
    <BrowserRouter>
      <I18nProvider>
        <ToastProvider>
          <AuthProvider>
            <SW />
            <SeoHead />
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route element={<PublicLayout />}>
                  <Route index element={<Home />} />
                  <Route path="services" element={<Services />} />
                  <Route path="services/:slug" element={<ServiceDetail />} />
                  <Route path="calculator" element={<Calculator />} />
                  <Route path="countries" element={<CountriesPage />} />
                  <Route path="requirements" element={<Requirements />} />
                  <Route path="business" element={<Business />} />
                  <Route path="track" element={<TrackPublic />} />
                  <Route path="trust" element={<Trust />} />
                  <Route path="command-center" element={<CommandCenter />} />
                  <Route path="compare" element={<CommandCenter />} />
                  <Route path="mobile" element={<MobileApp />} />
                  <Route path="download-android" element={<AndroidApkDownloadPage />} />
                  <Route path="legal/:doc" element={<Legal />} />
                  <Route path="login" element={<Login />} />
                  <Route path="register" element={<Register />} />
                  <Route path="forgot-password" element={<ForgotPassword />} />
                  <Route path="reset-password" element={<ResetPassword />} />
                  <Route path="verify-email" element={<VerifyEmail />} />
                  <Route path="demo" element={<Demo />} />
                  <Route path="whatsapp-demo" element={<WhatsAppDemo />} />
                  <Route path="pay/:token" element={<Pay />} />
                  <Route path="invite/:token" element={<Invite />} />
                </Route>
                <Route path="/app" element={<Protected roles={['customer']}><CustomerShell /></Protected>}>
                  <Route index element={<Dashboard />} />
                  <Route path="requests" element={<Requests />} />
                  <Route path="new" element={<NewRequest />} />
                  <Route path="cases/:id" element={<CaseDetail />} />
                  <Route path="documents" element={<Documents />} />
                  <Route path="family" element={<Family />} />
                  <Route path="planner" element={<Planner />} />
                  <Route path="bookings" element={<Bookings />} />
                  <Route path="settings" element={<Settings />} />
                  <Route path="search" element={<Search />} />
                  <Route path="business/:id" element={<OrgLayout />}>
                    <Route index element={<OrgOverview />} />
                    <Route path="cases" element={<OrgCases />} />
                    <Route path="bulk" element={<OrgBulk />} />
                    <Route path="employees" element={<OrgEmployees />} />
                    <Route path="purchasing" element={<OrgPurchasing />} />
                    <Route path="billing" element={<OrgBilling />} />
                    <Route path="reports" element={<OrgReports />} />
                    <Route path="team" element={<OrgTeam />} />
                    <Route path="integrations" element={<OrgIntegrations />} />
                  </Route>
                </Route>
                <Route path="/provider" element={<Protected roles={['provider']}><Shell menu={providerMenu} title="Provider portal" /></Protected>}>
                  <Route index element={<ProviderHome />} />
                  <Route path="cases/:id" element={<ProviderCase />} />
                  <Route path="profile" element={<ProviderProfile />} />
                  <Route path="settlements" element={<ProviderSettlements />} />
                </Route>
                <Route path="/agent" element={<Protected roles={['agent']}><Shell menu={agentMenu} title="Field agent" /></Protected>}>
                  <Route index element={<AgentHome />} />
                  <Route path="tasks/:id" element={<AgentTask />} />
                </Route>
                <Route path="/os/*" element={<Protected roles={['support', 'ops', 'finance', 'admin']}><EmirattestOS /></Protected>} />
                <Route path="/ops" element={<Protected roles={['support', 'ops', 'finance', 'admin']}><OpsShell /></Protected>}>
                  <Route index element={<OpsDashboard />} />
                  <Route path="cases" element={<OpsCases />} />
                  <Route path="cases/:id" element={<OpsCase />} />
                  <Route path="network" element={<OpsNetwork />} />
                  <Route path="registry" element={<OpsRegistry />} />
                  <Route path="providers" element={<OpsProviders />} />
                  <Route path="support" element={<OpsSupport />} />
                  <Route path="finance" element={<OpsFinance />} />
                  <Route path="admin" element={<OpsAdmin />} />
                  <Route path="audit" element={<OpsAudit />} />
                  <Route path="settings" element={<OpsSettings />} />
                  <Route path="privacy" element={<OpsPrivacy />} />
                  <Route path="system" element={<OpsSystem />} />
                </Route>
                <Route path="*" element={<Landing />} />
              </Routes>
            </Suspense>
          </AuthProvider>
        </ToastProvider>
      </I18nProvider>
    </BrowserRouter>
    </MotionConfig>
  );
}
