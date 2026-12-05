import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { metalRateApi } from '../api/productApi';

/**
 * COMPONENT — MetalRateTicker
 * Thin strip (used on the Home page) showing today's rates at a
 * glance, linking through to the full "Today's Rate" page.
 */
export default function MetalRateTicker() {
  const [rates, setRates] = useState([]);

  useEffect(() => {
    metalRateApi.getTodayRates().then((res) => setRates(res.data)).catch(() => {});
  }, []);

  if (rates.length === 0) return null;

  const label = { GOLD_22K: '22K Gold', GOLD_24K: '24K Gold', SILVER: 'Silver' };

  return (
    <div className="rate-ticker">
      <div className="rate-ticker-inner">
        {rates.map((r) => (
          <span key={r.metalType}>
            {label[r.metalType]}: <b>₹{Number(r.ratePerGram).toLocaleString('en-IN')}/g</b>
          </span>
        ))}
        <Link to="/rates" style={{ color: 'var(--color-gold-300)', textDecoration: 'underline' }}>
          View full rates →
        </Link>
      </div>
    </div>
  );
}
