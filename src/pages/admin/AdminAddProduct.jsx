import { useEffect, useState } from 'react';
import { productApi } from '../../api/productApi';
import { adminApi } from '../../api/adminApi';
import { extractErrorMessage } from '../../api/axiosClient';

const MAX_IMAGE_SIZE_MB = 5;
const MAX_IMAGE_SIZE_BYTES = MAX_IMAGE_SIZE_MB * 1024 * 1024;

export default function AdminAddProduct() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    name: '', shortDescription: '', description: '', categoryId: '',
    price: '', weightInGrams: '', purity: '', stockQuantity: '1',
    isActive: true, isFeatured: false,
  });
  const [files, setFiles] = useState([]);
  const [fileError, setFileError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    productApi.getCategories().then((res) => setCategories(res.data)).catch(() => { });
  }, []);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  }

  function handleFileSelect(e) {
    const selected = Array.from(e.target.files || []);
    const tooBig = selected.filter((f) => f.size > MAX_IMAGE_SIZE_BYTES);

    if (tooBig.length > 0) {
      setFileError(
        `${tooBig.map((f) => f.name).join(', ')} — exceeds the ${MAX_IMAGE_SIZE_MB}MB limit per image. Please compress and re-select.`
      );
    } else {
      setFileError('');
    }

    const validFiles = selected.filter((f) => f.size <= MAX_IMAGE_SIZE_BYTES);
    setFiles((prev) => [...prev, ...validFiles]);
  }

  function removeFile(index) {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setFormError('');
    setSuccess('');
    try {
      const dto = {
        ...form,
        categoryId: Number(form.categoryId),
        price: Number(form.price),
        stockQuantity: Number(form.stockQuantity),
        weightInGrams: form.weightInGrams ? Number(form.weightInGrams) : null
      };
      await adminApi.createProduct(dto, files);
      setSuccess(`"${form.name}" was added to the catalogue successfully.`);
      setForm({ name: '', shortDescription: '', description: '', categoryId: '', price: '', weightInGrams: '', purity: '', stockQuantity: '1', isActive: true, isFeatured: false });
      setFiles([]);
    } catch (err) {
      setFormError(extractErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="admin-card">
      <h2>Add New Product</h2>
      <p style={{ color: 'var(--color-ink-600)', marginTop: -10 }}>
        Photos are optional — you can add or edit them later too.
      </p>

      <form onSubmit={handleSubmit} className="admin-form">
        <div className="field">
          <label>Product Name</label>
          <input name="name" value={form.name} onChange={handleChange} required />
        </div>

        <div className="field">
          <label>Category</label>
          <select name="categoryId" value={form.categoryId} onChange={handleChange} required>
            <option value="">Select a category</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name} ({c.metalType})</option>
            ))}
          </select>
        </div>

        {/* NEW: Replaced inline grid with a CSS class */}
        <div className="admin-form-grid-3">
          <div className="field">
            <label>Price (₹)</label>
            <input type="number" step="0.01" name="price" value={form.price} onChange={handleChange} required />
          </div>
          <div className="field">
            <label>Weight (grams)</label>
            <input type="number" step="0.001" name="weightInGrams" value={form.weightInGrams} onChange={handleChange} />
          </div>
          <div className="field">
            <label>Stock Quantity</label>
            <input type="number" name="stockQuantity" value={form.stockQuantity} onChange={handleChange} required />
          </div>
        </div>

        <div className="field">
          <label>Purity (e.g. "22K Gold", "92.5 Sterling Silver", "Panchaloham")</label>
          <input name="purity" value={form.purity} onChange={handleChange} />
        </div>

        <div className="field">
          <label>Short Description (used for SEO + listing card)</label>
          <input name="shortDescription" value={form.shortDescription} onChange={handleChange} maxLength={500} />
        </div>

        <div className="field">
          <label>Full Description</label>
          <textarea name="description" rows={4} value={form.description} onChange={handleChange} />
        </div>

        {/* NEW: Replaced inline flex with a CSS class */}
        <div className="admin-form-checkboxes">
          <label className="checkbox-label">
            <input type="checkbox" name="isActive" checked={form.isActive} onChange={handleChange} />
            Visible on storefront
          </label>
          <label className="checkbox-label">
            <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleChange} />
            Feature on Home page
          </label>
        </div>

        <div className="field">
          <label>Product Photos (optional — JPG/PNG/WEBP, max {MAX_IMAGE_SIZE_MB}MB each)</label>
          <div className="image-drop-zone">
            <input type="file" accept="image/*" multiple onChange={handleFileSelect} />
            <p>Any photo size is accepted for selection — anything over {MAX_IMAGE_SIZE_MB}MB is flagged below instead of being silently uploaded.</p>
          </div>
          {fileError && <div className="upload-error">{fileError}</div>}

          {files.length > 0 && (
            <div className="image-preview-row">
              {files.map((file, i) => (
                <div key={i} className="image-preview-item">
                  <img src={URL.createObjectURL(file)} alt={file.name} />
                  <button type="button" onClick={() => removeFile(i)} aria-label="Remove image">×</button>
                </div>
              ))}
            </div>
          )}
        </div>

        <button className="btn btn-primary" type="submit" disabled={submitting} style={{ marginTop: '10px' }}>
          {submitting ? 'Saving…' : 'Save Product'}
        </button>

        {success && <div className="toast-success">{success}</div>}
        {formError && <div className="upload-error">{formError}</div>}
      </form>
    </div>
  );
}