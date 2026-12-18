import React, { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, Phone, Menu as MenuIcon, X } from 'lucide-react';
import { MENU_CATEGORIES } from '../data/restaurantData';

const LANGUAGES = [
  { code: 'uz', label: 'UZ' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
];

export default function Navbar({
  lang,
  setLang,
  t,
  currentPage,
  onNavigate,
  onSelectMenuCategory,
  solid = false,
}) {
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const langRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleNavClick = (page, sectionId) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className={`site-header ${solid ? 'site-header--solid' : ''}`}>
      <div className="container">
        <div className="header-top-row">
          {/* Top-Left Language Switcher */}
          <div className="lang-switcher" ref={langRef}>
            <button
              type="button"
              className="lang-pill"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-label="Change language"
            >
              <Globe size={15} />
              <span>{lang.toUpperCase()}</span>
              <ChevronDown size={14} />
            </button>

            {langOpen && (
              <div className="lang-dropdown">
                {LANGUAGES.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    className={`lang-option ${lang === item.code ? 'is-active' : ''}`}
                    onClick={() => {
                      setLang(item.code);
                      setLangOpen(false);
                    }}
                  >
                    <span>{item.label}</span>
                    {lang === item.code && <span>•</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Centered 5-Link Nav (Matches novikov-cafe.uz) */}
          <nav className="main-nav" aria-label="Primary navigation">
            <div className="nav-item-wrap">
              <button
                type="button"
                className={`nav-link ${currentPage === 'home' ? 'is-active' : ''}`}
                onClick={() => handleNavClick('home')}
              >
                {t.nav.home}
              </button>
            </div>

            <div className="nav-item-wrap">
              <button
                type="button"
                className={`nav-link ${currentPage === 'menu' ? 'is-active' : ''}`}
                onClick={() => onSelectMenuCategory('asosiy')}
              >
                <span>{t.nav.menu}</span>
                <ChevronDown size={13} />
              </button>
              <div className="menu-dropdown-panel">
                {MENU_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    className="menu-dropdown-item"
                    onClick={() => {
                      setMobileOpen(false);
                      onSelectMenuCategory(cat.id);
                    }}
                  >
                    {cat.titles[lang]}
                  </button>
                ))}
              </div>
            </div>

            <div className="nav-item-wrap">
              <button
                type="button"
                className="nav-link"
                onClick={() => handleNavClick('home', 'banquets')}
              >
                {t.nav.banquets}
              </button>
            </div>

            <div className="nav-item-wrap">
              <button
                type="button"
                className="nav-link"
                onClick={() => handleNavClick('home', 'booking')}
              >
                {t.nav.booking}
              </button>
            </div>

            <div className="nav-item-wrap">
              <button
                type="button"
                className="nav-link"
                onClick={() => handleNavClick('home', 'gallery')}
              >
                {t.nav.gallery}
              </button>
            </div>
          </nav>

          {/* Right Spacer / Mobile Hamburger */}
          <div className="header-right-spacer">
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <MenuIcon size={18} />
            </button>
          </div>
        </div>

        {/* Centered Brand Wordmark + Call Pill CTA */}
        <div className="brand-stack">
          <div
            className="brand-wordmark"
            onClick={() => handleNavClick('home')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && handleNavClick('home')}
          >
            <span className="brand-main">TOSHKENT</span>
            <span className="brand-script">Restaurant</span>
          </div>

          <a href="tel:+998783338888" className="pill-outline-btn">
            <Phone size={14} />
            <span>{t.callCta}</span>
          </a>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mobile-drawer">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="brand-main" style={{ fontSize: '22px' }}>
              TOSHKENT
            </span>
            <button
              type="button"
              className="mobile-menu-btn"
              style={{ display: 'inline-flex' }}
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
          </div>

          <button type="button" className="nav-link" onClick={() => handleNavClick('home')}>
            {t.nav.home}
          </button>
          <button type="button" className="nav-link" onClick={() => onSelectMenuCategory('asosiy')}>
            {t.nav.menu}
          </button>
          <button type="button" className="nav-link" onClick={() => handleNavClick('home', 'banquets')}>
            {t.nav.banquets}
          </button>
          <button type="button" className="nav-link" onClick={() => handleNavClick('home', 'booking')}>
            {t.nav.booking}
          </button>
          <button type="button" className="nav-link" onClick={() => handleNavClick('home', 'gallery')}>
            {t.nav.gallery}
          </button>
        </div>
      )}
    </header>
  );
}
