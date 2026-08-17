import React, { useState, useEffect } from 'react';
import { ChevronRight, Clock, Award, Sparkles } from 'lucide-react';
import { HERO_SLIDES } from '../../data/groceryData';

export const HeroBannerCarousel = ({ onSelectCategory }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[currentSlide];

  return (
    <section className="nb-hero-section">
      <div className="nb-hero-carousel">
        {/* Background Image Layer */}
        {HERO_SLIDES.map((s, index) => (
          <div
            key={s.id}
            className="nb-hero-slide-bg"
            style={{
              backgroundImage: `url(${s.image})`,
              opacity: index === currentSlide ? 1 : 0,
              transform: index === currentSlide ? 'scale(1)' : 'scale(1.04)',
              transition: 'opacity 0.8s ease-in-out, transform 4s ease-out',
            }}
          />
        ))}

        {/* Gradient Overlay */}
        <div
          className="nb-hero-slide-overlay"
          style={{ background: slide.bgGradient }}
        />

        {/* Slide Content */}
        <div className="nb-hero-content">
          <div className="nb-hero-tag">
            <Sparkles size={13} />
            <span>{slide.tag}</span>
          </div>

          <h1 className="nb-hero-title">{slide.title}</h1>
          <p className="nb-hero-sub">{slide.subtitle}</p>

          <div className="nb-hero-actions">
            <button
              type="button"
              className="nb-hero-cta"
              onClick={() => onSelectCategory(slide.categoryTarget)}
            >
              <span>{slide.ctaText}</span>
              <ChevronRight size={18} />
            </button>

            <div className="nb-hero-badge-pill">
              <Award size={16} color="var(--nb-gold)" />
              <span>{slide.badge}</span>
            </div>
          </div>
        </div>

        {/* Carousel Dots */}
        <div className="nb-carousel-dots">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              className={`nb-carousel-dot ${idx === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(idx)}
              title={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
