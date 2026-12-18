import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { NEWS_ITEMS } from '../data/restaurantData';
import NewsCard from './NewsCard';

export default function NewsSection({ lang, t }) {
  const totalPages = Math.ceil(NEWS_ITEMS.length / 2);
  const [page, setPage] = useState(0);

  const visibleItems = NEWS_ITEMS.slice(page * 2, page * 2 + 2);

  return (
    <section className="section-block" id="news">
      <div className="container">
        <div className="carousel-header-row">
          <h2 className="section-heading" style={{ marginBottom: 0 }}>
            {t.sections.newsHeading}
          </h2>
          <div className="carousel-controls">
            <button
              type="button"
              className="circle-nav-btn"
              onClick={() => setPage((p) => (p - 1 + totalPages) % totalPages)}
              aria-label="Previous news"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="circle-nav-btn"
              onClick={() => setPage((p) => (p + 1) % totalPages)}
              aria-label="Next news"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="news-grid">
          {visibleItems.map((item) => (
            <NewsCard
              key={item.id}
              image={item.image}
              date={item.date}
              title={item.title[lang]}
              summary={item.summary[lang]}
            />
          ))}
        </div>

        <div className="carousel-dots">
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              className={`carousel-dot ${page === idx ? 'is-active' : ''}`}
              onClick={() => setPage(idx)}
              aria-label={`News slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
