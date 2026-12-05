import { useEffect, useState } from 'react';
import { metalRateApi } from '../api/productApi';

/**
 * PAGE — MetalRates ("Today's Rate")
 * Displays today's Telangana gold & silver rate neatly, as
 * requested. Admin keeps this current via the Admin Panel
 * (see AdminDashboard "Rates" tab).
 */
export default function MetalRates() {
  const [rates, setRates] = useState([]);

  useEffect(() => {
    document.title = "Today's Gold & Silver Rate — Telangana | Lalitha Jewelers";
    metalRateApi.getTodayRates().then((res) => setRates(res.data)).catch(() => {});
  }, []);

  const label = { GOLD_22K: '22K Gold', GOLD_24K: '24K Gold', SILVER: 'Silver' };

  return (
    <section className="section container" style={{ textAlign: 'center' }}>
      <p className="eyebrow">Live Market Update</p>
      <h1>Today's Gold & Silver Rate</h1>
      <p style={{ color: 'var(--color-ink-600)', maxWidth: 560, margin: '0 auto' }}>
        Rates reflect the Telangana / Hyderabad bullion market and are updated
        by Lalitha Jewelers. Prices shown are per gram, in Indian Rupees.
      </p>

      <div className="rate-page-grid">
        {rates.map((r) => (
          <div key={r.metalType} className="rate-card">
            <div className="metal-label">{label[r.metalType] || r.metalType}</div>
            <div className="metal-value">₹{Number(r.ratePerGram).toLocaleString('en-IN')}</div>
            <div className="metal-sub">per gram · {r.market}</div>
            {r.updatedAt && (
              <div className="metal-sub">Updated: {new Date(r.updatedAt).toLocaleString('en-IN')}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
