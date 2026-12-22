import Link from 'next/link';
import LocationsShowcase from '../../components/LocationsShowcase';
import SampleRequestButton from '../../components/SampleRequestButton';
import { withSocial } from '../../lib/seo';

export const metadata = withSocial({
  title: 'Plants, QA Laboratory & Production Capacity',
  description: 'Navyug Infragen plants in Ahmedabad, Morbi, Indore, Jodhpur and Bhilwara, with a 6-test quality lab and automated Columbia Machine lines.',
  alternates: {
    canonical: 'https://navyuginfragen.com/infrastructure',
  },
}, '/infrastructure', '/assets/images/manufacturing/morbi-plant.jpg');

const locations = [
  {
    num: '01',
    city: 'Ahmedabad',
    img: '/assets/images/manufacturing/ahmedabad-plant.jpg',
    badge: 'Head Office',
    state: 'Gujarat',
    tag: 'Head Office & Manufacturing Unit',
    desc: 'High-capacity precast production and central regional distribution facility.',
  },
  {
    num: '02',
    city: 'Morbi',
    img: '/assets/images/manufacturing/morbi-plant.jpg',
    imgPos: '78% 50%',
    state: 'Gujarat',
    tag: 'Manufacturing Unit',
    desc: 'State-of-the-art automated block plants and heavy Columbia Machine production lines.',
  },
  {
    num: '03',
    city: 'Indore',
    img: '/assets/images/manufacturing/indore-unit-production.jpg',
    state: 'Madhya Pradesh',
    tag: 'Regional Unit',
    desc: 'Serving precast supply and project execution across Madhya Pradesh and central India.',
  },
  {
    num: '04',
    city: 'Jodhpur',
    img: '/assets/images/manufacturing/jodhpur-unit-dispatch.jpg',
    state: 'Rajasthan',
    tag: 'Regional Unit',
    desc: 'Supporting highway, RE wall and paving projects across western Rajasthan.',
  },
  {
    num: '05',
    city: 'Bhilwara',
    img: '/assets/images/manufacturing/bhilwara-unit-yard.jpg',
    imgPos: '58% 50%',
    state: 'Rajasthan',
    tag: 'Regional Unit',
    desc: 'Supporting supply and site execution for projects across central and southern Rajasthan.',
  },
];

const stateCounts = Object.entries(
  locations.reduce((acc, l) => ({ ...acc, [l.state]: (acc[l.state] || 0) + 1 }), {})
);

const labTests = [
  {
    img: 'compression-strength-testing.jpeg',
    title: 'COMPRESSION STRENGTH TESTING',
    caption: 'Compression Strength Testing - Compressive load verification',
    desc: 'For testing compressive strength of paver blocks, solid blocks, and concrete elements up to M-55 and beyond.',
  },
  {
    img: 'precision-lab-equipment.jpeg',
    title: 'LAB EQUIPMENTS',
    caption: 'Lab Equipments - Precision chemicals and volumetric measurers',
    desc: 'Chemicals & measurer for precision & accuracy in chemical mix designs, silt testing, and water-cement ratios.',
  },
  {
    img: 'abrasion-testing.jpeg',
    title: 'ABRASION TESTING',
    caption: 'Abrasion Testing - Top-layer friction and wear resistance',
    desc: 'For testing top layer surface strength and friction resistance against heavy vehicular tyre wear.',
  },
  {
    img: 'heating-oven.jpeg',
    title: 'HEATING OVEN',
    caption: 'Heating Oven - Water absorption and thermal drying tests',
    desc: 'For water absorption tests, verifying porosity and freeze-thaw durability under controlled thermal conditions.',
  },
  {
    img: 'point-load-testing.jpeg',
    title: 'POINT LOAD TESTING',
    caption: 'Point Load Testing - Flexural break-even verification',
    desc: 'For Point load break-even tests, simulating concentrated wheel stresses and flexural cracking thresholds.',
  },
  {
    img: 'water-curing-chamber.jpeg',
    title: 'ACCELERATED WATER CURING CHAMBER',
    caption: 'Accelerated Water Curing Chamber - Controlled water temperature curing',
    desc: 'For temperature control water curing, enabling rapid and scientific assessment of 28-day concrete strength benchmarks.',
  },
];

const mfgGallery = [
  { img: 'automated-paver-line.jpeg', caption: 'Continuous Automated Paver Molding Line', label: 'Automated Paver Molding Line' },
  { img: 'curb-stone-curing.jpeg', caption: 'Kerb Stone Hydraulic Press & Racking', label: 'Kerb Stone Hydraulic Racks' },
  { img: 'dual-color-demolding.jpeg', caption: 'Dual-Color Precision Demolding Process', label: 'Dual-Color Demolding Line' },
  { img: 'finished-pallet-curing.jpg', caption: 'Finished Stock Stacking & Water Curing Yard', label: 'Finished Pallet Curing Yard', pos: 'center 8%' },
  { img: 'crane-dispatch-loading.jpeg', caption: 'Heavy Mobile Crane Fleet Loading for Nationwide Dispatch', label: 'Heavy Crane Logistics Dispatch' },
  { img: 'material-batching-floor.jpg', caption: 'Raw Material Batching & Mixing Floor', label: 'Material Batching Floor' },
  { img: 'rotary-casting-table.jpg', caption: 'Rotary Vibro-Casting Station', label: 'Rotary Vibro-Casting Table' },
  { img: 'conveyor-feed.jpeg', caption: 'High-Speed Conveyor Aggregate Feed System', label: 'High-Speed Conveyor System' },
];

