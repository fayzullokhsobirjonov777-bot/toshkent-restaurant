import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { TRANSLATIONS } from './data/translations';
import HeroSection from './components/HeroSection';
import MenuGridSection from './components/MenuGridSection';
import AboutSection from './components/AboutSection';
import BanquetsSection from './components/BanquetsSection';
import NewsSection from './components/NewsSection';
import GallerySection from './components/GallerySection';
import Footer from './components/Footer';
import MenuPage from './components/MenuPage';
import ReservationCard from './components/ReservationCard';

export default function App() {
  const [lang, setLang] = useState('uz');
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedMenuCategory, setSelectedMenuCategory] = useState('asosiy');
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState(null);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setBookingModalOpen(false);
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const handleNavigate = (page, sectionId) => {
    setCurrentPage(page);
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectMenuCategory = (categoryId) => {
    setSelectedMenuCategory(categoryId);
    setCurrentPage('menu');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-root">
      {currentPage === 'home' ? (
        <>
          <HeroSection
            lang={lang}
            setLang={setLang}
            t={t}
            currentPage={currentPage}
            onNavigate={handleNavigate}
            onSelectMenuCategory={handleSelectMenuCategory}
          />
          <MenuGridSection
            lang={lang}
            t={t}
            onSelectCategory={handleSelectMenuCategory}
          />
          <AboutSection
            t={t}
            onOpenBooking={() => setBookingModalOpen(true)}
          />
          <BanquetsSection
            lang={lang}
            t={t}
            onOpenBooking={() => setBookingModalOpen(true)}
          />
          <NewsSection lang={lang} t={t} />
          <GallerySection
            lang={lang}
            t={t}
            onOpenLightbox={(item) => setLightboxItem(item)}
          />
        </>
      ) : (
        <MenuPage
          lang={lang}
          setLang={setLang}
          t={t}
          selectedCategoryId={selectedMenuCategory}
          onSelectCategory={handleSelectMenuCategory}
          onNavigateHome={handleNavigate}
          onOpenBookingModal={() => setBookingModalOpen(true)}
        />
      )}

      <Footer t={t} />

      {/* Booking Modal Popup */}
      {bookingModalOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setBookingModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            className="modal-close-btn"
            onClick={() => setBookingModalOpen(false)}
            aria-label="Close reservation modal"
          >
            <X size={20} />
          </button>
          <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: '880px' }}>
            <ReservationCard
              t={t}
              onNavigateBanquets={() => {
                setBookingModalOpen(false);
                handleNavigate('home', 'banquets');
              }}
            />
          </div>
        </div>
      )}

      {/* Gallery Lightbox */}
      {lightboxItem && (
        <div
          className="modal-backdrop"
          onClick={() => setLightboxItem(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            className="modal-close-btn"
            onClick={() => setLightboxItem(null)}
            aria-label="Close lightbox"
          >
            <X size={20} />
          </button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={lightboxItem.src} alt={lightboxItem.caption[lang]} />
            <p className="lightbox-caption">{lightboxItem.caption[lang]}</p>
          </div>
        </div>
      )}
    </div>
  );
}
