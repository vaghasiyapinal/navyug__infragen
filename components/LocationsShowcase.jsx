'use client';

import { useRef, useState } from 'react';

const Pin = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

/**
 * Featured location on the left, the rest in a grid on the right.
 * Clicking a grid card swaps it with the featured one.
 */
export default function LocationsShowcase({ locations }) {
  const [order, setOrder] = useState(() => locations.map((_, i) => i));
  const featuredRef = useRef(null);

  const featured = locations[order[0]];
  const rest = order.slice(1);

  const promote = (locIndex) => {
    // When stacked (tablet/mobile) the featured panel sits above the grid — bring it into view.
    if (featuredRef.current && window.matchMedia('(max-width: 1024px)').matches) {
      featuredRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setOrder((prev) => {
      const pos = prev.indexOf(locIndex);
      if (pos <= 0) return prev;
      const next = [...prev];
      [next[0], next[pos]] = [next[pos], next[0]];
      return next;
    });
  };

  return (
    <div className="locations-layout">
      <article className="location-hq" key={featured.city} ref={featuredRef} aria-live="polite">
        <img loading="lazy" decoding="async" src={featured.img} alt={`Navyug Infragen ${featured.city} unit`} style={featured.imgPos ? { objectPosition: featured.imgPos } : undefined} />
        {featured.badge && <span className="location-hq-badge">{featured.badge}</span>}
        <div className="location-hq-body">
          <span className="location-num">{featured.num}</span>
          <div className="location-pin"><Pin /><span>{featured.state}</span></div>
          <h3>{featured.city}</h3>
          <div className="location-role">{featured.tag}</div>
          <p>{featured.desc}</p>
        </div>
      </article>

      <div className="locations-regional">
        {rest.map((idx) => {
          const loc = locations[idx];
          return (
            <button
              type="button"
              className="location-card"
              key={loc.city}
              onClick={() => promote(idx)}
              aria-label={`Show ${loc.city} in the featured panel`}
            >
              <div className="location-card-top">
                <span className="location-num">{loc.num}</span>
                <div className="location-pin"><Pin /><span>{loc.state}</span></div>
              </div>
              <h3>{loc.city}</h3>
              <div className="location-role">{loc.tag}</div>
              <p>{loc.desc}</p>
              <span className="location-card-cta"><Arrow /> View unit</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
