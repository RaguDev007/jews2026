import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import HeroCarousel from '../components/HeroCarousel';
import MetalRateTicker from '../components/MetalRateTicker';
import ProductCard from '../components/ProductCard';
import { productApi } from '../api/productApi';
import useReveal from '../api/useReveal';

const HERO_SLIDES = [
  {
    imageUrl: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?q=80&w=1600',
    title: 'Timeless Panchaloham & Gold',
    subtitle: 'Handcrafted ornaments rooted in South Indian tradition — finished by hand, weighed honestly.',
    ctaText: 'Explore the Catalogue',
    ctaLink: '/products',
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1600',
    title: "Today's Silver Collection",
    subtitle: 'Pure 92.5 sterling silver, priced fairly, weighed transparently at today\'s Telangana market rate.',
    ctaText: 'View Silver Items',
    ctaLink: '/products?metal=SILVER',
  },
];

const TRUST_ITEMS = [
  { icon: '✦', title: 'Handcrafted', text: 'By master artisans' },
  { icon: '◈', title: 'Hallmarked', text: 'BIS certified purity' },
  { icon: '✺', title: 'Transparent Pricing', text: 'Today\'s live rates' },
  { icon: '❦', title: 'Lifetime Polish', text: 'Complimentary care' },
];

const METALS = [
  {
    name: 'Panchaloham',
    tagline: 'The sacred five-metal alloy',
    desc: 'Temple-heirloom pieces cast in the traditional five-metal blend.',
    image: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?q=80&w=1000',
    link: '/products?metal=PANCHALOHAM',
  },
  {
    name: 'Gold',
    tagline: '22K & 24K bullion-grade',
    desc: 'Timeless gold ornaments for weddings, festivals, and heirlooms.',
    image: 'https://images.unsplash.com/photo-1610694955371-d4a3e0ce4b52?q=80&w=1000',
    link: '/products?metal=GOLD',
  },
  {
    name: 'Silver',
    tagline: '92.5 sterling silver',
    desc: 'Everyday elegance and festive statement pieces, fairly priced.',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1000',
    link: '/products?metal=SILVER',
  },
];

