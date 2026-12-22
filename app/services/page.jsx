import Link from 'next/link';
import { withSocial } from '../../lib/seo';

export const metadata = withSocial({
  title: 'RE Walls, Highways & Fuel Station Services',
  description: 'Turnkey civil services by Navyug Infragen: Reinforced Earth (RE) retaining walls, driveways, footpaths, highway works and fuel station construction.',
  alternates: {
    canonical: 'https://navyuginfragen.com/services',
  },
}, '/services', '/assets/images/manufacturing/material-handling-crane-truck.jpg');

const Check = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
);

export default function ServicesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://navyuginfragen.com/services',
        url: 'https://navyuginfragen.com/services',
        name: 'Services | Navyug Infragen',
        description: 'Turnkey civil services including RE wall erection, driveways and footpaths, highway works and fuel station construction.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://navyuginfragen.com/' },
          { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://navyuginfragen.com/services' },
        ],
      },
      {
        '@type': 'Service',
        name: 'Supply and Installation of Reinforced Earth (RE) Walls for Bridge Retaining Walls',
        provider: { '@type': 'Organization', name: 'Navyug Infragen Private Limited' },
        serviceType: 'Bridge Retaining Wall Erection',
      },
      {
        '@type': 'Service',
        name: 'Driveways and Footpaths Development',
        provider: { '@type': 'Organization', name: 'Navyug Infragen Private Limited' },
        serviceType: 'Paving Civil Works',
      },
      {
        '@type': 'Service',
        name: 'Road Project Work & Highway Widening',
        provider: { '@type': 'Organization', name: 'Navyug Infragen Private Limited' },
        serviceType: 'Highway Civil Works',
      },
      {
        '@type': 'Service',
        name: 'Fuel Station End-to-End Construction',
        provider: { '@type': 'Organization', name: 'Navyug Infragen Private Limited' },
        serviceType: 'Turnkey Fuel Station Civil Works',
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
      <section className="page-hero">
        <div className="page-hero-bg">
          <img src="/assets/images/retaining-wall/completed-re-wall.jpeg" alt="Infrastructure Services and Retaining Walls" />
        </div>
        <div className="page-hero-overlay"></div>

        <div className="container page-hero-content">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">Services</span>
          </nav>
          <h1 className="page-hero-title">Turnkey Civil Contract Services</h1>
          <p className="page-hero-desc">
            Single-point accountability for highway authorities, petroleum retailers and industrial clients: RE retaining walls, driveways and footpaths, highway works and complete fuel stations.
          </p>
          <div className="page-hero-badges">
            <a href="#re-wall" className="page-hero-pill highlight">RE Wall</a>
            <a href="#driveways-footpaths" className="page-hero-pill">Driveways &amp; Footpaths</a>
            <a href="#highway" className="page-hero-pill">Highway</a>
            <a href="#fuel-stations" className="page-hero-pill">Fuel Station End-to-End</a>
          </div>
        </div>
      </section>

      {/* ======================================================================
          1. RE WALL
          ====================================================================== */}
      <section className="section" id="re-wall">
        <div className="container">
          <div className="manufacturing-lead-grid">
            <div>
              <div className="section-tag">01 / RE WALL</div>
              <h2>Supply &amp; Apply of RE Blocks for Bridge Retaining Walls</h2>
              <p className="text-lead">
                Comprehensive supply and turnkey installation of Reinforced Earth block retaining walls for mega highway bridge approaches and flyovers.
              </p>
              <div className="product-meta-list">
                <div className="product-meta-item"><Check /><span>8 bridges in Jalore (lengths 3–8 km each)</span></div>
                <div className="product-meta-item"><Check /><span>Certified NHAI bridge specifications</span></div>
              </div>
            </div>
            <div>
              <img loading="lazy" decoding="async"
                src="/assets/images/retaining-wall/tiered-highway-wall.jpeg"
                alt="RE retaining wall on highway bridge approach"
                style={{ borderRadius: 'var(--radius-sm)', boxShadow: 'var(--shadow-card)' }}
                data-lightbox
                data-caption="Reinforced Earth Retaining Wall - Highway Bridge Approach"
              />
            </div>
          </div>

          <h3 style={{ margin: '3rem 0 1.5rem' }}>Three-Phase Engineering Methodology</h3>
          <div className="progression-timeline">
            <div className="step-card">
              <div className="step-indicator">
                <span className="step-number">PHASE 01</span>
                <span className="step-title">COMMENCEMENT</span>
              </div>
              <div className="step-media" data-lightbox data-src="/assets/images/retaining-wall/wall-erection-geogrid.jpeg" data-caption="Retaining Wall Erection Commencement - Earthwork & Trenching">
                <img src="/assets/images/retaining-wall/wall-erection-geogrid.jpeg" alt="Retaining Wall Commencement" loading="lazy" />
              </div>
              <div className="step-info">
                Heavy earthmoving machinery, leveling, ground compaction, and establishing foundation alignment according to NHAI engineering levels.
              </div>
            </div>

            <div className="step-card">
              <div className="step-indicator">
                <span className="step-number">PHASE 02</span>
                <span className="step-title">RE BLOCKS WALL ERECTION</span>
              </div>
              <div className="step-media" data-lightbox data-src="/assets/images/retaining-wall/commencement-earthwork.jpeg" data-caption="RE Blocks Wall Erection - Interlocking Blocks & Geogrid Reinforcement">
                <img src="/assets/images/retaining-wall/commencement-earthwork.jpeg" alt="RE Blocks Wall Erection" loading="lazy" />
              </div>
              <div className="step-info">
                Precision vertical stacking of interlocking RE facing blocks, systematic geogrid tie-back layering, and vibratory soil roller compaction.
              </div>
            </div>

            <div className="step-card">
              <div className="step-indicator">
                <span className="step-number">PHASE 03</span>
                <span className="step-title">COMPLETION</span>
              </div>
              <div className="step-media" data-lightbox data-src="/assets/images/retaining-wall/completed-re-wall.jpeg" data-caption="Retaining Wall Erection Completion - Finished High-Strength Reinforced Earth Wall">
                <img src="/assets/images/retaining-wall/completed-re-wall.jpeg" alt="Retaining Wall Completion" loading="lazy" />
              </div>
              <div className="step-info">
                Finished monolithic retaining structure featuring clean coping parapets, durable slope stability, and zero maintenance life cycles.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================================
          2. DRIVEWAYS & FOOTPATHS
          ====================================================================== */}
      <section className="section bg-warm" id="driveways-footpaths">
        <div className="container">
          <div className="manufacturing-lead-grid">
            <div>
              <div className="section-tag">02 / DRIVEWAYS &amp; FOOTPATHS</div>
              <h2>Developing Driveways and Footpaths</h2>
              <p className="text-lead">
                Precision execution of commercial vehicular driveways, pedestrian walkways, hotel access ramps, and municipal promenades.
              </p>
              <div className="product-meta-list">
                <div className="product-meta-item"><Check /><span>400+ commercial driveways completed</span></div>
              </div>
            </div>
            <div>
              <img loading="lazy" decoding="async"
                src="/assets/images/gallery/heavy-duty-street-cobbles.jpeg"
                alt="Driveways and footpaths paving"
                style={{ borderRadius: 'var(--radius-sm)', boxShadow: 'var(--shadow-card)' }}
                data-lightbox
                data-caption="Developing Drive-Ways and Foot Paths"
              />
            </div>
          </div>

          <div className="mfg-gallery-grid">
            {[
              ['villa-driveway-curved.jpeg', 'Curved Villa Driveway'],
              ['multi-color-promenade.jpeg', 'Multi-Color Promenade'],
              ['residential-complex-lanes.jpeg', 'Residential Complex Lanes'],
              ['geometric-porch-paving.jpeg', 'Geometric Porch Paving'],
            ].map(([img, label]) => (
              <div className="mfg-item" key={img} data-lightbox data-src={`/assets/images/gallery/${img}`} data-caption={label}>
                <img src={`/assets/images/gallery/${img}`} alt={label} loading="lazy" />
                <div className="mfg-caption-overlay">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================================
          3. HIGHWAY
          ====================================================================== */}
      <section className="section" id="highway">
        <div className="container">
          <div className="manufacturing-lead-grid">
            <div>
              <div className="section-tag">03 / HIGHWAY</div>
              <h2>Road Project Work &amp; Highway Widening</h2>
              <p className="text-lead">
                Large-scale national and state highway civil works including 2-lane to 6-lane road widening, side paving, and median kerbstones.
              </p>
              <div className="product-meta-list">
                <div className="product-meta-item"><Check /><span>1,18,500 sq.m Patna Ring Road completed</span></div>
                <div className="product-meta-item"><Check /><span>Zero penalty timely track record</span></div>
              </div>
            </div>
            <div>
              <img loading="lazy" decoding="async"
                src="/assets/images/retaining-wall/subgrade-compaction.jpeg"
                alt="Highway subgrade compaction"
                style={{ borderRadius: 'var(--radius-sm)', boxShadow: 'var(--shadow-card)' }}
                data-lightbox
                data-caption="Road Project Work & Multi-Lane Expansions"
              />
            </div>
          </div>

          <div className="mfg-gallery-grid">
            {[
              ['/assets/images/retaining-wall/long-retaining-wall.jpeg', 'Highway Side Retaining Works'],
              ['/assets/images/manufacturing/material-handling-crane-truck.jpg', 'On-Site Material Handling'],
              ['/assets/images/manufacturing/median-kerb-stones.jpg', 'Median Kerb Stones'],
              ['/assets/images/manufacturing/crane-dispatch-loading.jpeg', 'Bulk Dispatch to Site'],
            ].map(([src, label]) => (
              <div className="mfg-item" key={src} data-lightbox data-src={src} data-caption={label}>
                <img src={src} alt={label} loading="lazy" />
                <div className="mfg-caption-overlay">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================================
          4. FUEL STATION END-TO-END
          ====================================================================== */}
      <section className="section bg-warm" id="fuel-stations">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">04 / FUEL STATION END-TO-END</div>
            <h2>Turnkey Fuel Station (Petrol Pump) Construction</h2>
            <p>Complete civil engineering, grading, subgrade compaction, forecourt paving, kerb boundaries, and canopy integration — approved by Reliance, BPCL, HPCL, IOCL &amp; Nayara, with 30+ stations delivered turnkey.</p>
          </div>

          <div className="fuel-stations-grid">
            <div className="fuel-stage-column">
              <div>
                <span className="stage-header-badge process">STAGE 01: IN PROCESS</span>
                <h3 style={{ marginTop: '0.75rem', fontSize: '1.35rem' }}>Site Development &amp; Paving Progress</h3>
                <p style={{ fontSize: '0.95rem', marginTop: '0.35rem' }}>
                  Subgrade leveling, canopy structural framework, sand bed screeding, and high-precision pattern laying across BPCL, Reliance, and IOCL retail sites.
                </p>
              </div>

              <div className="stage-media-card" data-lightbox data-src="/assets/images/fuel-stations/reliance-canopy-night.jpeg" data-caption="Reliance Fuel Station - Canopy Framework & Night Execution">
                <img src="/assets/images/fuel-stations/reliance-canopy-night.jpeg" alt="Reliance Fuel Station In Process" loading="lazy" />
              </div>

              <div className="stage-media-card" data-lightbox data-src="/assets/images/fuel-stations/bpcl-illuminated-evening.jpeg" data-caption="Bharat Petroleum Outlet - Forecourt Interlocking Paving at Dusk">
                <img src="/assets/images/fuel-stations/bpcl-illuminated-evening.jpeg" alt="BPCL Outlet Paving In Process" loading="lazy" />
              </div>

              <div className="stage-media-card" data-lightbox data-src="/assets/images/fuel-stations/screeding-sand-base.jpeg" data-caption="Manual Screeding & Laser Bedding for Petrol Forecourts">
                <img src="/assets/images/fuel-stations/screeding-sand-base.jpeg" alt="Screeding Sand Base" loading="lazy" />
              </div>
            </div>

            <div className="fuel-stage-column">
              <div>
                <span className="stage-header-badge complete">STAGE 02: COMPLETION</span>
                <h3 style={{ marginTop: '0.75rem', fontSize: '1.35rem' }}>Finished Operational Retail Outlets</h3>
                <p style={{ fontSize: '0.95rem', marginTop: '0.35rem' }}>
                  Turnkey handover featuring laser-aligned fuel dispenser islands, distinct dual-tone safety zebra stripes, and heavy-duty traffic resilience.
                </p>
              </div>

              <div className="stage-media-card" style={{ height: '480px' }} data-lightbox data-src="/assets/images/fuel-stations/completed-fuel-station.jpeg" data-caption="Completed Operational Fuel Station - Multi-Lane Forecourt Paving">
                <img src="/assets/images/fuel-stations/completed-fuel-station.jpeg" alt="Completed Operational Fuel Station" loading="lazy" />
              </div>

              <div className="stage-media-card" data-lightbox data-src="/assets/images/fuel-stations/driveway-laying-day.jpeg" data-caption="High-Speed Fuel Forecourt Laying & Boundary Kerb Integration">
                <img src="/assets/images/fuel-stations/driveway-laying-day.jpeg" alt="Driveway Laying Completion" loading="lazy" />
              </div>
            </div>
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
              <span className="section-tag" style={{ color: 'var(--color-primary-light)' }}>PROJECT TENDERS &amp; CONTRACT PROCUREMENT</span>
              <h2 style={{ color: '#FFFFFF', margin: '0.5rem 0 1rem' }}>Engage with Our Turnkey Engineering Team</h2>
              <p style={{ color: 'var(--color-gray-300)', maxWidth: '650px', margin: 0 }}>
                Partner with Navyug Infragen for highway packages, flyover RE retaining walls, or fuel station rollouts with guaranteed timeline delivery.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href="/infrastructure" className="btn btn-outline-white">Our Infrastructure</Link>
              <Link href="/contact" className="btn btn-primary">Submit RFP / Inquiry</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
