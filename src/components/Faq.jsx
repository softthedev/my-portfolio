import { useState } from 'react';
import { faqs } from '../data/portfolio.js';
import { Reveal } from '../hooks/useReveal.jsx';

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section" id="faq">
      <div className="container faq">
        <Reveal className="faq__intro">
          <p className="eyebrow">QUESTIONS &amp; ANSWERS</p>
          <h2 className="section__title">
            Still have questions? <em>Let&rsquo;s make it clear.</em>
          </h2>
          <p className="section__lead">
            Straight answers on cost, timeline, ownership and support. If your question is not here, send
            me a message.
          </p>
          <a href="#contact" className="btn btn--ghost">
            Ask me a question
          </a>
        </Reveal>

        <div className="faq__list">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} className={`faq__item ${isOpen ? 'is-open' : ''}`} style={{ transitionDelay: `${i * 40}ms` }}>
                <button
                  type="button"
                  className="faq__q"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span className="faq__no">{String(i + 1).padStart(2, '0')}</span>
                  <span className="faq__text">{item.q}</span>
                  <span className="faq__icon" aria-hidden="true" />
                </button>
                <div className="faq__a" id={`faq-panel-${i}`} hidden={!isOpen}>
                  <p>{item.a}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
