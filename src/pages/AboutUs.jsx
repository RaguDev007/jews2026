import { useEffect } from 'react';

/**
 * PAGE — AboutUs
 * SEO-friendly brand story page.
 */
export default function AboutUs() {
  useEffect(() => {
    document.title = 'About Lalitha Jewelers — Our Story';
  }, []);

  return (
    <section className="section container">
      <div className="split-page">
        <div>
          <p className="eyebrow">Our Story</p>
          <h1>About Lalitha Jewelers</h1>
          <p style={{ color: 'var(--color-ink-600)' }}>
            Lalitha Jewelers was founded with a simple promise: honest weight,
            fair pricing, and craftsmanship that honours South Indian tradition.
            Under the stewardship of owner Prabhas, every Panchaloham, Gold and
            Silver piece we sell is chosen and finished with care.
          </p>
          <ul className="info-list">
            <li><strong>What we specialise in:</strong> Panchaloham (5-metal alloy) rings, 22K gold ornaments, and 92.5 sterling silver jewellery.</li>
            <li><strong>Our promise:</strong> Transparent pricing tied to the day's market rate.</li>
            <li><strong>Our craftsmanship:</strong> Traditional designs, finished for modern everyday wear.</li>
          </ul>
        </div>
        <div className="detail-gallery-main" style={{ aspectRatio: '4/5' }}>
          <img
            src="https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?q=80&w=1200"
            alt="Lalitha Jewelers craftsmanship"
          />
        </div>
      </div>
    </section>
  );
}
