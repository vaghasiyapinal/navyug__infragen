import Link from 'next/link';

export const metadata = {
  title: 'Page Not Found',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="section" style={{ textAlign: 'center', padding: '8rem 1rem' }}>
      <div className="container-narrow">
        <h1>Page not found</h1>
        <p style={{ margin: '1rem 0 2rem' }}>The page you are looking for does not exist or has moved.</p>
        <Link href="/" className="btn btn-primary">Back to Home</Link>
        {' '}
        <Link href="/products" className="btn btn-secondary">View Products</Link>
      </div>
    </section>
  );
}
