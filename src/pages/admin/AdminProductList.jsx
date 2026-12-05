import { useEffect, useState } from 'react';
import { productApi } from '../../api/productApi';
import { adminApi } from '../../api/adminApi';

export default function AdminProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  function load() {
    setLoading(true);
    productApi.getCatalogue({ page: 0, size: 100 })
      .then((res) => setProducts(res.data.content || []))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  async function handleDelete(id, name) {
    if (!window.confirm(`Delete "${name}"? This also removes its photos.`)) return;
    await adminApi.deleteProduct(id);
    load();
  }

  return (
    <div className="admin-card">
      <h2>All Products</h2>
      {loading ? (
        <p>Loading…</p>
      ) : products.length === 0 ? (
        <p className="empty-state">No products found. Add one to get started.</p>
      ) : (
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Photo</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => {
                const cover = p.images?.find((i) => i.isCover) || p.images?.[0];
                return (
                  <tr key={p.id}>
                    <td data-label="Photo">
                      <img
                        src={cover?.imageUrl || 'https://placehold.co/100x100?text=No+Img'}
                        alt={p.name}
                        style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: 6 }}
                      />
                    </td>
                    <td data-label="Name">{p.name}</td>
                    <td data-label="Category">{p.categoryName || '—'}</td>
                    <td data-label="Price">₹{Number(p.price).toLocaleString('en-IN')}</td>
                    <td data-label="Stock">{p.stockQuantity}</td>
                    <td data-label="Action" className="action-cell">
                      {/* Icon + Text Button */}
                      <button
                        className="btn btn-outline btn-icon"
                        onClick={() => handleDelete(p.id, p.name)}
                        aria-label="Delete product"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="3 6 5 6 21 6"></polyline>
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                          <line x1="10" y1="11" x2="10" y2="17"></line>
                          <line x1="14" y1="11" x2="14" y2="17"></line>
                        </svg>
                        <span className="btn-text">Delete</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}