import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductCard from '../../../components/ProductCard';
import SampleRequestButton from '../../../components/SampleRequestButton';
import { allProducts, productBySlug } from '../../../lib/products';
import { withSocial } from '../../../lib/seo';
import { COMPANY } from '../../../lib/company';

const SITE = 'https://navyuginfragen.com';

const clip = (text, max) => (text.length <= max ? text : `${text.slice(0, max - 1).replace(/\s+\S*$/, '')}…`);

function describe(p) {
  const apps = (p.applications || []).slice(0, 3).map((a) => a.toLowerCase()).join(', ');
  const lead = p.description || p.spec || (p.features && p.features[0]) || '';
  const parts = [`${p.name} by Navyug Infragen, manufactured in Gujarat.`, lead && `${lead.replace(/\.$/, '')}.`, apps && `Used for ${apps}.`, 'Supplied across India.'];
  let out = '';
  for (const part of parts.filter(Boolean)) {
    if ((out + ' ' + part).trim().length <= 158) out = (out + ' ' + part).trim();
  }
  return out || clip(parts[0], 158);
}

export function generateStaticParams() {
  return allProducts().map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) return {};
  return withSocial(
    {
      title: clip(`${product.name} Manufacturer, Gujarat`, 52),
      description: describe(product),
    },
    `/products/${slug}`,
    product.img && !product.img.endsWith('.svg') ? product.img : '/assets/images/manufacturing/automated-paver-line.jpeg'
  );
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) notFound();

  const url = `${SITE}/products/${slug}`;
  const related = allProducts().filter((p) => p.groupTitle === product.groupTitle && p.slug !== slug);
  const others = related.length ? related : allProducts().filter((p) => p.slug !== slug).slice(0, 5);
  const image = product.img && !product.img.endsWith('.svg') ? `${SITE}${product.img}` : undefined;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        '@id': `${url}#product`,
        name: product.name,
        description: describe(product),
        category: `${product.categoryLabel} / ${product.groupTitle}`,
        ...(image ? { image: [image] } : {}),
        brand: { '@type': 'Brand', name: 'Navyug Infragen' },
        manufacturer: { '@id': `${SITE}/#organization` },
        url,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Products & Solutions', item: `${SITE}/products` },
          { '@type': 'ListItem', position: 3, name: product.name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="page-hero">
        <div className="page-hero-bg">
          <img src="/assets/images/about/paver-pattern-1.jpeg" alt={`${product.name} by Navyug Infragen`} />
        </div>
        <div className="page-hero-overlay"></div>
        <div className="container page-hero-content">
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="breadcrumb-separator">/</span>
            <Link href="/products">Products</Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">{product.name}</span>
          </nav>
          <h1 className="page-hero-title">{product.name}</h1>
          <p className="page-hero-desc">
            {product.categoryLabel} &middot; {product.groupTitle}. Manufactured by {COMPANY.legalName} in Ahmedabad and Morbi, Gujarat, and supplied across India.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="product-detail-grid">
            <ProductCard product={product} as="h2" />
            <div>
              <div className="section-tag">ABOUT THIS PRODUCT</div>
              <h2>{product.name} from Navyug Infragen</h2>
              <p className="text-lead">
                {COMPANY.heritageStatement}. {product.name} is part of our {product.groupTitle.toLowerCase()} range under {product.categoryLabel}.
                {product.spec ? ` ${product.spec}.` : ''}
              </p>
              <div className="product-detail-cta">
                <SampleRequestButton className="btn btn-primary" />
                <Link href="/contact#get-in-touch" className="btn btn-secondary">Request a Quote</Link>
              </div>
              <p style={{ marginTop: '1.25rem' }}>
                Call {COMPANY.contacts.map((c) => `${c.name} on ${c.phone}`).join(' or ')}, or email{' '}
                <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
              </p>
              <h3 style={{ marginTop: '2rem' }}>More from {product.groupTitle}</h3>
              <div className="related-products">
                {others.map((p) => (
                  <Link key={p.slug} href={`/products/${p.slug}`}>{p.name}</Link>
                ))}
                <Link href="/products">All products</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
