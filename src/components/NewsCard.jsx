import React from 'react';

/**
 * Yangilik / tadbir kartochkasi (Bosh sahifa → "Yangiliklar va Tadbirlar" bo'limi).
 * Props:
 *  - image   {string} rasm manzili
 *  - date    {string} sana va vaqt
 *  - title   {string} sarlavha (tanlangan tilda)
 *  - summary {string} qisqa tavsif (tanlangan tilda)
 */
export default function NewsCard({ image, date, title, summary }) {
  return (
    <article className="news-card">
      <div className="news-card-img">
        <img src={image} alt={title} loading="lazy" />
      </div>
      <div className="news-card-body">
        <span className="news-date">{date}</span>
        <h3 className="news-title">{title}</h3>
        <p className="news-summary">{summary}</p>
      </div>
    </article>
  );
}
