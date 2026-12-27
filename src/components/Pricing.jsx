import { packages } from '../data/portfolio.js';
import { Reveal } from '../hooks/useReveal.jsx';
import { waLink } from './Nav.jsx';

export default function Pricing() {
  return (
    <section className="section" id="pricing">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">PRICING</p>
          <h2 className="section__title">
            A clear starting point. <em>A plan for your project.</em>
          </h2>
          <p className="section__lead">
            Pick a package below, or ask for a custom quote if your project needs something different.
          </p>
        </Reveal>

        <div className="pricing">
          {packages.map((p, i) => (
            <Reveal
              as="article"
              className={`plan ${p.dark ? 'plan--dark' : ''} ${p.featured ? 'plan--featured' : ''}`}
              key={p.title}
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <p className="plan__label">{p.label}</p>
              <h3 className="plan__title">{p.title}</h3>
              <p className="plan__desc">{p.desc}</p>

              <div className="plan__price">
                <strong>{p.price}</strong>
                <span>{p.priceNote}</span>
              </div>

              <ul className="plan__features">
                {p.features.map((f) => (
                  <li key={f}>
                    <span aria-hidden="true">&#10003;</span> {f}
                  </li>
                ))}
              </ul>

              <a
                href={waLink()}
                target="_blank"
                rel="noreferrer"
                className={`btn ${p.dark ? 'btn--light' : 'btn--dark'} ${p.featured ? 'btn--blue' : ''}`}
              >
                {p.cta} <span aria-hidden="true">&#8599;</span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal as="p" className="pricing__note">
          Prices are a starting point and include a written quote before work begins. Hosting, domain names
          and third-party tools are billed separately at their actual cost.
        </Reveal>
      </div>
    </section>
  );
}
