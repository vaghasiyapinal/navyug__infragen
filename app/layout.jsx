import '../css/variables.css';
import '../css/base.css';
import '../css/components.css';
import '../css/sections.css';

import Header from '../components/Header';
import Footer from '../components/Footer';
import LightboxModal from '../components/LightboxModal';
import SampleRequestModal from '../components/SampleRequestModal';
import WhatsAppFloat from '../components/WhatsAppFloat';
import { COMPANY } from '../lib/company';

export const metadata = {
  metadataBase: new URL('https://navyuginfragen.com'),
  title: {
    default: `Navyug Infragen | Precast Concrete Products & Infrastructure Solutions (${COMPANY.heritageStatement})`,
    template: '%s | Navyug Infragen',
  },
  description: `${COMPANY.heritageStatement}. Navyug Infragen is a premier Indian manufacturer of high-strength precast concrete products, paver blocks, and turnkey civil infrastructure solutions with units in Morbi and Ahmedabad.`,
  keywords: [
    'Navyug Infragen',
    'precast concrete',
    'paver blocks manufacturer Gujarat',
    'kerb stones India',
    'RE blocks',
    'retaining walls',
    'fuel station construction',
    'zero cement pavers',
    'uncarbon pavers',
    'fly ash bricks',
    'Morbi precast',
    'Ahmedabad precast',
  ],
  authors: [{ name: 'Navyug Infragen Private Limited' }],
  creator: 'Navyug Infragen Private Limited',
  publisher: 'Navyug Infragen Private Limited',
  category: 'Construction & Precast Concrete Manufacturing',
  applicationName: 'Navyug Infragen',
  alternates: { canonical: '/', languages: { 'en-IN': '/' } },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  formatDetection: { telephone: true, email: true, address: true },
  // Google Search Console HTML-tag verification: set NEXT_PUBLIC_GOOGLE_VERIFICATION in the host's env vars.
  verification: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION } : undefined,
  icons: {
    icon: '/assets/images/branding/navyug-logo-mark.png',
  },
  openGraph: {
    title: 'Navyug Infragen | Precast Concrete Products & Infrastructure Solutions',
    description: `Innovating Concrete. Sustaining Futures. ${COMPANY.heritageStatement}.`,
    url: 'https://navyuginfragen.com',
    siteName: 'Navyug Infragen',
    images: [
      {
        url: '/assets/images/manufacturing/nipl-plant-silo.jpg',
        width: 1200,
        height: 630,
        alt: 'Navyug Infragen Private Limited',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Navyug Infragen | Precast Concrete Products',
    description: `Innovating Concrete. Sustaining Futures. ${COMPANY.heritageStatement}.`,
    images: ['/assets/images/manufacturing/nipl-plant-silo.jpg'],
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#E2811C',
};

const SITE = 'https://navyuginfragen.com';

// Site-wide business data for Google (shown on every page). Single source: lib/company.js
const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'LocalBusiness'],
      '@id': `${SITE}/#organization`,
      name: COMPANY.legalName,
      alternateName: 'Navyug Infragen',
      url: `${SITE}/`,
      logo: `${SITE}/assets/images/branding/navyug-logo-full.jpeg`,
      image: `${SITE}/assets/images/manufacturing/nipl-plant-silo.jpg`,
      description: `${COMPANY.heritageStatement}. Manufacturer of precast concrete products, paver blocks, kerb stones and RE retaining wall blocks, with turnkey civil infrastructure services.`,
      email: COMPANY.email,
      telephone: COMPANY.contacts.map((c) => c.tel),
      foundingDate: String(COMPANY.foundedYear),
      taxID: COMPANY.gstin,
      areaServed: { '@type': 'Country', name: 'India' },
      priceRange: '$$',
      contactPoint: COMPANY.contacts.map((c) => ({
        '@type': 'ContactPoint',
        contactType: 'sales',
        name: c.name,
        telephone: c.tel,
        email: COMPANY.email,
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi', 'Gujarati'],
      })),
      address: COMPANY.addresses.map((a) => ({
        '@type': 'PostalAddress',
        streetAddress: a.street,
        addressLocality: a.locality,
        addressRegion: a.region,
        postalCode: a.postalCode,
        addressCountry: 'IN',
      })),
      award: [
        'First ISO 9001 in Saurashtra Kutch',
        'ISI Certified (IS 15658, CM/L - 7900132116)',
        'Udyog Bharati Award Winner',
        `Startup India Recognized Innovation (${COMPANY.uncarbonProductName})`,
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: `${SITE}/`,
      name: COMPANY.legalName,
      inLanguage: 'en-IN',
      publisher: { '@id': `${SITE}/#organization` },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }} />
        <Header />
        <main id="main-content">
          {children}
        </main>
        <Footer />
        <LightboxModal />
        <SampleRequestModal />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
