'use client';

import { useEffect, useRef, useState } from 'react';

export const OPEN_SAMPLE_REQUEST_EVENT = 'navyug:open-sample-request';

const PROJECT_TYPES = [
  'Highway / Road Project',
  'Serviceway & Footpath',
  'RE / RFC Retaining Wall',
  'Fuel Station',
  'Residential / Commercial Complex',
  'Industrial / Port / Warehouse',
  'Railway / Smart City',
  'Other',
];

const GRADES = ['M-30', 'M-40', 'M-50'];

const EMPTY = {
  name: '',
  company: '',
  phone: '',
  email: '',
  projectType: '',
  location: '',
  quantity: '',
  requiredBy: '',
  grade: '',
  notes: '',
};

const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

function validate(f) {
  if (!f.name.trim()) return 'Please enter your name.';
  if (!f.phone.trim()) return 'Please enter your phone number.';
  if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) return 'Please enter a valid email address.';
  if (!f.projectType) return 'Please select the type of project.';
  if (!f.location.trim()) return 'Please enter the project location.';
  if (!(Number(f.quantity) > 0)) return 'Please enter the quantity in sq ft.';
  if (!f.requiredBy) return 'Please select when the material is required.';
  if (!f.grade) return 'Please choose a grade of concrete.';
  return null;
}

export default function SampleRequestModal() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState({ loading: false, success: '', error: '' });

  const firstFieldRef = useRef(null);
  const returnFocusRef = useRef(null);

  // Open via a window event so any button (even inside server components) can trigger it.
  useEffect(() => {
    const onOpen = () => {
      returnFocusRef.current = document.activeElement;
      setStatus({ loading: false, success: '', error: '' });
      setOpen(true);
    };
    window.addEventListener(OPEN_SAMPLE_REQUEST_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_SAMPLE_REQUEST_EVENT, onOpen);
  }, []);

  // Scroll lock, Escape to close, focus management.
  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => firstFieldRef.current?.focus(), 50);
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
      returnFocusRef.current?.focus?.();
    };
  }, [open]);

  const close = () => setOpen(false);

  const update = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status.error) setStatus((s) => ({ ...s, error: '' }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const error = validate(form);
    if (error) {
      setStatus({ loading: false, success: '', error });
      return;
    }

    setStatus({ loading: true, success: '', error: '' });

    const qty = Number(form.quantity).toLocaleString('en-IN');
    const message = [
      'SAMPLE REQUEST',
      `Type of Project: ${form.projectType}`,
      `Project Location: ${form.location.trim()}`,
      `Quantity: ${qty} sq ft`,
      `Required By: ${formatDate(form.requiredBy)}`,
      `Grade of Concrete: ${form.grade}`,
      form.notes.trim() ? `Notes: ${form.notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          company: form.company.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          category: `Sample Request (${form.grade}) - ${form.projectType}`,
          message,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.error || 'Could not send your request. Please try again.');

      setForm(EMPTY);
      setStatus({
        loading: false,
        success: `Thank you, ${form.name.trim()}! Our team will contact you shortly to arrange your ${form.grade} sample.`,
        error: '',
      });
    } catch (err) {
      setStatus({ loading: false, success: '', error: err.message });
    }
  };

  if (!open) return null;

  return (
    <div className="sample-modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div className="sample-modal" role="dialog" aria-modal="true" aria-labelledby="sample-modal-title">
        <div className="sample-modal-head">
          <div>
            <span className="section-tag">SAMPLE REQUEST</span>
            <h3 id="sample-modal-title">Request a Product Sample</h3>
            <p>Tell us about your project and we&apos;ll send a sample in the grade you need.</p>
          </div>
          <button type="button" className="sample-modal-close" onClick={close} aria-label="Close sample request form">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {status.success ? (
          <div className="sample-modal-success">
            <span className="sample-success-icon" aria-hidden="true">✓</span>
            <h4>Sample request received</h4>
            <p>{status.success}</p>
            <button type="button" className="btn btn-primary" onClick={close}>Done</button>
          </div>
        ) : (
          <form className="sample-modal-body" onSubmit={submit} noValidate>
            <div className="sample-form-section">Project Details</div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="sr-projectType" className="form-label">Type of Project *</label>
                <select
                  id="sr-projectType"
                  name="projectType"
                  className="form-control"
                  value={form.projectType}
                  onChange={update}
                  ref={firstFieldRef}
                  disabled={status.loading}
                >
                  <option value="" disabled>Select project type</option>
                  {PROJECT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="sr-location" className="form-label">Project Location *</label>
                <input
                  id="sr-location"
                  name="location"
                  type="text"
                  className="form-control"
                  placeholder="City / site, State"
                  value={form.location}
                  onChange={update}
                  disabled={status.loading}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="sr-quantity" className="form-label">Quantity (sq ft) *</label>
                <div className="sample-input-suffix">
                  <input
                    id="sr-quantity"
                    name="quantity"
                    type="number"
                    min="1"
                    inputMode="numeric"
                    className="form-control"
                    placeholder="e.g. 25000"
                    value={form.quantity}
                    onChange={update}
                    disabled={status.loading}
                  />
                  <span>sq ft</span>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="sr-requiredBy" className="form-label">When Required *</label>
                <input
                  id="sr-requiredBy"
                  name="requiredBy"
                  type="date"
                  min={todayISO()}
                  className="form-control"
                  value={form.requiredBy}
                  onChange={update}
                  disabled={status.loading}
                />
              </div>
            </div>

            <fieldset className="form-group sample-grade-group" disabled={status.loading}>
              <legend className="form-label">Grade of Concrete *</legend>
              <div className="sample-grade-options">
                {GRADES.map((g) => (
                  <label key={g} className={`sample-grade-option ${form.grade === g ? 'selected' : ''}`}>
                    <input type="radio" name="grade" value={g} checked={form.grade === g} onChange={update} />
                    <span>{g}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="sample-form-section">Your Contact Details</div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="sr-name" className="form-label">Full Name *</label>
                <input id="sr-name" name="name" type="text" className="form-control" placeholder="Your name" value={form.name} onChange={update} disabled={status.loading} />
              </div>
              <div className="form-group">
                <label htmlFor="sr-company" className="form-label">Company</label>
                <input id="sr-company" name="company" type="text" className="form-control" placeholder="Company / EPC firm" value={form.company} onChange={update} disabled={status.loading} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="sr-phone" className="form-label">Phone *</label>
                <input id="sr-phone" name="phone" type="tel" className="form-control" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={update} disabled={status.loading} />
              </div>
              <div className="form-group">
                <label htmlFor="sr-email" className="form-label">Email *</label>
                <input id="sr-email" name="email" type="email" className="form-control" placeholder="name@company.com" value={form.email} onChange={update} disabled={status.loading} />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="sr-notes" className="form-label">Additional Notes</label>
              <textarea id="sr-notes" name="notes" className="form-control sample-notes" placeholder="Product, colour, pattern or delivery details (optional)" value={form.notes} onChange={update} disabled={status.loading} />
            </div>

            {status.error && <div className="sample-modal-error" role="alert">{status.error}</div>}

            <div className="sample-modal-actions">
              <button type="button" className="btn btn-secondary" onClick={close} disabled={status.loading}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={status.loading}>
                {status.loading ? (<><span className="btn-spinner" aria-hidden="true"></span>Sending...</>) : 'Submit Request'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
