import React from 'react';

export default function AboutSection({ t, onOpenBooking }) {
  return (
    <section className="section-block" id="about">
      <div className="container">
        <div className="split-grid">
          <div className="editorial-copy">
            <h2 className="section-heading">{t.sections.aboutHeading}</h2>
            {t.sections.aboutParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
            <div style={{ marginTop: '12px' }}>
              <button type="button" className="pill-crimson-btn" onClick={onOpenBooking}>
                {t.sections.learnMore}
              </button>
            </div>
          </div>

          <div className="editorial-media">
            <img
              src="/images/about-cuisine.jpg"
              alt="TOSHKENT Signature Charcoal Cuisine"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
