import { profile } from '../data/portfolio.js';
import { Reveal } from '../hooks/useReveal.jsx';
import { waLink } from './Nav.jsx';

export default function Cta() {
  return (
    <section className="cta" id="contact">
      <div className="container cta__inner">
        <Reveal>
          <p className="eyebrow eyebrow--light">LET&rsquo;S BUILD IT</p>
          <h2 className="cta__title">
            A website that works for <em>your business.</em>
          </h2>
          <p className="cta__lead">
            Tell me your goals. I will help you agree a clear scope and the next step, with no pressure.
          </p>
          <div className="cta__actions">
            <a href={waLink()} target="_blank" rel="noreferrer" className="btn btn--light">
              Start a conversation <span aria-hidden="true">&#8599;</span>
            </a>
            <a href={`mailto:${profile.email}`} className="btn btn--outline-light">
              Send me an email
            </a>
          </div>
          <ul className="cta__points">
            <li>Clear scope</li>
            <li>Responsive design</li>
            <li>Support after launch</li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
