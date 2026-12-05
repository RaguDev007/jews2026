import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * COMPONENT — Navbar
 * ----------------------------------------------------------------
 * Desktop: sticky horizontal bar.
 * Mobile (<= 900px): hamburger button opens a slide-in drawer.
 *   - Drawer closes on: X click, backdrop click, route change, Esc key.
 *   - Navbar hides while scrolling DOWN, reappears scrolling UP —
 *     so it never "interrupts" product browsing on small screens.
 * ----------------------------------------------------------------
 */
export default function Navbar() {
  const location = useLocation();
  const { isLoggedIn } = useAuth();
  const isActive = (path) => (location.pathname === path ? 'active' : '');

  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  // ---- Close the mobile drawer whenever the route changes ----
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // ---- Lock body scroll while drawer is open ----
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // ---- Esc key closes drawer ----
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  // ---- Hide on scroll-down / show on scroll-up (mobile only) ----
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const isMobile = window.matchMedia('(max-width: 900px)').matches;
        if (!isMobile || menuOpen) {
          setHidden(false);
        } else if (y > lastY + 8 && y > 120) {
          setHidden(true);
        } else if (y < lastY - 8) {
          setHidden(false);
        }
        lastY = y;
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  return (
    <>
      <header className={`navbar ${hidden ? 'navbar-hidden' : ''}`}>
        <div className="navbar-inner">
          <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
            <span className="brand-name">Lalitha Jewelers</span>
            <span className="brand-tagline">Panchaloham · Gold · Silver</span>
          </Link>

          <nav className="nav-links">
            <Link to="/" className={isActive('/')}>Home</Link>
            <Link to="/products" className={isActive('/products')}>Catalogue</Link>
            <Link to="/rates" className={isActive('/rates')}>Today's Rate</Link>
            <Link to="/about" className={isActive('/about')}>About Us</Link>
            <Link to="/contact" className={isActive('/contact')}>Contact</Link>
          </nav>

          <div className="nav-cta">
            <Link to={isLoggedIn ? '/admin/dashboard' : '/admin/login'} className="btn btn-outline">
              {isLoggedIn ? 'Admin Panel' : 'Admin Login'}
            </Link>
          </div>

          {/* Hamburger — mobile only */}
          <button
            type="button"
            className={`nav-burger ${menuOpen ? 'open' : ''}`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* Backdrop — mobile only, tap to close */}
      <div
        className={`nav-backdrop ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Slide-in mobile drawer */}
      <aside className={`nav-drawer ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        <div className="nav-drawer-head">
          <span className="brand-name" style={{ fontSize: '1.4rem' }}>Menu</span>
          <button
            type="button"
            className="nav-drawer-close"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >×</button>
        </div>
        <nav className="nav-drawer-links">
          <Link to="/" className={isActive('/')} onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/products" className={isActive('/products')} onClick={() => setMenuOpen(false)}>Catalogue</Link>
          <Link to="/rates" className={isActive('/rates')} onClick={() => setMenuOpen(false)}>Today's Rate</Link>
          <Link to="/about" className={isActive('/about')} onClick={() => setMenuOpen(false)}>About Us</Link>
          <Link to="/contact" className={isActive('/contact')} onClick={() => setMenuOpen(false)}>Contact</Link>
          <Link to={isLoggedIn ? '/admin/dashboard' : '/admin/login'}
            className="btn btn-primary"
            style={{ width: '100%', color: 'white' }} onClick={() => setMenuOpen(false)}>{isLoggedIn ? 'Admin Panel' : 'Admin Login'}</Link>
        </nav>
        {/* <div className="nav-drawer-foot">
          <Link
            to={isLoggedIn ? '/admin/dashboard' : '/admin/login'}
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={() => setMenuOpen(false)}
          >
            {isLoggedIn ? 'Admin Panel' : 'Admin Login'}
          </Link>
        </div> */}
      </aside>
    </>
  );
}