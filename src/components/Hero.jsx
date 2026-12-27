import { profile, stats, marqueeItems } from '../data/portfolio.js';
import { waLink } from './Nav.jsx';

export function Marquee({ items, dark = false, reverse = false }) {
  const row = [...items, ...items];
  return (
    <div className={`marquee ${dark ? 'marquee--dark' : ''}`} aria-hidden="true">
      <div className={`marquee__track ${reverse ? 'marquee__track--reverse' : ''}`}>
        {row.map((item, i) => (
          <span className="marquee__item" key={i}>
            {item}
            <span className="marquee__star">&#10035;</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="pill">
            <span className="pill__dot" />
            {profile.availability} &middot; {profile.role}
          </p>

          <h1 className="hero__title">
            I build websites that turn interest into <em>real results.</em>
          </h1>

          <p className="hero__lead">{profile.intro}</p>

          <div className="hero__ctas">
            <a href={waLink()} target="_blank" rel="noreferrer" className="btn btn--dark">
              Start a conversation <span aria-hidden="true">&#8599;</span>
            </a>
            <a href="#work" className="btn btn--ghost">
              Explore my work
            </a>
          </div>

          <dl className="hero__stats">
            {stats.map((s) => (
              <div key={s.label}>
                <dt>{s.value}</dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero__stage" aria-hidden="true">
          <div className="hero__card hero__card--back">
            <span className="tag-chip">MOBILE-FIRST DESIGN</span>
            <p>Every screen. Built for your visitors.</p>
          </div>

          <div className="hero__browser">
            <div className="browser__bar">
              <span />
              <span />
              <span />
              <div className="browser__url">yourbusiness.com</div>
            </div>
            <div className="browser__body">
              <div className="browser__site">
                <div className="browser__nav">
                  <strong>your business</strong>
                  <span>Home &middot; About &middot; Contact</span>
                </div>
                <div className="browser__hero">
                  <h3>
                    Good things <em>start here.</em>
                  </h3>
                  <p>One page. One clear purpose.</p>
                  <span className="browser__btn">Get in touch</span>
                </div>
              </div>
            </div>
          </div>

          <div className="hero__card hero__card--front">
            <span className="script">Let&rsquo;s talk</span>
            <span className="hero__arrow">&#8600;</span>
          </div>

          <div className="hero__badge">
            <span>SEARCH FOUNDATIONS</span>
            <strong>Ready to be found</strong>
          </div>
        </div>
      </div>

      <Marquee items={marqueeItems} />
    </section>
  );
}
