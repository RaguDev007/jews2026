import { useEffect, useState } from 'react';

/**
 * COMPONENT — HeroCarousel
 * ----------------------------------------------------------------
 * Home page banner. Accepts ANY image (any aspect ratio/size) via
 * the `slides` prop — each slide's photo is displayed with
 * background-size:cover so every image looks clean regardless of
 * its original dimensions (the "accept all images, display at a
 * general size" requirement). Auto-advances every 5s, plus manual
 * arrows/dots.
 * ----------------------------------------------------------------
 * slides = [{ imageUrl, title, subtitle, ctaText, ctaLink }]
 */
export default function HeroCarousel({ slides = [] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  if (slides.length === 0) return null;

  const goTo = (i) => setIndex((i + slides.length) % slides.length);

  return (
    <div className="hero-carousel">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`hero-slide ${i === index ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide.imageUrl})` }}
        />
      ))}

      <div className="hero-caption">
        <p className="eyebrow" style={{ color: 'var(--color-gold-300)' }}>Lalitha Jewelers</p>
        <h1>{slides[index].title}</h1>
        <p>{slides[index].subtitle}</p>
        {slides[index].ctaText && (
          <a href={slides[index].ctaLink || '/products'} className="btn btn-gold">
            {slides[index].ctaText}
          </a>
        )}
      </div>

      {slides.length > 1 && (
        <>
          <button className="hero-arrow left" onClick={() => goTo(index - 1)} aria-label="Previous slide">‹</button>
          <button className="hero-arrow right" onClick={() => goTo(index + 1)} aria-label="Next slide">›</button>
          <div className="hero-dots">
            {slides.map((_, i) => (
              <button
                key={i}
                className={`hero-dot ${i === index ? 'active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
