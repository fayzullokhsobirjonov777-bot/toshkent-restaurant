import React from 'react';
import { MENU_CATEGORIES } from '../data/restaurantData';
import MenuCategoryCard from './MenuCategoryCard';

export default function MenuGridSection({ lang, t, onSelectCategory }) {
  return (
    <section className="section-block" id="menu">
      <div className="container">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <h2 className="section-heading" style={{ marginBottom: 0 }}>
            {t.sections.menuHeading}
          </h2>
          <button
            type="button"
            className="pill-outline-btn"
            onClick={() => onSelectCategory('asosiy')}
          >
            {t.sections.menuCta}
          </button>
        </div>

        <hr className="dashed-divider" style={{ marginTop: '20px' }} />

        <div className="menu-tiles-grid">
          {MENU_CATEGORIES.map((cat) => (
            <MenuCategoryCard
              key={cat.id}
              image={cat.image}
              title={cat.titles[lang]}
              onClick={() => onSelectCategory(cat.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
