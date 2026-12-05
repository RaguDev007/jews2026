import { useEffect, useState } from 'react';
import { metalRateApi } from '../../api/productApi';
import { extractErrorMessage } from '../../api/axiosClient';

const METALS = [
  { key: 'GOLD_22K', label: '22K Gold' },
  { key: 'GOLD_24K', label: '24K Gold' },
  { key: 'SILVER', label: 'Silver' },
];

export default function AdminRates() {
  const [rates, setRates] = useState({});
  const [status, setStatus] = useState({});

  useEffect(() => {
    metalRateApi.getTodayRates().then((res) => {
      const map = {};
      res.data.forEach((r) => { map[r.metalType] = r; });
      setRates(map);
    });
  }, []);

  function handleChange(key, field, value) {
    setRates((prev) => ({ ...prev, [key]: { ...prev[key], [field]: value } }));
  }

  async function handleSave(key) {
    setStatus((s) => ({ ...s, [key]: 'saving' }));
    try {
      await metalRateApi.updateRate(key, {
        ratePerGram: Number(rates[key]?.ratePerGram || 0),
        market: rates[key]?.market || 'Telangana / Hyderabad Bullion Market',
      });
      setStatus((s) => ({ ...s, [key]: 'saved' }));
      // Clear status after 3 seconds
      setTimeout(() => setStatus((s) => ({ ...s, [key]: '' })), 3000);
    } catch (err) {
      setStatus((s) => ({ ...s, [key]: extractErrorMessage(err) }));
    }
  }

  return (
    <div className="admin-card">
      <h2>Update Today's Rate</h2>
      <p style={{ color: 'var(--color-ink-600)', marginTop: -10 }}>
        Rate per gram, in ₹ (Telangana market).
      </p>

      <div className="rate-form-container">
        {METALS.map(({ key, label }) => (
          <div key={key} className="rate-form-row">

            {/* Metal Label (Now acts as a header on mobile) */}
            <div className="rate-metal-label">
              <strong>{label}</strong>
            </div>

            <div className="field" style={{ marginBottom: 0 }}>
              <label>Rate / gram (₹)</label>
              <input
                type="number" step="0.01"
                value={rates[key]?.ratePerGram || ''}
                onChange={(e) => handleChange(key, 'ratePerGram', e.target.value)}
              />
            </div>

            <div className="field" style={{ marginBottom: 0 }}>
              <label>Market Label</label>
              <input
                value={rates[key]?.market || ''}
                onChange={(e) => handleChange(key, 'market', e.target.value)}
                placeholder="Telangana / Hyderabad Bullion Market"
              />
            </div>

            <div className="rate-form-action">
              <button
                className={`btn ${status[key] === 'saved' ? 'btn-primary' : 'btn-gold'} btn-icon`}
                onClick={() => handleSave(key)}
                disabled={status[key] === 'saving'}
                aria-label="Save rate"
              >
                {status[key] === 'saving' ? (
                  /* Spinner Icon */
                  <svg className="spinner" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="2" x2="12" y2="6"></line>
                    <line x1="12" y1="18" x2="12" y2="22"></line>
                    <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
                    <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
                    <line x1="2" y1="12" x2="6" y2="12"></line>
                    <line x1="18" y1="12" x2="22" y2="12"></line>
                    <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
                    <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
                  </svg>
                ) : status[key] === 'saved' ? (
                  /* Checkmark Icon */
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                ) : (
                  /* Save Disk Icon */
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                    <polyline points="17 21 17 13 7 13 7 21"></polyline>
                    <polyline points="7 3 7 8 15 8"></polyline>
                  </svg>
                )}

                <span className="btn-text">
                  {status[key] === 'saving' ? 'Saving…' : status[key] === 'saved' ? 'Saved' : 'Update'}
                </span>
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}