const SITE = 'https://navyuginfragen.com';

// Adds page-specific Open Graph + Twitter share data (title, description, url, photo)
// to a page's metadata. Next.js replaces (does not merge) openGraph from layout.jsx,
// so every page must define its own.
export function withSocial(meta, path, image = '/assets/images/manufacturing/nipl-plant-silo.jpg') {
  const title = typeof meta.title === 'string' ? meta.title : meta.title?.absolute;
  const url = `${SITE}${path}`;
  return {
    ...meta,
    alternates: { canonical: url, ...(meta.alternates || {}) },
    openGraph: {
      title,
      description: meta.description,
      url,
      siteName: 'Navyug Infragen',
      locale: 'en_IN',
      type: 'website',
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: meta.description,
      images: [image],
    },
  };
}
