import Link from 'next/link';
import ContactForm from '../../components/ContactForm';
import { COMPANY } from '../../lib/company';

export const metadata = {
  title: 'Contact Us & Tender Inquiries | Morbi & Ahmedabad Facilities',
  description: 'Connect with Navyug Infragen for precast concrete procurement, RE retaining walls, fuel station turnkey construction, and commercial quotes across India. Delivered directly to navyug.infragen@gmail.com.',
  alternates: {
    canonical: 'https://navyuginfragen.com/contact',
  },
};

const PhoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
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

          <div className="contact-quick">
            {COMPANY.contacts.map((c) => (
              <a className="contact-tile" href={`tel:${c.tel}`} key={c.tel}>
                <span className="contact-tile-icon"><PhoneIcon /></span>
                <span className="contact-tile-text">
                  <span className="contact-tile-label">{c.name}</span>
                  <span className="contact-tile-value">{c.phone}</span>
                </span>
              </a>
            ))}
            <a className="contact-tile" href={`mailto:${COMPANY.email}`}>
              <span className="contact-tile-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <polyline points="3 7 12 13 21 7" />
                </svg>
              </span>
              <span className="contact-tile-text">
                <span className="contact-tile-label">Email</span>
                <span className="contact-tile-value">{COMPANY.email}</span>
              </span>
            </a>
          </div>
          <p className="contact-note">Response within 24 business hours &middot; Pan-India freight support</p>

          <div className="contact-grid contact-grid--page">
            <div className="contact-info-col">
              <div className="contact-card">
                <h4>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  Manufacturing Facilities
                </h4>
                {COMPANY.addresses.map((a) => (
                  <address className="contact-address" key={a.id}>
                    <strong>{a.label}</strong>
                    {a.lines.map((l) => <span key={l}>{l}</span>)}
                  </address>
                ))}
              </div>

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
                    ['Establishment', '1964 (64 Years of Expertise)'],
                    ['ISI Certification', 'CM/L - 7900132116 (IS 15658)'],
                    ['Quality Standard', 'First ISO-9001 in Saurashtra Kutch'],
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
          <img src="/assets/images/branding/navyug-logo-closing.png" alt="Navyug Infragen Emblem" className="closing-logo" />
          <blockquote className="closing-quote">
            &ldquo;We turn creative ideas into reality, bringing innovation, precision, and commitment to every project we take on.
            With 64 years of expertise, we create concrete products that are market-ready and future-responsible, ensuring every solution we deliver supports a sustainable tomorrow.&rdquo;
          </blockquote>
          <div className="closing-tagline">
            INNOVATING CONCRETE. SUSTAINING FUTURES.
          </div>
        </div>
      </section>
    </>
  );
}
