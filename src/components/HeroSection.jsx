import React, { useState } from 'react';
import { Play, Pause, Sparkles } from 'lucide-react';
import Navbar from './Navbar';
import ReservationCard from './ReservationCard';
import { HERO_VIDEOS } from '../data/restaurantData';

export default function HeroSection({
  lang,
  setLang,
  t,
  currentPage,
  onNavigate,
  onSelectMenuCategory,
}) {
  const [videoIdx, setVideoIdx] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = React.useRef(null);

  const handleVideoError = () => {
    if (videoIdx < HERO_VIDEOS.length - 1) {
      setVideoIdx((prev) => prev + 1);
    } else {
      setVideoReady(false);
    }
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const cycleVideo = (e) => {
    e.stopPropagation();
    setVideoReady(false);
    setVideoIdx((prev) => (prev + 1) % HERO_VIDEOS.length);
  };

  return (
    <section className="hero-wrapper">
      {/* Elite Full-Bleed Background Video + Luxury Interior Poster Fallback */}
      <div className="hero-media-layer">
        <img
          src="/images/hero-interior.jpg"
          alt="TOSHKENT Restaurant Interior"
          className="hero-poster-fallback"
        />

        <video
          ref={videoRef}
          key={HERO_VIDEOS[videoIdx]}
          className="hero-video"
          style={{ opacity: videoReady ? 1 : 0 }}
          autoPlay
          loop
          muted
          playsInline
          poster="/images/hero-interior.jpg"
          onCanPlay={() => setVideoReady(true)}
          onError={handleVideoError}
        >
          <source src={HERO_VIDEOS[videoIdx]} type="video/mp4" />
        </video>

        <div className="hero-scrim" />
      </div>

      {/* Subtle Atmosphere Video Pill */}
      <div className="hero-video-badge" onClick={togglePlay} title={t.heroVideoLabel}>
        <span className="live-dot" />
        <span>{t.heroVideoLabel}</span>
        {isPlaying ? <Pause size={12} /> : <Play size={12} />}
        <button
          type="button"
          onClick={cycleVideo}
          style={{
            background: 'none',
            border: 'none',
            color: 'inherit',
            display: 'inline-flex',
            cursor: 'pointer',
            paddingLeft: '4px',
            borderLeft: '1px solid rgba(255,255,255,0.25)',
          }}
          aria-label="Switch video scene"
          title="Switch atmosphere video"
        >
          <Sparkles size={12} />
        </button>
      </div>

      {/* Transparent Top Overlay Navbar + Brand Stack */}
      <Navbar
        lang={lang}
        setLang={setLang}
        t={t}
        currentPage={currentPage}
        onNavigate={onNavigate}
        onSelectMenuCategory={onSelectMenuCategory}
      />

      {/* Centered Floating White Reservation Card */}
      <div className="container booking-hero-container">
        <ReservationCard
          t={t}
          onNavigateBanquets={() => onNavigate('home', 'banquets')}
        />
      </div>
    </section>
  );
}
