import React from 'react';
import { BANQUET_ZONES } from '../data/restaurantData';

export default function BanquetsSection({ lang, t, onOpenBooking }) {
  return (
    <section className="section-block" id="banquets">
      <div className="container">
        <div className="split-grid split-grid--reversed">
          <div className="editorial-media">
            <img
              src="/images/banquet-hall.jpg"
              alt="TOSHKENT Private Banquet Hall"
              loading="lazy"
            />
          </div>

          <div className="editorial-copy">
            <h2 className="section-heading">{t.sections.banquetsHeading}</h2>
            <p>{t.sections.banquetsIntro}</p>

            <div className="banquet-list">
              {BANQUET_ZONES.map((zone, idx) => (
                <div key={idx}>
                  <div className="banquet-floor-title">{zone.floor[lang]}</div>
                  {zone.halls.map((hall, hIdx) => (
                    <div key={hIdx} className="banquet-hall-row">
                      • {hall.name[lang]} — {hall.capacity[lang]}
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div style={{ marginTop: '14px' }}>
              <button type="button" className="pill-crimson-btn" onClick={onOpenBooking}>
                {t.sections.learnMore}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
