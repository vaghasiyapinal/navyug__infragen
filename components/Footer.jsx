import Link from 'next/link';
import { COMPANY } from '../lib/company';

const PinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top-grid">
          <div className="footer-brand">
            <img loading="lazy" decoding="async" 
              src="/assets/images/branding/navyug-logo-full.jpeg" 
              alt="Navyug Infragen" 
              style={{ height: '48px', width: 'auto', backgroundColor: '#FFFFFF', padding: '4px 8px', borderRadius: '4px' }} 
            />
            <p>
              <strong>{COMPANY.legalName}</strong><br />
              {COMPANY.heritageStatement}. Manufacturer of high-quality paver blocks, kerb stones, and precast concrete infrastructure solutions.
            </p>
            <p style={{ color: 'var(--color-primary-light)', fontSize: '0.85rem', fontWeight: 600, marginTop: '0.75rem' }}>
              INNOVATING CONCRETE. SUSTAINING FUTURES.
            </p>
          </div>

          <div>
            <div className="footer-col-title">Navigation</div>
            <div className="footer-links">
              <Link href="/" className="footer-link">Home</Link>
              <Link href="/about" className="footer-link">About Us</Link>
              <Link href="/products" className="footer-link">Products &amp; Solutions</Link>
              <Link href="/services" className="footer-link">Services</Link>
              <Link href="/infrastructure" className="footer-link">Infrastructure</Link>
              <Link href="/projects" className="footer-link">Notable Projects</Link>
              <Link href="/sustainability" className="footer-link">Sustainability</Link>
              <Link href="/contact" className="footer-link">Contact Us</Link>
            </div>
          </div>

          <div>
            <div className="footer-col-title">Operations &amp; QA</div>
            <div className="footer-links">
              <Link href="/infrastructure#locations" className="footer-link">Our Locations</Link>
              <Link href="/infrastructure#production-capability" className="footer-link">Production Capability</Link>
              <Link href="/infrastructure#quality-assurance" className="footer-link">Quality Assurance</Link>
              <Link href="/services#re-wall" className="footer-link">RE Wall Erection</Link>
              <Link href="/services#fuel-stations" className="footer-link">Fuel Stations</Link>
              <Link href="/about#certifications" className="footer-link">Certifications &amp; ISI</Link>
              <Link href="/projects#clientele" className="footer-link">Prestigious Clientele</Link>
            </div>
          </div>

          <div>
            <div className="footer-col-title">Group &amp; Compliance</div>
            <p style={{ fontSize: '0.88rem', color: 'var(--color-gray-300)', marginBottom: '0.75rem' }}>
              <strong>Group of Companies:</strong><br />
              Hi Tech Engineers &amp; Navyug Tiles
            </p>
            <p style={{ fontSize: '0.82rem', color: 'var(--color-gray-400)', marginBottom: '0.5rem' }}>
              <strong>Certifications:</strong><br />
              First ISO 9001 in Saurashtra Kutch<br />
              ISI Certified (IS 15658, CM/L - 7900132116)<br />
              Startup India Recognized ({COMPANY.uncarbonProductName})<br />
              Udyog Bharati Award Winner
            </p>
          </div>
        </div>

        <div className="footer-address-strip">
          {COMPANY.addresses.map((a) => (
            <address className="footer-address" key={a.id}>
              <span className="footer-address-icon"><PinIcon /></span>
              <span>
                <strong>{a.label}</strong>
                {a.lines.map((l) => <span key={l}>{l}</span>)}
              </span>
            </address>
          ))}
          <div className="footer-address footer-compliance">
            <span>
              <strong>GSTIN</strong>
              <span className="footer-gstin">{COMPANY.gstin}</span>
              <strong style={{ marginTop: '0.75rem' }}>Email</strong>
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </span>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            &copy; {COMPANY.foundedYear} &ndash; {new Date().getFullYear()} {COMPANY.legalName}. All Rights Reserved. &nbsp;|&nbsp; GSTIN: {COMPANY.gstin}
          </div>
          <div>
            Precast Concrete Products &amp; Infrastructure Solutions across India.
          </div>
        </div>
      </div>
    </footer>
  );
}
