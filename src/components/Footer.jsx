import React from 'react';
import { Send, Instagram, ArrowUp } from 'lucide-react';

export default function Footer({ t }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-contacts">
            <span className="footer-label">{t.footer.phoneLabel}</span>
            <a href="tel:+998783338888" className="footer-value">
              +998 (78) 333-88-88
            </a>

            <span className="footer-label">{t.footer.hoursLabel}</span>
            <span className="footer-value">{t.footer.hoursValue}</span>

            <span className="footer-label">{t.footer.addressLabel}</span>
            <span className="footer-value">{t.footer.addressValue}</span>
          </div>

          <div className="footer-socials">
            <a
              href="https://t.me/toshkent_restaurant"
              target="_blank"
              rel="noreferrer"
              className="social-pill-btn"
            >
              <Send size={15} />
              <span>Telegram</span>
            </a>
            <a
              href="https://instagram.com/toshkent.restaurant"
              target="_blank"
              rel="noreferrer"
              className="social-pill-btn"
            >
              <Instagram size={15} />
              <span>Instagram</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{t.footer.copyright}</span>
          <span>{t.footer.poweredBy}</span>
        </div>
      </div>

      <button
        type="button"
        className="back-to-top-btn"
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <ArrowUp size={18} />
      </button>
    </footer>
  );
}
