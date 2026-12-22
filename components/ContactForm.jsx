'use client';

import { useState, useRef } from 'react';
import { COMPANY } from '../lib/company';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    category: '',
    message: '',
  });

  const [status, setStatus] = useState({
    loading: false,
    success: false,
    needsActivation: false,
    error: '',
    message: '',
  });

  const alertRef = useRef(null);

  const handleChange = (e) => {
    const key = e.target.name || e.target.id.replace('contact-', '').replace('project-', '');
    const value = e.target.value;
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const validateForm = () => {
    if (!formData.name || !formData.name.trim()) return { field: 'name', message: 'Please enter your Full Name.' };
    if (!formData.email || !formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) return { field: 'email', message: 'Please enter a valid Work Email Address.' };
    if (!formData.phone || !formData.phone.trim()) return { field: 'phone', message: 'Please enter your Phone Number.' };
    if (!formData.category || !formData.category.trim()) return { field: 'category', message: 'Please select a Project Requirement category.' };
    return null;
  };

  const handleSubmit = async (e) => {
    if (e && typeof e.preventDefault === 'function') {
      e.preventDefault();
      e.stopPropagation();
    }

    const validation = validateForm();
    if (validation) {
      setStatus({
        loading: false,
        success: false,
        needsActivation: false,
        error: validation.message,
        message: '',
      });
      return;
    }

    setStatus({
      loading: true,
      success: false,
      needsActivation: false,
      error: '',
      message: '',
    });

    const payload = {
      ...formData,
      message: formData.message && formData.message.trim() ? formData.message.trim() : 'General Project & Procurement Inquiry via Website',
    };

    const startTime = Date.now();

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      // Ensure loading state is visible for at least 800ms
      const elapsed = Date.now() - startTime;
      if (elapsed < 800) {
        await new Promise((resolve) => setTimeout(resolve, 800 - elapsed));
      }

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to submit inquiry.');
      }

      setStatus({
        loading: false,
        success: true,
        needsActivation: false,
        error: '',
        message: data.message || `Thank you! Your inquiry has been sent to ${COMPANY.email}.`,
      });

      // Clear inputs upon success
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        category: '',
        message: '',
      });

      // Scroll message into view
      setTimeout(() => {
        alertRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 100);
    } catch (err) {
      const elapsed = Date.now() - startTime;
      if (elapsed < 600) {
        await new Promise((resolve) => setTimeout(resolve, 600 - elapsed));
      }

      setStatus({
        loading: false,
        success: false,
        needsActivation: false,
        error: err.message || 'An error occurred while submitting. Please try again.',
        message: '',
      });
    }
  };

  const handleWhatsAppEnquiry = () => {
    const lines = ['Hello Navyug Infragen, I have a project enquiry:'];
    if (formData.name.trim()) lines.push(`Name: ${formData.name.trim()}`);
    if (formData.company.trim()) lines.push(`Company: ${formData.company.trim()}`);
    if (formData.email.trim()) lines.push(`Email: ${formData.email.trim()}`);
    if (formData.phone.trim()) lines.push(`Phone: ${formData.phone.trim()}`);
    if (formData.category.trim()) lines.push(`Requirement: ${formData.category.trim()}`);
    if (formData.message.trim()) lines.push(`Details: ${formData.message.trim()}`);

    const url = `https://wa.me/${COMPANY.whatsapp.number}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="contact-form-wrap">
      <h3 style={{ marginBottom: '0.5rem' }}>Corporate Project Inquiry &amp; Tender RFQ</h3>
      <p className="text-sm" style={{ marginBottom: '2rem' }}>
        Inquiries are delivered directly to{' '}
        <a href={`mailto:${COMPANY.email}`} className="contact-form-email">{COMPANY.email}</a>.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          handleSubmit(e);
        }}
        id="inquiry-form"
        noValidate
      >
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="contact-name" className="form-label">Full Name *</label>
            <input
              type="text"
              id="contact-name"
              name="name"
              className="form-control"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              disabled={status.loading}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="contact-company" className="form-label">Company / EPC Firm</label>
            <input
              type="text"
              id="contact-company"
              name="company"
              className="form-control"
              placeholder="Company or EPC contractor"
              value={formData.company}
              onChange={handleChange}
              disabled={status.loading}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="contact-email" className="form-label">Work Email Address *</label>
            <input
              type="email"
              id="contact-email"
              name="email"
              className="form-control"
              placeholder="name@company.com"
              value={formData.email}
              onChange={handleChange}
              disabled={status.loading}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="contact-phone" className="form-label">Phone Number *</label>
            <input
              type="tel"
              id="contact-phone"
              name="phone"
              className="form-control"
              placeholder="+91 XXXXX XXXXX"
              value={formData.phone}
              onChange={handleChange}
              disabled={status.loading}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="project-category" className="form-label">Project Requirement *</label>
          <select
            id="project-category"
            name="category"
            className="form-control"
            value={formData.category}
            onChange={handleChange}
            disabled={status.loading}
            required
          >
            <option value="" disabled>Select Requirement Category</option>
            <option value="Paver Blocks">Paver Blocks</option>
            <option value="Kerb Stones">Kerb Stones</option>
            <option value="Cement / Terrazzo / Mosaic Tiles">Cement / Terrazzo / Mosaic Tiles</option>
            <option value="Uncarbon Pavers">Uncarbon Pavers</option>
            <option value="RE Walls">RE Walls</option>
            <option value="Fuel Station Construction">Fuel Station Construction</option>
            <option value="Highway & Infrastructure Projects">Highway &amp; Infrastructure Projects</option>
            <option value="Other Enquiries">Other Enquiries</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="contact-message" className="form-label">Message / Quantity &amp; Location Details *</label>
          <textarea
            id="contact-message"
            name="message"
            className="form-control"
            placeholder="Provide estimated square feet/meters, delivery site location, and project schedule..."
            value={formData.message}
            onChange={handleChange}
            disabled={status.loading}
            required
          />
        </div>

        {status.error && (
          <div
            style={{
              display: 'block',
              marginBottom: '1rem',
              padding: '0.85rem 1rem',
              backgroundColor: '#FEF2F2',
              border: '1.5px solid #EF4444',
              color: '#991B1B',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.9rem',
              lineHeight: 1.4,
              animation: 'fadeIn 0.3s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '1rem', color: '#DC2626', fontWeight: 'bold' }}>&#9888;</span>
              <strong>{status.error}</strong>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={handleSubmit}
          className="btn btn-primary"
          style={{ width: '100%' }}
          disabled={status.loading}
        >
          {status.loading ? (
            <>
              <span className="btn-spinner" aria-hidden="true"></span>
              Submitting Inquiry...
            </>
          ) : (
            <>
              LET'S BUILD SOMETHING LASTING
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleWhatsAppEnquiry}
          className="btn-whatsapp"
          disabled={status.loading}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.95L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.06 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.75.98 1-3.66-.23-.37a9.86 9.86 0 0 1-1.51-5.26C2.17 6.45 6.61 2 12.06 2c2.64 0 5.12 1.03 6.98 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.45-4.44 9.9-9.88 9.9Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
          </svg>
          Send Enquiry via WhatsApp
        </button>

        <div ref={alertRef}>
          {status.success && !status.needsActivation && (
            <div
              id="form-success-msg"
              style={{
                display: 'block',
                marginTop: '1.5rem',
                padding: '1.25rem 1.5rem',
                backgroundColor: '#ECFDF5',
                border: '1.5px solid #10B981',
                color: '#065F46',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.95rem',
                lineHeight: 1.6,
                boxShadow: '0 4px 14px rgba(16, 185, 129, 0.15)',
                animation: 'fadeIn 0.4s ease-in-out',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '28px',
                    height: '28px',
                    backgroundColor: '#10B981',
                    color: '#FFFFFF',
                    borderRadius: '50%',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    flexShrink: 0,
                    marginTop: '2px',
                  }}
                >
                  ✓
                </span>
                <div>
                  <h4 style={{ margin: '0 0 0.25rem 0', color: '#065F46', fontSize: '1.1rem', fontWeight: 700 }}>
                    Thank You! Your inquiry has been received.
                  </h4>
                  <p style={{ margin: 0, color: '#047857' }}>
                    {status.message}
                  </p>
                </div>
              </div>
            </div>
          )}

          {status.success && status.needsActivation && (
            <div
              style={{
                display: 'block',
                marginTop: '1.25rem',
                padding: '1.15rem 1.25rem',
                backgroundColor: '#EFF6FF',
                border: '1px solid #3B82F6',
                color: '#1E40AF',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.92rem',
                lineHeight: 1.6,
                boxShadow: '0 2px 8px rgba(59, 130, 246, 0.15)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.2rem', color: '#2563EB' }}>✉</span>
                <div>
                  <strong>First-Time Inbox Verification Required:</strong>
                  <p style={{ margin: '0.35rem 0 0 0', color: '#1E3A8A' }}>
                    FormSubmit has sent a 1-click verification email to <a href={`mailto:${COMPANY.email}`} className="contact-form-email">{COMPANY.email}</a> with the subject <em>&ldquo;FormSubmit: Please activate your form&rdquo;</em>.
                  </p>
                  <p style={{ margin: '0.35rem 0 0 0', fontSize: '0.86rem', color: '#3B82F6' }}>
                    Please open your email (check Spam / Updates if not in Primary inbox) and click <strong>&ldquo;Activate Form&rdquo;</strong> once. Subsequent submissions will arrive directly in your inbox with no action required!
                  </p>
                </div>
              </div>
            </div>
          )}

          {status.error && (
            <div
              style={{
                display: 'block',
                marginTop: '1.25rem',
                padding: '1.15rem 1.25rem',
                backgroundColor: '#FEF2F2',
                border: '1px solid #EF4444',
                color: '#991B1B',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.92rem',
                lineHeight: 1.5,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.1rem', color: '#DC2626' }}>&#9888;</span>
                <div>
                  <strong>Submission Error:</strong>
                  <p style={{ margin: '0.25rem 0 0 0' }}>{status.error}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
