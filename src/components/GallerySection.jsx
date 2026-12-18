import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/restaurantData';

export default function GallerySection({ lang, t, onOpenLightbox }) {
  const [startIdx, setStartIdx] = useState(0);
  const total = GALLERY_IMAGES.length;

  const visible = [0, 1, 2].map((offset) => GALLERY_IMAGES[(startIdx + offset) % total]);

  const prev = () => setStartIdx((i) => (i - 1 + total) % total);
  const next = () => setStartIdx((i) => (i + 1) % total);

  return (
    <section className="section-block" id="gallery">
      <div className="container">
        <div className="carousel-header-row">
          <h2 className="section-heading" style={{ marginBottom: 0 }}>
            {t.sections.galleryHeading}
          </h2>
          <div className="carousel-controls">
            <button type="button" className="circle-nav-btn" onClick={prev} aria-label="Previous photos">
              <ChevronLeft size={18} />
            </button>
            <button type="button" className="circle-nav-btn" onClick={next} aria-label="Next photos">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="gallery-grid">
          {visible.map((item) => (
            <div
              key={item.id}
              className="gallery-card"
              onClick={() => onOpenLightbox(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onOpenLightbox(item)}
            >
              <img src={item.src} alt={item.caption[lang]} loading="lazy" />
              <div className="gallery-caption-overlay">{item.caption[lang]}</div>
            </div>
          ))}
        </div>

        <div className="carousel-dots">
          {GALLERY_IMAGES.map((img, idx) => (
            <button
              key={img.id}
              type="button"
              className={`carousel-dot ${startIdx === idx ? 'is-active' : ''}`}
              onClick={() => setStartIdx(idx)}
              aria-label={`Gallery slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
