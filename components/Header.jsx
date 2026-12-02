'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import SampleRequestButton from './SampleRequestButton';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on navigation
  useEffect(() => {
    setMobileOpen(false);
    document.body.style.overflow = '';
  }, [pathname]);

  const toggleMobile = () => {
    const nextState = !mobileOpen;
    setMobileOpen(nextState);
    document.body.style.overflow = nextState ? 'hidden' : '';
  };

  const closeMobile = () => {
    setMobileOpen(false);
    document.body.style.overflow = '';
  };

  // Escape closes the drawer
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && closeMobile();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  // 'Get in Touch' lands on the Get in Touch / Procurement section of the contact page
  const CONTACT_HREF = '/contact#get-in-touch';

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Products', href: '/products' },
    { label: 'Services', href: '/services' },
    { label: 'Infrastructure', href: '/infrastructure' },
    { label: 'Projects', href: '/projects' },
    { label: 'Sustainability', href: '/sustainability' },
    { label: 'Contact', href: '/contact' },
  ];

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`} id="top-header">
        <div className="container-wide header-inner">
          <Link href="/" className="brand-logo-wrap" aria-label="Navyug Infragen Home">
            <img 
              src="/assets/images/branding/navyug-logo-full.jpeg" 
              alt="Navyug Infragen Private Limited" 
              className="brand-logo" 
            />
          </Link>

          <nav className="nav-links" aria-label="Main Navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${isActive(item.href) ? 'active' : ''}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <Link href={CONTACT_HREF} className="btn btn-primary btn-sm">
              Get in Touch
            </Link>
            <SampleRequestButton className="btn btn-secondary btn-sm" />
            <button 
              className={`mobile-toggle ${mobileOpen ? 'active' : ''}`}
              onClick={toggleMobile}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}
        id="mobile-drawer"
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-drawer-head">
          <Link href="/" className="brand-logo-wrap" aria-label="Navyug Infragen Home" onClick={closeMobile}>
            <img src="/assets/images/branding/navyug-logo-full.jpeg" alt="Navyug Infragen Private Limited" className="brand-logo" />
          </Link>
          <button type="button" className="mobile-drawer-close" onClick={closeMobile} aria-label="Close navigation menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <div className="mobile-nav-links">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`mobile-nav-link ${isActive(item.href) ? 'active' : ''}`}
              onClick={closeMobile}
            >
              {item.label} <span>&rarr;</span>
            </Link>
          ))}
        </div>
        <div className="mobile-drawer-cta">
          <Link href={CONTACT_HREF} className="btn btn-primary" style={{ width: '100%' }} onClick={closeMobile}>
            Get in Touch
          </Link>
          <SampleRequestButton
            className="btn btn-secondary"
            style={{ width: '100%', marginTop: '0.75rem' }}
            onClick={closeMobile}
          />
        </div>
      </div>
    </>
  );
}
