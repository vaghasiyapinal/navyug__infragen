'use client';

import { useState } from 'react';

export default function ProductFilter({ tabs }) {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  return (
    <div>
      {/* Filter Tabs */}
      <div className="filter-bar" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`filter-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
            role="tab"
            aria-selected={activeTab === tab.id}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {tabs.map((tab) => (
        <div
          key={tab.id}
          className={`product-category-view ${activeTab === tab.id ? 'active' : ''}`}
          id={`cat-${tab.id}`}
          role="tabpanel"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
