import { services } from '../data/portfolio.js';
import { Reveal } from '../hooks/useReveal.jsx';

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <Reveal className="section__head section__head--split">
          <div>
            <p className="eyebrow">WHAT I DO</p>
            <h2 className="section__title">
              Everything starts with <em>what you need.</em>
            </h2>
          </div>
          <p className="section__lead">
            Choose the service that fits your next step. We agree the scope, features and cost together
            before any work begins.
          </p>
        </Reveal>

        <div className="services">
          {services.map((s, i) => (
            <Reveal as="article" className="service" key={s.no} style={{ transitionDelay: `${i * 50}ms` }}>
              <div className="service__top">
                <span className="service__no">{s.no}</span>
                <span className="service__arrow" aria-hidden="true">
                  &#8599;
                </span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <ul>
                {s.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
