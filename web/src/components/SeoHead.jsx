import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ROUTE_META = {
  '/': {
    title: 'emirattest.com — Attested in the UAE. Accepted Worldwide.',
    desc: 'Independent UAE document legalisation, MOFA attestation, worldwide Hague Apostille routing, MOJ-certified legal translation, Golden Visa documentation and corporate PRO services with 0% markup on official fees.',
  },
  '/services': {
    title: 'UAE Attestation, Legal Translation & Global Mobility Services | emirattest.com',
    desc: 'Educational, civil and commercial attestation, worldwide Hague Apostille routing, MOJ legal translation, Golden Visa and corporate PRO — 1. Fixed exact govt fees + 2. AED 39 platform charge.',
  },
  '/calculator': {
    title: 'UAE MOFA & Global Attestation Minimum Charge Calculator (AED) | emirattest.com',
    desc: 'Calculate transparent minimum attestation costs separating 1. Fixed exact official MOFA & embassy fees (0% markup) and 2. emirattest.com platform charge (AED 39 direct / AED 19 B2B). Optional pickup only if needed.',
  },
  '/countries': {
    title: 'Country-by-Country UAE Attestation & MOHESR Equivalency Guides | emirattest.com',
    desc: 'Exact home-country authorities, realistic timelines, MOHESR DataFlow/QuadraBay degree recognition vs MOE equivalency, and rejection traps for India, UK, USA, Philippines, Pakistan, Canada, Australia & EU.',
  },
  '/requirements': {
    title: 'UAE & Worldwide Document Attestation Requirements Registry | emirattest.com',
    desc: 'Verified stage-by-stage legalisation and Hague Apostille requirements for UAE inbound and worldwide outbound document corridors.',
  },
  '/mobile': {
    title: 'emirattest.com Mobile App (iOS & Android) & Zero-Storage Document Check',
    desc: 'Check certificates privately in AES-256-GCM volatile RAM (0 bytes saved), inspect exact steps and compare Emirattest Direct vs licensed clearing agents.',
  },
  '/command-center': {
    title: 'Document Verification & Fee Transparency Suite | emirattest.com',
    desc: 'Run pre-submission rejection checks, audit third-party fee quotes, verify digital vs physical legalisation routes, plan expiry timelines, and validate SHA-256 custody seals.',
  },
  '/business': {
    title: 'Corporate HR, Typing Centres & PRO Workspace | Emirattest.com',
    desc: 'Bulk CSV intake, role-based approval limits, employee PDPL privacy links, consolidated monthly invoices and scoped API for UAE organisations.',
  },
  '/track': {
    title: 'Track Your UAE Attestation or PRO Case | Emirattest.com',
    desc: 'Check live privacy-preserving case status, next action owner, and expected update window using your case reference and last 4 phone digits.',
  },
  '/trust': {
    title: 'Trust, UAE PDPL 45/2021 Privacy & CBUAE Escrow Accountability | Emirattest.com',
    desc: 'Learn how Emirattest separates official pass-through fees (0% markup), enforces UAE PDPL privacy, and vets registered clearing agents across 5 gates.',
  },
  '/os': {
    title: 'Emirattest OS — UAE Attestation, Consular & PRO Operating System',
    desc: 'Internal UAE operations command desk for counter runs, 17-state pipeline, sealed custody vault, 7-Emirate fleet and FTA VAT treasury.',
    noindex: true,
  },
  '/legal/terms': {
    title: 'Terms of Service (UAE Law) | Emirattest.com',
    desc: 'Commercial terms of service governed by UAE Federal Decree-Law No. 14 of 2023 (Digital Commerce) and Federal Law No. 15 of 2020 (Consumer Protection).',
  },
  '/legal/privacy': {
    title: 'Privacy Policy (UAE PDPL Decree-Law 45/2021) | Emirattest.com',
    desc: 'UAE Personal Data Protection Law privacy notice detailing lawful bases, Zero-Storage RAM scanning, cross-border safeguards and data subject rights.',
  },
  '/legal/refund-policy': {
    title: 'Cancellation, Variation & Refund Policy | Emirattest.com',
    desc: 'Transparent UAE refund policy separating refundable coordination fees from disbursed official authority receipts and dual-approval payout timelines.',
  },
  '/legal/disclaimer': {
    title: 'Independent Private Facilitator Disclaimer | Emirattest.com',
    desc: 'Official UAE non-government facilitator notice confirming Emirattest is not affiliated with MOFA, ICP, GDRFA, MOHRE, MoHESR or foreign embassies.',
  },
  '/legal/aml-kyc': {
    title: 'AML / KYC & Fraud Prevention Policy (UAE Decree-Law 20/2018) | Emirattest.com',
    desc: 'Identity verification, corporate authority-to-act controls, and anti-phishing protections across Emirattest.com.',
  },
  '/legal/cookies': {
    title: 'Cookie & Consent Preferences Policy | Emirattest.com',
    desc: 'Granular cookie and consent categories aligned with UAE PDPL 45/2021.',
  },
};

export function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const cleanPath = pathname.startsWith('/os') ? '/os' : pathname;
    const meta = ROUTE_META[cleanPath] || ROUTE_META['/'];
    document.title = meta.title;

    const setMeta = (selector, attr, val) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        const [k, v] = attr;
        el.setAttribute(k, v);
        document.head.appendChild(el);
      }
      el.setAttribute('content', val);
    };

    setMeta('meta[name="description"]', ['name', 'description'], meta.desc);
    setMeta('meta[property="og:title"]', ['property', 'og:title'], meta.title);
    setMeta('meta[property="og:description"]', ['property', 'og:description'], meta.desc);
    setMeta('meta[property="og:url"]', ['property', 'og:url'], `https://emirattest.com${pathname}`);
    setMeta('meta[name="robots"]', ['name', 'robots'], meta.noindex ? 'noindex, nofollow' : 'index, follow, max-snippet:-1, max-image-preview:large');

    let canon = document.querySelector('link[rel="canonical"]');
    if (!canon) {
      canon = document.createElement('link');
      canon.setAttribute('rel', 'canonical');
      document.head.appendChild(canon);
    }
    canon.setAttribute('href', `https://emirattest.com${pathname === '/' ? '/' : pathname}`);

    // Dynamic BreadcrumbList JSON-LD for SEO/AEO/GEO
    const segments = pathname.split('/').filter(Boolean);
    const crumbs = [
      { '@type': 'ListItem', position: 1, name: 'Emirattest.com', item: 'https://emirattest.com/' },
      ...segments.map((seg, i) => ({
        '@type': 'ListItem',
        position: i + 2,
        name: seg.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
        item: `https://emirattest.com/${segments.slice(0, i + 1).join('/')}`,
      })),
    ];
    let ld = document.getElementById('emirattest-breadcrumb-ld');
    if (!ld) {
      ld = document.createElement('script');
      ld.id = 'emirattest-breadcrumb-ld';
      ld.type = 'application/ld+json';
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs });
  }, [pathname]);

  return null;
}