export default function InfrastructurePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://navyuginfragen.com/infrastructure',
        url: 'https://navyuginfragen.com/infrastructure',
        name: 'Infrastructure | Navyug Infragen',
        description: 'Plant locations, quality assurance laboratory and production capability of Navyug Infragen.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://navyuginfragen.com/' },
          { '@type': 'ListItem', position: 2, name: 'Infrastructure', item: 'https://navyuginfragen.com/infrastructure' },
        ],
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
          <img src="/assets/images/manufacturing/factory-complex.jpeg" alt="Navyug Infragen Manufacturing Infrastructure" />
        </div>
        <div className="page-hero-overlay"></div>

        <div className="container page-hero-content">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">Infrastructure</span>
          </nav>
          <h1 className="page-hero-title">Manufacturing Infrastructure &amp; Quality Rigor</h1>
          <p className="page-hero-desc">
            Operations across Gujarat, Madhya Pradesh and Rajasthan, backed by an in-house testing laboratory and heavy automated production lines.
          </p>
          <div className="page-hero-badges">
            <span className="page-hero-pill highlight">5 Locations</span>
            <span className="page-hero-pill">6-Test QA Laboratory</span>
            <span className="page-hero-pill">Automated Columbia Lines</span>
          </div>
        </div>
      </section>

      {/* ======================================================================
          1. LOCATIONS
          ====================================================================== */}
      <section className="section" id="locations">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">01 / LOCATIONS</div>
            <h2>Our Locations</h2>
            <p>Strategically placed units for faster supply and on-site execution across western and central India.</p>
          </div>

          <div className="location-states" aria-label="Units by state">
            {stateCounts.map(([state, count]) => (
              <div className="location-state-chip" key={state}>
                <strong>{count}</strong>
                <span>{state}</span>
              </div>
            ))}
          </div>

          <LocationsShowcase locations={locations} />
        </div>
      </section>

      {/* ======================================================================
          2. QUALITY ASSURANCE
          ====================================================================== */}
      <section className="section bg-alt" id="quality-assurance">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">02 / QUALITY ASSURANCE</div>
            <h2>In-House Empirical Testing Laboratory</h2>
            <p>Every single batch produced at Navyug Infragen undergoes rigorous empirical testing to ensure full compliance with ISI (IS 15658) and ISO 9001 standards.</p>
          </div>

          <div className="lab-tests-grid">
            {labTests.map((t) => (
              <div className="lab-card" key={t.title}>
                <div className="lab-media" data-lightbox data-src={`/assets/images/laboratory/${t.img}`} data-caption={t.caption}>
                  <img src={`/assets/images/laboratory/${t.img}`} alt={t.title} loading="lazy" />
                </div>
                <div className="lab-info">
                  <h3>{t.title}</h3>
                  <p>{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================================
          3. PRODUCTION CAPABILITY
          ====================================================================== */}
      <section className="section bg-warm" id="production-capability">
        <div className="container">
          <div className="manufacturing-lead-grid">
            <div>
              <div className="section-tag">03 / PRODUCTION CAPABILITY</div>
              <h2>Advanced Automated Manufacturing</h2>
              <p className="text-lead">
                Equipped with heavy industrial automated Columbia Machine Engineering plants, computerized batching systems, and multi-tier curing infrastructure.
              </p>
              <p>
                Holding the <strong>highest production capacity in West Gujarat</strong> (Saurashtra and Kutch), Navyug Infragen operates heavy-duty mechanized lines ensuring micron-level dimensional tolerances, consistent hydraulic vibration, and daily production volumes capable of fulfilling multi-lakh square meter national contracts without delivery delay.
              </p>
            </div>
            <div>
              <img loading="lazy" decoding="async"
                src="/assets/images/manufacturing/automated-manufacturing-line.jpg"
                alt="Automated block manufacturing line at Navyug Infragen"
                style={{ borderRadius: 'var(--radius-sm)', boxShadow: 'var(--shadow-card)' }}
                data-lightbox
                data-caption="Automated Block Manufacturing Line"
              />
            </div>
          </div>

          <div className="mfg-gallery-grid">
            {mfgGallery.map((m) => (
              <div className="mfg-item" key={m.img} data-lightbox data-src={`/assets/images/manufacturing/${m.img}`} data-caption={m.caption}>
                <img src={`/assets/images/manufacturing/${m.img}`} alt={m.label} loading="lazy" style={m.pos ? { objectPosition: m.pos } : undefined} />
                <div className="mfg-caption-overlay">{m.label}</div>
              </div>
            ))}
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
              <span className="section-tag" style={{ color: 'var(--color-primary-light)' }}>BULK SUPPLY &amp; PLANT VISITS</span>
              <h2 style={{ color: '#FFFFFF', margin: '0.5rem 0 1rem' }}>Visit Our Plants or Request a Bulk Quote</h2>
              <p style={{ color: 'var(--color-gray-300)', maxWidth: '650px', margin: 0 }}>
                See our production lines and testing laboratory first-hand, or share your project volumes for a supply plan.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href="/services" className="btn btn-outline-white">Our Services</Link>
              <Link href="/contact" className="btn btn-primary">Contact Us</Link>
              <SampleRequestButton className="btn btn-white" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
