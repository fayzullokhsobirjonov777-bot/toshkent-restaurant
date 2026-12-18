import React from 'react';
import Navbar from './Navbar';
import { MENU_CATEGORIES } from '../data/restaurantData';

export default function MenuPage({
  lang,
  setLang,
  t,
  selectedCategoryId,
  onSelectCategory,
  onNavigateHome,
  onOpenBookingModal,
}) {
  const activeCategory =
    MENU_CATEGORIES.find((cat) => cat.id === selectedCategoryId) || MENU_CATEGORIES[2];

  return (
    <>
      <Navbar
        lang={lang}
        setLang={setLang}
        t={t}
        currentPage="menu"
        onNavigate={onNavigateHome}
        onSelectMenuCategory={onSelectCategory}
        solid
      />

      <main className="white-subpage">
        <div className="container">
          {/* Crimson Breadcrumbs */}
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => onNavigateHome('home')}
            >
              {t.menuPage.breadcrumbHome}
            </button>
            <span>/</span>
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => onSelectCategory('asosiy')}
            >
              {t.menuPage.breadcrumbMenu}
            </button>
            <span>/</span>
            <span style={{ color: '#222' }}>{activeCategory.titles[lang]}</span>
          </nav>

          <h1 className="subpage-h1">
            {t.menuPage.pageTitle} — {activeCategory.titles[lang]}
          </h1>

          {/* Dark-Vignetted Hero Banner */}
          <div className="menu-hero-banner">
            <img src={activeCategory.image} alt={activeCategory.titles[lang]} />
            <div className="menu-hero-banner-content">
              <h2 style={{ fontSize: '30px', fontWeight: 400, marginBottom: '8px' }}>
                {activeCategory.titles[lang]}
              </h2>
              <p style={{ maxWidth: '640px', fontSize: '15px', color: '#e5e5e5' }}>
                {activeCategory.description[lang]}
              </p>
            </div>
          </div>

          {/* Dual CTA Bar */}
          <div className="menu-cta-bar">
            <button type="button" className="pill-crimson-btn" onClick={onOpenBookingModal}>
              {t.menuPage.bookTableBtn}
            </button>
            <button
              type="button"
              className="pill-dark-outline-btn"
              onClick={() => onSelectCategory(activeCategory.id === 'bar' ? 'vino' : 'bar')}
            >
              {t.menuPage.drinksBtn}
            </button>
          </div>

          {/* Category Switcher Tabs */}
          <div className="category-tabs">
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`category-tab ${cat.id === activeCategory.id ? 'is-active' : ''}`}
                onClick={() => onSelectCategory(cat.id)}
              >
                {cat.titles[lang]}
              </button>
            ))}
          </div>

          {/* Course Groups & 2-Column Dish Cards */}
          {activeCategory.sections.map((section, sIdx) => (
            <section key={sIdx}>
              <h2 className="course-group-title">{section.name[lang]}</h2>
              <div className="dishes-grid">
                {section.items.map((dish, dIdx) => (
                  <article key={dIdx} className="dish-card">
                    <div className="dish-thumb">
                      <img src={dish.image} alt={dish.name[lang]} loading="lazy" />
                    </div>
                    <div className="dish-info">
                      <h3 className="dish-name">{dish.name[lang]}</h3>
                      <span className="dish-weight">{dish.weight}</span>
                      <span className="dish-price">
                        {dish.price} {t.menuPage.currency}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
    </>
  );
}