const TESTIMONIALS = [
  {
    quote: 'The Panchaloham pendant I ordered arrived beautifully packaged and true to weight. You can feel the craftsmanship — it\'s the kind of piece you pass down.',
    name: 'Ananya R.',
    location: 'Hyderabad',
  },
  {
    quote: 'I\'ve bought gold from many jewellers, but the transparency here is unmatched. The rates match the day\'s market, and the hallmarking is genuine.',
    name: 'Karthik V.',
    location: 'Warangal',
  },
  {
    quote: 'Ordered a silver gift set for my mother\'s birthday. The finish and detail exceeded what I expected at this price point. Will return.',
    name: 'Sneha M.',
    location: 'Bengaluru',
  },
];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  useReveal();

  useEffect(() => {
    document.title = 'Lalitha Jewelers — Panchaloham, Gold & Silver Ornaments';

    const loadProducts = async () => {
      try {
        // 1. Try Featured API
        const res = await productApi.getFeatured();
        let items = res?.data?.content || [];

        // 2. If empty, try standard Catalogue API
        if (items.length === 0) {
          const catRes = await productApi.getCatalogue({ page: 0, size: 4 });
          items = catRes?.data?.content || [];
        }

        // 3. Log it so you can see the exact data in the browser console (F12)
        console.log("Home Page Products Loaded:", items);

        // 4. Only set if valid array
        if (Array.isArray(items)) {
          setFeatured(items);
        } else {
          setFeatured([]);
        }
      } catch (err) {
        console.error("Failed to load home products:", err);
        setFeatured([]);
      }
    };

    loadProducts();
  }, []);

  return (
    <>
      <HeroCarousel slides={HERO_SLIDES} />
      <MetalRateTicker />

      {/* ---- Trust bar ---- */}
      <div className="home-trust">
        <div className="home-trust-inner">
          {TRUST_ITEMS.map((t) => (
            <div key={t.title} className="home-trust-item">
              <span className="home-trust-icon" aria-hidden="true">{t.icon}</span>
              <div>
                <strong>{t.title}</strong>
                <span>{t.text}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ---- Featured collection ---- */}
      <section className="section container">
        <div className="section-head reveal">
          <p className="eyebrow">Featured Collection</p>
          <h2>Pieces Worth Passing Down</h2>
        </div>
        {featured.length > 0 ? (
          <div className="product-grid">
            {featured.map((p, i) => (
              <div key={p.id} className="reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-state">Products will appear here once added by the admin.</p>
        )}
      </section>

      <div className="kasu-divider container" />

      {/* ---- Shop by metal ---- */}
      <section className="section container">
        <div className="section-head reveal">
          <p className="eyebrow">Shop by Metal</p>
          <h2>Three Traditions, One House</h2>
        </div>
        <div className="home-metal-grid">
          {METALS.map((m, i) => (
            <Link
              key={m.name}
              to={m.link}
              className="home-metal-card reveal"
              style={{ backgroundImage: `url(${m.image})`, transitionDelay: `${i * 80}ms` }}
            >
              <div className="home-metal-card-inner">
                <p className="eyebrow" style={{ color: 'var(--color-gold-300)', marginBottom: 6 }}>{m.tagline}</p>
                <h3>{m.name}</h3>
                <p>{m.desc}</p>
                <span className="home-metal-card-link">Explore →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ---- Craft / heritage split ---- */}
      <section className="home-craft">
        <div className="container home-craft-inner">
          <div className="home-craft-media reveal">
            <img
              src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=1200"
              alt="Artisan hand-finishing a gold ornament"
              loading="lazy"
            />
          </div>
          <div className="home-craft-text reveal">
            <p className="eyebrow">Our Craft</p>
            <h2>Panchaloham · Gold · Silver</h2>
            <p>
              Panchaloham — the sacred five-metal alloy — sits alongside our 22K gold
              and 92.5 sterling silver ranges. Every piece is finished by hand and
              weighed transparently at today's Telangana market rate, so you always
              know exactly what you're holding.
            </p>
            <p>
              Owned and run by Prabhas, Lalitha Jewelers has served families across
              Telangana for decades with one rule: honest weight, honest price, and
              craftsmanship that outlasts trends.
            </p>
            <div className="home-craft-stats">
              <div className="home-craft-stat">
                <strong>40+</strong>
                <span>Years of Legacy</span>
              </div>
              <div className="home-craft-stat">
                <strong>100%</strong>
                <span>Hallmarked</span>
              </div>
              <div className="home-craft-stat">
                <strong>3</strong>
                <span>Precious Metals</span>
              </div>
            </div>
            <Link to="/about" className="btn btn-outline">Read Our Story</Link>
          </div>
        </div>
      </section>

      {/* ---- Testimonials ---- */}
      <section className="home-testimonials container">
        <div className="section-head reveal">
          <p className="eyebrow">From Our Patrons</p>
          <h2>Trusted, Generational Craft</h2>
        </div>
        <div className="home-testi-grid">
          {TESTIMONIALS.map((t, i) => (
            <div key={t.name} className="home-testi-card reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <div className="home-testi-stars" aria-label="5 out of 5 stars">★★★★★</div>
              <p className="home-testi-quote">{t.quote}</p>
              <div className="home-testi-author">
                <div className="home-testi-avatar" aria-hidden="true">{t.name.charAt(0)}</div>
                <div>
                  <div className="home-testi-name">{t.name}</div>
                  <div className="home-testi-loc">{t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---- Newsletter ---- */}
      <section className="home-newsletter">
        <div className="container">
          <p className="eyebrow" style={{ color: 'var(--color-gold-300)' }}>Stay in the Loop</p>
          <h2>First Looks, Private Offers</h2>
          <p>
            New arrivals, festival collections, and members-only pricing — delivered
            to your inbox. No spam, ever.
          </p>
          <form className="home-newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="you@example.com" required aria-label="Email address" />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </section>
    </>
  );
}