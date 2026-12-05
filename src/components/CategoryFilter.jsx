export default function CategoryFilter({
  categories,
  activeMetal,
  activeCategoryId,
  onMetalChange,
  onCategoryChange,
  search,
  onSearchChange,
  isMobile,
  onClose // <--- NEW: Accept the close function
}) {
  const metals = ['GOLD', 'SILVER', 'PANCHALOHAM'];

  const clearAll = () => {
    onMetalChange(null);
    onCategoryChange(null);
    onSearchChange('');
  };

  return (
    <div className="filter-panel">
      <div className="search-box">
        <input
          type="text"
          placeholder="Search jewellery..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="filter-group">
        <h4>Metal Type</h4>
        <button
          type="button"
          className={`filter-option ${!activeMetal ? 'active' : ''}`}
          onClick={() => onMetalChange(null)}
        >
          All
        </button>
        {metals.map((m) => (
          <button
            key={m}
            type="button"
            className={`filter-option ${activeMetal === m ? 'active' : ''}`}
            onClick={() => onMetalChange(m)}
          >
            {m.charAt(0) + m.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      <div className="filter-group">
        <h4>Category</h4>
        <button
          type="button"
          className={`filter-option ${!activeCategoryId ? 'active' : ''}`}
          onClick={() => onCategoryChange(null)}
        >
          All Categories
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`filter-option ${activeCategoryId === c.id ? 'active' : ''}`}
            onClick={() => onCategoryChange(c.id)}
          >
            {c.name}
          </button>
        ))}
      </div>

      {isMobile && (
        <div style={{ padding: '20px 0', marginTop: 'auto', borderTop: '1px solid var(--color-line)' }}>
          <button
            type="button"
            className="btn btn-primary"
            style={{ width: '100%', marginBottom: '10px' }}
            onClick={onClose} // <--- FIXED: Now it calls the prop
          >
            Show Results
          </button>
          <button type="button" className="btn btn-outline" style={{ width: '100%' }} onClick={clearAll}>
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}