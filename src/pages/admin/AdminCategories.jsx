import { useEffect, useState } from 'react';
import { productApi } from '../../api/productApi';
import { adminApi } from '../../api/adminApi';
import { extractErrorMessage } from '../../api/axiosClient';

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ name: '', metalType: 'GOLD' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadCategories();
  }, []);

  function loadCategories() {
    productApi.getCategories().then((res) => setCategories(res.data)).catch(() => { });
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleAdd(e) {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await adminApi.createCategory(form);
      setForm({ name: '', metalType: 'GOLD' });
      loadCategories();
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this category?')) return;
    try {
      await adminApi.deleteCategory(id);
      loadCategories();
    } catch (err) {
      alert(extractErrorMessage(err));
    }
  }

  return (
    <div className="admin-card">
      <h2>Categories</h2>

      {/* Form wrapper */}
      <form onSubmit={handleAdd} className="category-form-grid">
        <div className="field" style={{ marginBottom: 0 }}>
          <label>Category Name</label>
          <input name="name" value={form.name} onChange={handleChange} required placeholder="e.g. Necklaces" />
        </div>
        <div className="field" style={{ marginBottom: 0 }}>
          <label>Metal Type</label>
          <select name="metalType" value={form.metalType} onChange={handleChange}>
            <option value="GOLD">Gold</option>
            <option value="SILVER">Silver</option>
            <option value="PANCHALOHAM">Panchaloham</option>
          </select>
        </div>
        <button className="btn btn-primary" type="submit" disabled={submitting}>
          {submitting ? 'Adding…' : 'Add Category'}
        </button>
      </form>

      {error && <div className="upload-error" style={{ marginTop: '10px' }}>{error}</div>}

      {/* Responsive Table Wrapper */}
      <div className="table-responsive">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Metal</th>
              <th style={{ width: '100px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((c) => (
              <tr key={c.id}>
                <td data-label="Name">{c.name}</td>
                <td data-label="Metal">{c.metalType}</td>
                <td data-label="Action" className="action-cell">
                  <button
                    type="button"
                    onClick={() => handleDelete(c.id)}
                    className="btn btn-outline btn-icon"
                    aria-label="Delete category"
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
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}