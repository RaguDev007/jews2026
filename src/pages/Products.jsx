import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CategoryFilter from '../components/CategoryFilter';
import ProductCard from '../components/ProductCard';
import { productApi } from '../api/productApi';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const activeMetal = searchParams.get('metal');
  const activeCategoryId = searchParams.get('categoryId') ? Number(searchParams.get('categoryId')) : null;

  useEffect(() => {
    document.title = 'Shop Panchaloham, Gold & Silver Jewellery | Lalitha Jewelers';
    productApi.getCategories().then((res) => setCategories(res.data)).catch(() => { });
  }, []);

  useEffect(() => {
    setLoading(true);
    productApi.getCatalogue({
      metalType: activeMetal || undefined,
      categoryId: activeCategoryId || undefined,
      search: search || undefined,
      page: 0,
      size: 24,
    })
      .then((res) => setProducts(res.data.content || []))
      .finally(() => setLoading(false));
  }, [activeMetal, activeCategoryId, search]);

  function updateParam(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value); else next.delete(key);
    setSearchParams(next);
    // Removed: setMobileFiltersOpen(false) - Now the user can select multiple filters and close it manually
  }

  return (
    <section className="section container">
      <div className="section-head">
        <p className="eyebrow">Full Catalogue</p>
        <h2>Browse Our Jewellery</h2>
      </div>

      <div className="mobile-filter-bar">
        <button
          className="btn btn-outline"
          onClick={() => setMobileFiltersOpen(true)}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
          </svg>
          Filter & Search
        </button>
        <span className="mobile-results-count">{products.length} items</span>
      </div>

      <div className="products-layout">
        <div className={`filter-panel-wrapper ${mobileFiltersOpen ? 'mobile-open' : ''}`}>
          <div className="mobile-filter-header">
            <h3>Filters</h3>
            <button className="close-filter-btn" onClick={() => setMobileFiltersOpen(false)}>×</button>
          </div>

          {/* We pass a prop to CategoryFilter to force it to re-render properly on mobile */}
          <CategoryFilter
            categories={categories}
            activeMetal={activeMetal}
            activeCategoryId={activeCategoryId}
            onMetalChange={(m) => updateParam('metal', m)}
            onCategoryChange={(id) => updateParam('categoryId', id)}
            search={search}
            onSearchChange={setSearch}
            isMobile={mobileFiltersOpen}
            onClose={() => setMobileFiltersOpen(false)} // <--- NEW: Pass the state setter
          />
        </div>

        {mobileFiltersOpen && (
          <div className="mobile-filter-backdrop" onClick={() => setMobileFiltersOpen(false)} />
        )}

        <div>
          {loading ? (
            <p className="empty-state">Loading products…</p>
          ) : products.length === 0 ? (
            <p className="empty-state">No products match these filters yet.</p>
          ) : (
            <div className="product-grid">
              {products.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}