import React, { useState } from 'react';
import { Check, Users, Calendar, Clock } from 'lucide-react';

const TIME_SLOTS = ['12:00', '14:00', '18:00', '19:30', '20:30', '21:30', '22:30'];

export default function ReservationCard({ t, onNavigateBanquets }) {
  const today = new Date().toISOString().split('T')[0];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState(today);
  const [time, setTime] = useState('19:30');
  const [comment, setComment] = useState('');
  const [consent, setConsent] = useState(true);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim() || !consent) {
      setError(t.booking.validationRequired);
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    setEmail('');
    setComment('');
  };

  return (
    <div className="booking-card" id="booking">
      <h2 className="booking-title">{t.booking.title}</h2>
      <div className="booking-meta">
        <div>
          <strong>{t.booking.restaurantName}</strong>
        </div>
        <div>{t.booking.address}</div>
        <div>{t.booking.hours}</div>
      </div>

      {submitted ? (
        <div className="booking-success-box">
          <div className="booking-success-icon">
            <Check size={28} />
          </div>
          <h3 style={{ fontSize: '22px', fontWeight: 500, marginBottom: '10px', color: '#111' }}>
            {t.booking.successTitle}
          </h3>
          <p style={{ color: '#555', maxWidth: '460px', margin: '0 auto 24px', fontSize: '15px' }}>
            {t.booking.successBody}
          </p>
          <p style={{ color: '#222', fontSize: '14px', marginBottom: '22px' }}>
            <strong>{name}</strong> • +998 {phone} • {guests} • {date} ({time})
          </p>
          <button type="button" className="pill-crimson-btn" onClick={resetForm}>
            {t.booking.bookAnother}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className="booking-grid">
            {/* Name */}
            <div className="booking-field">
              <label className="booking-label" htmlFor="res-name">
                {t.booking.nameLabel}
              </label>
              <div className="pill-input-shell">
                <input
                  id="res-name"
                  type="text"
                  className="pill-input"
                  placeholder={t.booking.namePlaceholder}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>

            {/* Phone with +998 UZ flag */}
            <div className="booking-field">
              <label className="booking-label" htmlFor="res-phone">
                {t.booking.phoneLabel}
              </label>
              <div className="pill-input-shell">
                <div className="phone-prefix">
                  <span className="uz-flag" aria-hidden="true">
                    <span style={{ flex: 1, background: '#1eb53a', order: 3 }} />
                    <span style={{ height: '2px', background: '#ce1126', order: 2 }} />
                    <span style={{ flex: 1, background: '#ffffff', order: 2 }} />
                    <span style={{ height: '2px', background: '#ce1126', order: 1 }} />
                    <span style={{ flex: 1, background: '#0099b5', order: 0 }} />
                  </span>
                  <span>+998</span>
                </div>
                <input
                  id="res-phone"
                  type="tel"
                  className="pill-input"
                  placeholder={t.booking.phonePlaceholder}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            {/* Email */}
            <div className="booking-field">
              <label className="booking-label" htmlFor="res-email">
                {t.booking.emailLabel}
              </label>
              <div className="pill-input-shell">
                <input
                  id="res-email"
                  type="email"
                  className="pill-input"
                  placeholder={t.booking.emailPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {/* Guests Stepper */}
            <div className="booking-field">
              <label className="booking-label">{t.booking.guestsLabel}</label>
              <div className="pill-input-shell stepper-shell">
                <button
                  type="button"
                  className="stepper-btn"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  aria-label="Decrease guests"
                >
                  −
                </button>
                <span className="stepper-value" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  <Users size={15} color="#C41E24" />
                  {guests}
                </span>
                <button
                  type="button"
                  className="stepper-btn"
                  onClick={() => setGuests((g) => Math.min(24, g + 1))}
                  aria-label="Increase guests"
                >
                  +
                </button>
              </div>
            </div>

            {/* Date */}
            <div className="booking-field">
              <label className="booking-label" htmlFor="res-date">
                {t.booking.dateLabel}
              </label>
              <div className="pill-input-shell" style={{ gap: '10px' }}>
                <Calendar size={16} color="#C41E24" />
                <input
                  id="res-date"
                  type="date"
                  className="pill-input"
                  min={today}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
            </div>

            {/* Time Chips */}
            <div className="booking-field">
              <label className="booking-label" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Clock size={13} color="#C41E24" />
                {t.booking.timeLabel}
              </label>
              <div className="time-slots-row">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    className={`time-chip ${time === slot ? 'is-selected' : ''}`}
                    onClick={() => setTime(slot)}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Comment */}
            <div className="booking-field booking-field--full">
              <label className="booking-label" htmlFor="res-comment">
                {t.booking.commentLabel}
              </label>
              <div className="pill-input-shell">
                <input
                  id="res-comment"
                  type="text"
                  className="pill-input"
                  placeholder={t.booking.commentPlaceholder}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
              </div>
            </div>
          </div>

          <p className="booking-footnote">
            {t.booking.banquetNotePrefix}{' '}
            <button
              type="button"
              className="booking-footnote-link"
              onClick={onNavigateBanquets}
            >
              {t.booking.banquetNoteLink}
            </button>
          </p>

          {error && <div className="booking-error">{error}</div>}

          <div className="booking-actions">
            <label className="consent-label">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
              />
              <span>{t.booking.consent}</span>
            </label>

            <button type="submit" className="pill-crimson-btn">
              {t.booking.submit}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
