import { FAQS } from '../lib/faq';

export default function FAQ() {
  return (
    <section className="section" id="faq" aria-labelledby="faq-heading">
      <div className="container-narrow">
        <div className="section-header text-center">
          <span className="section-tag">Questions</span>
          <h2 id="faq-heading">Frequently Asked Questions</h2>
        </div>
        <div className="faq-list">
          {FAQS.map((f) => (
            <details className="faq-item" key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
