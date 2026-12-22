import Link from 'next/link';
import ContactForm from '../../components/ContactForm';
import { COMPANY } from '../../lib/company';
import { withSocial } from '../../lib/seo';

export const metadata = withSocial({
  title: 'Contact Us & Tender Inquiries',
  description: 'Contact Navyug Infragen for paver blocks, kerb stones, RE walls and fuel station projects. Call us or send an inquiry for a quick quote.',
  alternates: {
    canonical: 'https://navyuginfragen.com/contact',
  },
}, '/contact', '/assets/images/manufacturing/morbi-plant.jpg');

const PhoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
  </svg>
);

const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <polyline points="3 7 12 13 21 7" />
  </svg>
);

export default function ContactPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        '@id': 'https://navyuginfragen.com/contact',
        url: 'https://navyuginfragen.com/contact',
        name: 'Contact Navyug Infragen Private Limited',
        description: 'Corporate headquarters and manufacturing plant contact points in Morbi and Ahmedabad, Gujarat.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://navyuginfragen.com/' },
          { '@type': 'ListItem', position: 2, name: 'Contact Us', item: 'https://navyuginfragen.com/contact' },
        ],
      },
      {
        '@type': 'LocalBusiness',
        name: 'Navyug Infragen Private Limited',
        image: 'https://navyuginfragen.com/assets/images/branding/navyug-logo-full.jpeg',
        email: COMPANY.email,
        telephone: COMPANY.contacts.map((c) => c.tel),
        taxID: COMPANY.gstin,
        address: COMPANY.addresses.map((a) => ({
          '@type': 'PostalAddress',
          streetAddress: a.street,
          addressLocality: a.locality,
          addressRegion: a.region,
          postalCode: a.postalCode,
          addressCountry: 'IN',
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ======================================================================
          PAGE HERO / BREADCRUMB
          ====================================================================== */}
      <section className="page-hero page-hero--contact">
        <div className="page-hero-bg">
          <img src="/assets/images/about/factory-exterior.jpeg" alt="Contact Navyug Infragen" />
        </div>
        <div className="page-hero-overlay"></div>

        <div className="container page-hero-content">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">Contact Us</span>
          </nav>
          <h1 className="page-hero-title">Let's Build Something Lasting Together</h1>
          <p className="page-hero-desc">
            Connect with our engineering and project teams for technical bill-of-quantities, custom mold specifications, certified lab reports, or tender procurement across India.
          </p>
          <div className="page-hero-badges">
            <span className="page-hero-pill highlight">Morbi Plant</span>
            <span className="page-hero-pill">Ahmedabad Facility</span>
            <span className="page-hero-pill">Rapid Turnaround</span>
            <span className="page-hero-pill">Pan-India Dispatch</span>
          </div>
        </div>
      </section>

      {/* ======================================================================
          CONTACT DETAILS & FORM
          ====================================================================== */}
      <section className="section" id="contact-details">
        <div className="container">
          <div id="get-in-touch" className="contact-anchor contact-intro">
            <div className="section-tag">GET IN TOUCH / PROCUREMENT</div>
            <h2>Direct Factory &amp; Corporate Access</h2>
            <p>
              Connect directly with our corporate engineering desk for precast product procurement, custom chequered tile specifications, RE wall retaining systems, or turnkey contract infrastructure works across India.
            </p>
          </div>

          <div className="contact-people-grid">
            {COMPANY.contacts.map((c) => (
              <div className="contact-card contact-person-card" key={c.tel}>
                <div className="contact-person-header">
                  <span className="contact-tile-icon"><PhoneIcon /></span>
                  <div>
                    <div className="contact-person-role">Direct Contact</div>
                    <h4>{c.name}</h4>
                  </div>
                </div>
                <div className="contact-person-links">
                  <a className="contact-link-row" href={`tel:${c.tel}`}>
                    <PhoneIcon />
                    <span>{c.phone}</span>
                  </a>
                  <a className="contact-link-row" href={`mailto:${COMPANY.email}`}>
                    <MailIcon />
                    <span>{COMPANY.email}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
          <p className="contact-note">
            Official Email:{' '}
            <a href={`mailto:${COMPANY.email}`} className="contact-form-email">{COMPANY.email}</a>
            {' '}&middot; Response within 24 business hours &middot; Pan-India freight support
          </p>

          <div className="contact-grid contact-grid--page">
            <div className="contact-info-col">
              {COMPANY.addresses.map((a) => (
                <section className="contact-card" id={`location-${a.id}`} key={a.id} aria-label={a.label}>
                  <h4>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2" aria-hidden="true">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {a.label}
                  </h4>
                  <address className="contact-address">
                    {a.lines.map((l) => <span key={l}>{l}</span>)}
                  </address>
                  {a.mapUrl && (
                    <a
                      href={a.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-address-map"
                    >
                      View on Google Maps &rarr;
                    </a>
                  )}
                </section>
              ))}

              <div className="contact-card">
                <h4>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  Company Credentials
                </h4>
                <dl className="contact-facts">
                  {[
                    ['Corporate Identity', COMPANY.legalName],
                    ['GSTIN', COMPANY.gstin],
                    ['Group of Companies', 'Hi Tech Engineers & Navyug Tiles'],
                    ['Establishment', COMPANY.heritageStatement],
                    ['ISI Certification', 'CM/L - 7900132116 (IS 15658)'],
                    ['Quality Standard', 'First ISO 9001 in Saurashtra Kutch'],
                  ].map(([term, value]) => (
                    <div key={term}>
                      <dt>{term}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* ======================================================================
          FINAL BRAND STATEMENT
          ====================================================================== */}
      <section className="closing-statement-section" id="brand-statement">
        <div className="container-narrow">
          <img loading="lazy" decoding="async" src="/assets/images/branding/navyug-logo-closing.png" alt="Navyug Infragen Emblem" className="closing-logo" />
          <blockquote className="closing-quote">
            &ldquo;We turn creative ideas into reality, bringing innovation, precision, and commitment to every project we take on.
            {' '}{COMPANY.heritageStatement}. We create concrete products that are market-ready and future-responsible, ensuring every solution we deliver supports a sustainable tomorrow.&rdquo;
          </blockquote>
          <div className="closing-tagline">
            INNOVATING CONCRETE. SUSTAINING FUTURES.
          </div>
        </div>
      </section>
    </>
  );
}
