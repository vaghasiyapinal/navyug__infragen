import Link from 'next/link';

const Check = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
);

// href: when given, the product name links to its own page (used in the catalogue list).
export default function ProductCard({ product, href, as: Heading = 'h4' }) {
  const { name, badge, eco, img, imgNote, gallery, spec, description, applications, features } = product;
  // Cut-out product shots are shown whole; site photos fill the frame.
  const isShot = img?.includes('/products/catalogue/');
  return (
    <div className="product-card">
      {img ? (
        <div className={isShot ? 'product-media product-media--shot' : 'product-media'} data-lightbox data-src={img} data-caption={imgNote ? `${name} (${imgNote})` : name}>
          <img src={img} alt={imgNote ? `${name} (${imgNote})` : name} loading="lazy" decoding="async" />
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
              <img src={src} alt={`${name} – ${label}`} loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      )}
      <div className="product-info">
        <Heading className="product-name">{href ? <Link href={href}>{name}</Link> : name}</Heading>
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
        {href && (
          <Link href={href} className="product-more-link">
            View full details &rarr;
          </Link>
        )}
      </div>
    </div>
  );
}
