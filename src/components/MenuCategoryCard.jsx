import React from 'react';

/**
 * Menyu kategoriyasi kartochkasi (Bosh sahifa → "Menyu" bo'limi).
 * Props:
 *  - image   {string}   rasm manzili
 *  - title   {string}   kategoriya nomi (tanlangan tilda)
 *  - onClick {function} kartochka bosilganda chaqiriladi
 */
export default function MenuCategoryCard({ image, title, onClick }) {
  return (
    <div
      className="menu-tile"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
    >
      <div className="menu-tile-media">
        <img src={image} alt={title} loading="lazy" />
      </div>
      <span className="menu-tile-title">{title}</span>
    </div>
  );
}
