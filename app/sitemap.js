import { allProducts } from '../lib/products';

export default function sitemap() {
  const baseUrl = 'https://navyuginfragen.com';
  // Update this date when page content changes (a changing date on every request makes Google ignore lastmod).
  const currentDate = new Date('2026-12-22');

  const routes = [
    { url: `${baseUrl}/`, priority: 1.0, changeFrequency: 'weekly' },
    { url: `${baseUrl}/about`, priority: 0.9, changeFrequency: 'monthly' },
    { url: `${baseUrl}/products`, priority: 0.9, changeFrequency: 'weekly' },
    { url: `${baseUrl}/services`, priority: 0.85, changeFrequency: 'monthly' },
    { url: `${baseUrl}/infrastructure`, priority: 0.85, changeFrequency: 'monthly' },
    { url: `${baseUrl}/projects`, priority: 0.85, changeFrequency: 'weekly' },
    { url: `${baseUrl}/sustainability`, priority: 0.8, changeFrequency: 'monthly' },
    { url: `${baseUrl}/contact`, priority: 0.8, changeFrequency: 'monthly' },
  ];

  const productRoutes = allProducts().map((p) => ({ url: `${baseUrl}/products/${p.slug}`, priority: 0.8, changeFrequency: 'monthly' }));

  return [...routes, ...productRoutes].map((route) => ({
    url: route.url,
    lastModified: currentDate,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
