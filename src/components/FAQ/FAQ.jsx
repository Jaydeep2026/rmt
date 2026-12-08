import { useState } from "react";
import faqData from "./faqData.js";
import "./FAQ.css";

// FAQPage JSON-LD, same data se
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section className="faq" id="faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="faq__inner">
        <div className="faq__heading">
          <h2 className="faq__title">
            Got <em>questions?</em>
          </h2>

          <h3 className="faq__subtitle">Frequently asked questions.</h3>
        </div>

        <div className="faq__list">
          {faqData.map((item, i) => {
            const isOpen = open === i;
            return (
              <div className={`faq__item ${isOpen ? "is-open" : ""}`} key={item.q}>
                <h4>
                  <button
                    type="button"
                    id={`faq-btn-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span className="faq__num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="faq__q">{item.q}</span>
                    <span className="faq__icon" aria-hidden="true" />
                  </button>
                </h4>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                  className="faq__panel"
                >
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}