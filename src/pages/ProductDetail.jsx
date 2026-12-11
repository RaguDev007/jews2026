import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { productApi } from '../api/productApi';
import { useCart } from '../context/CartContext';

/**
 * PAGE — ProductDetail
 * Full product page: image gallery + specs + "Add to Cart".
 *
 * PAYMENT NOTE: Actual checkout/payment (e.g. Razorpay) needs live
 * merchant keys, so it's scaffolded here rather than wired to a
 * sandbox. To go live:
 *   1) Get a Razorpay (or preferred gateway) account + key.
 *   2) Add VITE_RAZORPAY_KEY_ID to frontend/.env
 *   3) On "Pay Now", call a new backend endpoint POST /api/orders
 *      that creates a Razorpay order server-side, then open
 *      Razorpay's Checkout.js with the returned order id.
 */
export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    productApi.getBySlug(slug).then((res) => {
      setProduct(res.data);
      document.title = `${res.data.name} | Lalitha Jewelers`;
    }).catch(() => { });
  }, [slug]);

  if (!product) return <p className="empty-state">Loading…</p>;

  const images = product.images?.length ? product.images : [{ imageUrl: '/placeholder-jewel.svg', altText: product.name }];

  return (
    <section className="section container">
      <div className="detail-grid">
        <div>
          <div className="detail-gallery-main">
            <img src={images[activeImage].imageUrl} alt={images[activeImage].altText || product.name} />
          </div>
          {images.length > 1 && (
            <div className="detail-gallery-thumbs">
              {images.map((img, i) => (
                <img
                  key={i}
                  src={img.imageUrl}
                  alt={img.altText}
                  className={i === activeImage ? 'active' : ''}
                  onClick={() => setActiveImage(i)}
                />
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="eyebrow">{product.categoryName}</p>
          <h1>{product.name}</h1>
          <p style={{ color: 'var(--color-ink-600)' }}>{product.shortDescription}</p>
          <div className="detail-price">₹ {Number(product.price).toLocaleString('en-IN')}</div>

          <div className="detail-spec-row"><span>Purity</span><span>{product.purity || '—'}</span></div>
          <div className="detail-spec-row"><span>Weight</span><span>{product.weightInGrams ? `${product.weightInGrams} g` : '—'}</span></div>
          <div className="detail-spec-row"><span>Availability</span><span>{product.stockQuantity > 0 ? 'In Stock' : 'Made to Order'}</span></div>

          <div className="detail-actions">
            <button className="btn btn-primary" onClick={() => { addItem(product); setAdded(true); }}>
              {added ? 'Added to Cart ✓' : 'Add to Cart'}
            </button>
            <button className="btn btn-gold">Buy Now</button>
          </div>

          {product.description && (
            <div style={{ marginTop: 34 }}>
              <h3>Product Story</h3>
              <p style={{ color: 'var(--color-ink-600)', whiteSpace: 'pre-line' }}>{product.description}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
