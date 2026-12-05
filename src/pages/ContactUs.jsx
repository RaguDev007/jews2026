import { useEffect, useState } from 'react';
import { contactApi } from '../api/productApi';
import { extractErrorMessage } from '../api/axiosClient';

/**
 * PAGE — ContactUs
 * Public enquiry form -> POST /api/contact -> saved for the shop
 * owner to review (see ContactController on the backend).
 */
export default function ContactUs() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState(null); // null | 'sending' | 'success' | error string

  useEffect(() => {
    document.title = 'Contact Lalitha Jewelers';
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    try {
      await contactApi.submit(form);
      setStatus('success');
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      setStatus(extractErrorMessage(err));
    }
  }

  return (
    <section className="section container">
      <div className="split-page">
        <div>
          <p className="eyebrow">Get In Touch</p>
          <h1>Contact Us</h1>
          <p style={{ color: 'var(--color-ink-600)' }}>
            Have a question about a piece, a custom order, or today's rate?
            Reach out and the team at Lalitha Jewelers will get back to you.
          </p>
          <ul className="info-list">
            <li><strong>Shop:</strong> Lalitha Jewelers</li>
            <li><strong>Owner:</strong> Prabhas</li>
            <li><strong>Location:</strong> Telangana, India</li>
            <li><strong>Hours:</strong> Mon–Sat, 10:00 AM – 8:30 PM</li>
          </ul>
        </div>

        <form className="admin-card" onSubmit={handleSubmit}>
          <div className="field">
            <label>Full Name</label>
            <input name="name" value={form.name} onChange={handleChange} required />
          </div>
          <div className="field">
            <label>Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} required />
          </div>
          <div className="field">
            <label>Phone (optional)</label>
            <input name="phone" value={form.phone} onChange={handleChange} />
          </div>
          <div className="field">
            <label>Message</label>
            <textarea name="message" rows={5} value={form.message} onChange={handleChange} required />
          </div>

          <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send Message'}
          </button>

          {status === 'success' && <div className="toast-success">Thank you — we'll be in touch soon.</div>}
          {status && status !== 'sending' && status !== 'success' && <div className="upload-error">{status}</div>}
        </form>
      </div>
    </section>
  );
}
