import { Link } from 'react-router-dom';

/**
 * COMPONENT — Footer
 * Shop info, quick links, and contact — shown on every public page.
 */
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h4>Lalitha Jewelers</h4>
          <p>
            Handcrafted Panchaloham, Gold and Silver ornaments, made with
            traditional South Indian craftsmanship. Owned & run by Prabhas.
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          <p><Link to="/products">Full Catalogue</Link></p>
          <p><Link to="/rates">Today's Gold & Silver Rate</Link></p>
          <p><Link to="/about">About Us</Link></p>
          <p><Link to="/contact">Contact Us</Link></p>
        </div>
        <div>
          <h4>Visit / Reach Us</h4>
          <p>Telangana, India</p>
          <p>Owner: Prabhas</p>
          <p>Mon–Sat, 10:00 AM – 8:30 PM</p>
        </div>
      </div>
      <div className="footer-bottom">
        © {new Date().getFullYear()} Lalitha Jewelers. All rights reserved.
      </div>
    </footer>
  );
}
