'use client';

import { useState } from 'react';

const Icon = ({ children }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const ICONS = {
  all: (
    <Icon>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </Icon>
  ),
  ports: (
    <Icon>
      <path d="M2 20c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 4.5 0 3-1 4.5 0" />
      <path d="M4 16l1.5-6h13L20 16" />
      <rect x="8" y="5" width="4" height="5" />
      <rect x="12" y="7" width="4" height="3" />
    </Icon>
  ),
  institutions: (
    <Icon>
      <path d="M3 21h18" />
      <path d="M4 10h16" />
      <path d="M12 3l9 5H3l9-5z" />
      <path d="M6 10v8M10 10v8M14 10v8M18 10v8" />
    </Icon>
  ),
  petroleum: (
    <Icon>
      <path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16" />
      <path d="M3 21h12" />
      <path d="M7 7h4v4H7z" />
      <path d="M14 10h2a2 2 0 0 1 2 2v4a1.5 1.5 0 0 0 3 0V8l-3-3" />
    </Icon>
  ),
  sustainable: (
    <Icon>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z" />
      <path d="M2 21c0-3 1.9-5.4 5.1-6C9.5 14.5 12 13 13 12" />
    </Icon>
  ),
  highways: (
    <Icon>
      <path d="M2 18h20" />
      <path d="M4 18v-5M20 18v-5" />
      <path d="M2 13c3-4 7-6 10-6s7 2 10 6" />
      <path d="M8 18v-3M12 18v-3M16 18v-3" />
    </Icon>
  ),
};

const FILTER_TABS = [
  { id: 'all', label: 'All Projects' },
  { id: 'ports', label: 'Port & Container Yard Projects' },
  { id: 'institutions', label: 'Public & Private Institutions' },
  { id: 'petroleum', label: 'Petroleum Sector' },
  { id: 'sustainable', label: 'Sustainable (Eco-Friendly)' },
  { id: 'highways', label: 'Highway & Bridge' },
];

// `category` may hold several space-separated ids, e.g. 'ports highways'.
const inCategory = (project, id) => id === 'all' || project.category.split(/\s+/).includes(id);

export default function ProjectFilter({ projects }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects = projects.filter((project) => inCategory(project, activeFilter));
  const activeTab = FILTER_TABS.find((t) => t.id === activeFilter);
  const plural = (n) => `${n} ${n === 1 ? 'Project' : 'Projects'}`;

  return (
    <div>
      <div className="filter-bar filter-bar--cards" role="tablist" aria-label="Filter projects by sector">
        {FILTER_TABS.map((tab) => {
          const count = projects.filter((p) => inCategory(p, tab.id)).length;
          const isActive = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              className={`filter-btn ${isActive ? 'active' : ''}`}
              onClick={() => setActiveFilter(tab.id)}
              role="tab"
              aria-selected={isActive}
            >
              <span className="filter-icon">{ICONS[tab.id]}</span>
              <span className="filter-text">
                <span className="filter-label">{tab.label}</span>
                <span className="filter-meta">{plural(count)}</span>
              </span>
              <span className="filter-check" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
              </span>
            </button>
          );
        })}
      </div>

      <div className="filter-results-line" aria-live="polite">
        Showing <strong>{plural(filteredProjects.length)}</strong>
        {activeFilter !== 'all' && <> in <strong>{activeTab.label}</strong></>}
      </div>

      <div className="projects-grid" key={activeFilter}>
        {filteredProjects.map((project, idx) => (
          <article
            className="project-card project-card--enter"
            key={project.title}
            data-category={project.category}
            style={{ animationDelay: `${idx * 60}ms` }}
          >
            <div
              className="project-media"
              data-lightbox
              data-src={project.image}
              data-caption={project.caption || project.title}
            >
              <img src={project.image} alt={project.title} loading="lazy" />
              <span className="project-tag">{project.badge}</span>
            </div>
            <div className="project-info">
              <div className="project-location">{project.location}</div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              <div className="project-metric-box">{project.metric}</div>
            </div>
          </article>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <p className="filter-empty">No projects in this category yet.</p>
      )}
    </div>
  );
}
