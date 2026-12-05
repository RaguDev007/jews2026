import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  if (!product) return null;

  // Find the image safely, no matter how the backend names it
  let imageUrl = 'https://placehold.co/400x400?text=No+Image';

  if (product.images && product.images.length > 0) {
    const cover = product.images.find(img => img.isCover) || product.images[0];
    imageUrl = cover.imageUrl || cover.url;
  } else if (product.primaryImageUrl) {
    imageUrl = product.primaryImageUrl;
  } else if (product.imageUrl) {
    imageUrl = product.imageUrl;
  }

  // Safely parse price
  const price = product.price ? Number(product.price).toLocaleString('en-IN') : 'N/A';
  const categoryName = product.category?.name || product.categoryName || 'Jewellery';

  return (
    <Link to={`/products/${product.slug || product.id}`} className="product-card">
      <div style={{ overflow: 'hidden', position: 'relative' }}>
        <img
          src={product.images?.[0]?.imageUrl || 'https://placehold.co/400x400?f0f0f0/333?text=No+Image'}
          alt={product.name}
          className="product-card-img"
          onError={(e) => { e.target.src = 'https://placehold.co/400x400?text=Image+Error'; }}
        />
        {product.isFeatured && <span className="badge" style={{ position: 'absolute', top: 10, right: 10 }}>Featured</span>}
      </div>

      <div className="product-card-body">
        <span className="product-card-cat">{categoryName}</span>
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-meta">{product.shortDescription || 'Beautiful handcrafted piece'}</p>
        <div className="product-card-price">₹{price}</div>
      </div>
    </Link>
  );
}