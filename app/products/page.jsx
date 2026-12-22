import Link from 'next/link';
import ProductFilter from '../../components/ProductFilter';
import SampleRequestButton from '../../components/SampleRequestButton';
import { CATALOGUE, CATALOGUE_DETAILS, BLOCK_SPECS, STRENGTHS } from '../../lib/products';

export const metadata = {
  title: 'Precast Concrete Products & Paver Blocks | ISI Certified (IS 15658)',
  description: 'Explore Navyug Infragen\'s product portfolio: Paving Solutions (heavy-duty, medium-duty, light-duty & eco-friendly pavers), Edging Solutions (kerb stones, drain covers, water channels), Cement, Terrazzo & Mosaic Tiles, plus turnkey end-to-end fuel station erection.',
  alternates: {
    canonical: 'https://navyuginfragen.com/products',
  },
};

const Check = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
);

function ProductCard({ product }) {
  const { name, badge, eco, img, imgNote, gallery, spec, description, applications, features } = product;
  // Cut-out product shots are shown whole; site photos fill the frame.
  const isShot = img?.includes('/products/catalogue/');
  return (
    <div className="product-card">
      {img ? (
        <div className={isShot ? 'product-media product-media--shot' : 'product-media'} data-lightbox data-src={img} data-caption={imgNote ? `${name} (${imgNote})` : name}>
          <img src={img} alt={imgNote ? `${name} (${imgNote})` : name} loading="lazy" />
          {imgNote && <span className="product-img-note">{imgNote}</span>}
          <span className={eco ? 'product-badge eco' : 'product-badge'}>{badge}</span>
        </div>
      ) : (
        <div className="product-media product-media--empty">
          <span>Photo coming soon</span>
          <span className="product-badge">{badge}</span>
        </div>
      )}
      {gallery && (
        <div className="product-thumbs">
          {gallery.map(({ src, label }) => (
            <button
              type="button"
              className="product-thumb"
              key={src}
              title={label}
              data-lightbox
              data-src={src}
              data-caption={`${name} – ${label}`}
            >
              <img src={src} alt={`${name} – ${label}`} loading="lazy" />
            </button>
          ))}
        </div>
      )}
      <div className="product-info">
        <h4 className="product-name">{name}</h4>
        {spec && <div className="product-spec">{spec}</div>}
        {description && <p>{description}</p>}
        {applications && (
          <>
            <div className="product-subhead">Applications</div>
            <ul className="product-apps">
              {applications.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </>
        )}
        {features && (
          <div className="product-meta-list">
            {features.map((item) => (
              <div className="product-meta-item" key={item}><Check /><span>{item}</span></div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://navyuginfragen.com/products',
        url: 'https://navyuginfragen.com/products',
        name: 'Precast Concrete Products Portfolio | Navyug Infragen',
        description: 'Comprehensive precast concrete and Zero Cement Made sustainable paving solutions.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://navyuginfragen.com/' },
          { '@type': 'ListItem', position: 2, name: 'Products & Solutions', item: 'https://navyuginfragen.com/products' },
        ],
      },
    ],
  };

  const tabs = CATALOGUE.map((category) => ({
    id: category.id,
    label: category.label,
    content: category.groups.map((group) => (
      <div className="catalogue-group" key={group.title}>
        <div className="catalogue-group-head">
          <h3>{group.title}</h3>
          {group.note && <p>{group.note}</p>}
        </div>
        <div className="products-grid">
          {group.products.map((product) => <ProductCard product={product} key={product.name} />)}
        </div>
      </div>
    )),
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ======================================================================
          PAGE HERO / BREADCRUMB
          ====================================================================== */}
      <section className="page-hero">
        <div className="page-hero-bg">
          <img src="/assets/images/about/paver-pattern-1.jpeg" alt="Precast Concrete Paver Blocks Portfolio" />
        </div>
        <div className="page-hero-overlay"></div>

        <div className="container page-hero-content">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">Products &amp; Solutions</span>
          </nav>
          <h1 className="page-hero-title">Paving, Edging, Cement Tiles &amp; Turnkey Fuel Station Solutions</h1>
          <p className="page-hero-desc">
            Precision-molded Paving Solutions, Edging Solutions and Cement, Terrazzo &amp; Mosaic Tiles manufactured with steel-mould accuracy and tested up to M-55 grade, alongside end-to-end contract-based fuel station erection.
          </p>
          <div className="page-hero-badges">
            <span className="page-hero-pill highlight">ISI Certified (IS 15658)</span>
            <span className="page-hero-pill">M-30 to M-55 Heavy Duty</span>
            <span className="page-hero-pill">60mm, 80mm, 100mm, 120mm</span>
            <span className="page-hero-pill">Turnkey Fuel Station Erection</span>
          </div>
        </div>
      </section>

      {/* ======================================================================
          PRODUCTS CATALOG & CATEGORIES (INTERACTIVE TABS)
          ====================================================================== */}
      <section className="section" id="products-catalog">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">CATALOGUE / CERTIFIED PRECAST</div>
            <h2>Explore By Product Category</h2>
            <p>Paving and hardscaping solutions for infrastructure, industrial, commercial, residential and landscape developments.</p>
          </div>

          <ProductFilter tabs={tabs} />
        </div>
      </section>

      {/* ======================================================================
          TURNKEY CONTRACT-BASED FUEL STATION ERECTION
          ====================================================================== */}
      <section className="section bg-warm" id="turnkey-fuel-station">
        <div className="container">
          <div className="manufacturing-lead-grid">
            <div>
              <div className="section-tag">CONTRACT-BASED SOLUTIONS / TURNKEY EPC</div>
              <h2>End-to-End Fuel Station Erection</h2>
              <p className="text-lead" style={{ marginBottom: '1.25rem' }}>
                Alongside our core manufacturing portfolio, Navyug Infragen executes turnkey, contract-based petrol pump and fuel station construction from site grading to operational handover.
              </p>
              <div className="product-meta-list" style={{ marginBottom: '1.75rem' }}>
                <div className="product-meta-item"><Check /><span>Complete civil works, subgrade compaction &amp; forecourt M-50/M-55 paving</span></div>
                <div className="product-meta-item"><Check /><span>Canopy foundations, pump islands, boundary kerbs &amp; stormwater drainage</span></div>
                <div className="product-meta-item"><Check /><span>Approved by Reliance, Jio-bp, IndianOil, BPCL, HPCL &amp; Nayara Energy</span></div>
                <div className="product-meta-item"><Check /><span>30+ fuel stations delivered end-to-end across India</span></div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link href="/services#fuel-stations" className="btn btn-primary">View Fuel Station Execution</Link>
                <Link href="/contact#get-in-touch" className="btn btn-secondary">Request Turnkey Quote</Link>
              </div>
            </div>
            <div>
              <img
                src="/assets/images/fuel-stations/completed-fuel-station.jpeg"
                alt="Turnkey End-to-End Fuel Station Erection by Navyug Infragen"
                style={{ borderRadius: 'var(--radius-sm)', boxShadow: 'var(--shadow-card)' }}
                data-lightbox
                data-caption="End-to-End Fuel Station Erection — Completed Operational Retail Forecourt"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================================
          TECHNICAL SPECIFICATIONS & QUALITY COMPLIANCE
          ====================================================================== */}
      <section className="section" id="specifications">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">ENGINEERING STANDARDS / IS 15658</div>
            <h2>Technical Grading &amp; Performance Parameters</h2>
            <p>Navyug Infragen precast products conform strictly to Bureau of Indian Standards specifications, ensuring certified longevity under extreme axle loadings.</p>
          </div>

          <div style={{ overflowX: 'auto', background: '#FFFFFF', borderRadius: 'var(--radius-sm)', boxShadow: 'var(--shadow-card)', border: '1px solid var(--color-gray-200)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.95rem' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--color-dark-900)', color: '#FFFFFF' }}>
                  <th style={{ padding: '1.15rem 1.5rem', fontWeight: 700 }}>Grade / Application</th>
                  <th style={{ padding: '1.15rem 1.5rem', fontWeight: 700 }}>Standard Thickness</th>
                  <th style={{ padding: '1.15rem 1.5rem', fontWeight: 700 }}>28-Day Compressive Strength</th>
                  <th style={{ padding: '1.15rem 1.5rem', fontWeight: 700 }}>Recommended Applications</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid var(--color-gray-200)' }}>
                  <td style={{ padding: '1.15rem 1.5rem', fontWeight: 600, color: 'var(--color-dark-900)' }}>M-30 / M-35 Grade</td>
                  <td style={{ padding: '1.15rem 1.5rem' }}>60 mm</td>
                  <td style={{ padding: '1.15rem 1.5rem' }}>&ge; 30 - 35 N/mm&sup2;</td>
                  <td style={{ padding: '1.15rem 1.5rem', color: 'var(--color-text-muted)' }}>Residential driveways, pedestrian promenades, cycle tracks, and public park walkways.</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--color-gray-200)', backgroundColor: 'var(--color-bg-alt)' }}>
                  <td style={{ padding: '1.15rem 1.5rem', fontWeight: 600, color: 'var(--color-dark-900)' }}>M-40 Grade</td>
                  <td style={{ padding: '1.15rem 1.5rem' }}>80 mm</td>
                  <td style={{ padding: '1.15rem 1.5rem' }}>&ge; 40 N/mm&sup2;</td>
                  <td style={{ padding: '1.15rem 1.5rem', color: 'var(--color-text-muted)' }}>Commercial vehicular areas, city streets, retail parking lots, and municipal arterial roads.</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--color-gray-200)' }}>
                  <td style={{ padding: '1.15rem 1.5rem', fontWeight: 600, color: 'var(--color-dark-900)' }}>M-50 Grade (ISI Marked)</td>
                  <td style={{ padding: '1.15rem 1.5rem' }}>80 mm / 100 mm</td>
                  <td style={{ padding: '1.15rem 1.5rem' }}>&ge; 50 N/mm&sup2;</td>
                  <td style={{ padding: '1.15rem 1.5rem', color: 'var(--color-text-muted)' }}>Petroleum retail forecourts, CONCOR logistics hubs, freight terminals, and highway service lanes.</td>
                </tr>
                <tr style={{ backgroundColor: 'var(--color-bg-alt)' }}>
                  <td style={{ padding: '1.15rem 1.5rem', fontWeight: 600, color: 'var(--color-primary-dark)' }}>M-55 Heavy Industrial</td>
                  <td style={{ padding: '1.15rem 1.5rem' }}>120 mm</td>
                  <td style={{ padding: '1.15rem 1.5rem', fontWeight: 700, color: 'var(--color-primary)' }}>&ge; 55 N/mm&sup2;</td>
                  <td style={{ padding: '1.15rem 1.5rem', color: 'var(--color-text-muted)' }}>Deepwater sea ports (Mundra, Bedi, Navlakhi), container stacking depots, reach stacker corridors.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ======================================================================
          CATALOGUE DETAILS & MANUFACTURING STRENGTHS
          ====================================================================== */}
      <section className="section bg-warm" id="product-information">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">PRODUCT INFORMATION</div>
            <h2>Specifications &amp; Manufacturing Strengths</h2>
            <p>Ask our team for sizes, colours, test reports and certifications for any product, wherever available.</p>
          </div>

          <div className="catalogue-info-grid">
            {[
              ['Available for Each Product', CATALOGUE_DETAILS],
              ['Paver Block Technical Specifications', BLOCK_SPECS],
              ['Manufacturing Strengths', STRENGTHS],
            ].map(([title, items]) => (
              <div className="catalogue-info-card" key={title}>
                <h3>{title}</h3>
                <div className="product-meta-list">
                  {items.map((item) => (
                    <div className="product-meta-item" key={item}><Check /><span>{item}</span></div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="catalogue-info-actions">
            <SampleRequestButton className="btn btn-primary" />
            <Link href="/contact#get-in-touch" className="btn btn-secondary">Request Specifications</Link>
          </div>
        </div>
      </section>

      {/* ======================================================================
          CTA BANNER
          ====================================================================== */}
      <section className="section">
        <div className="container">
          <div className="cta-banner-box">
            <div>
              <span className="section-tag" style={{ color: 'var(--color-primary-light)' }}>CUSTOM SIZES &amp; BULK PROCUREMENT</span>
              <h2 style={{ color: '#FFFFFF', margin: '0.5rem 0 1rem' }}>Looking for Custom Dimensions or Project Quotes?</h2>
              <p style={{ color: 'var(--color-gray-300)', maxWidth: '650px', margin: 0 }}>
                Our manufacturing facilities in Morbi and Ahmedabad can produce custom molds, special textures, non-standard thicknesses, and high volumes for public tenders.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href="/services" className="btn btn-outline-white">Turnkey Services</Link>
              <Link href="/contact" className="btn btn-primary">Submit Tender Inquiry</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
