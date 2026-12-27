import { useState } from 'react';
import { projects } from '../data/portfolio.js';
import { Reveal } from '../hooks/useReveal.jsx';

export default function Work() {
  const tags = ['All', ...new Set(projects.map((p) => p.tag))];
  const [active, setActive] = useState('All');
  const shown = active === 'All' ? projects : projects.filter((p) => p.tag === active);

  return (
    <section className="section section--dark work" id="work">
      <div className="container">
        <Reveal className="section__head section__head--split">
          <div>
            <p className="eyebrow eyebrow--light">SELECTED WORK</p>
            <h2 className="section__title">
              Real websites. <em>Real projects.</em>
            </h2>
          </div>
          <p className="section__lead section__lead--light">
            A few examples of the work I have done for businesses, brands and teams. Each one is built
            around a clear goal: help visitors understand, trust and take the next step.
          </p>
        </Reveal>

        <Reveal className="work__filters" role="tablist" aria-label="Filter projects">
          {tags.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={active === t}
              className={`filter ${active === t ? 'is-active' : ''}`}
              onClick={() => setActive(t)}
            >
              {t}
            </button>
          ))}
        </Reveal>

        <div className="work__grid">
          {shown.map((p, i) => (
            <Reveal as="article" className="project" key={p.title} style={{ transitionDelay: `${i * 60}ms` }}>
              <div
                className="project__preview"
                style={{
                  '--h': p.hue,
                }}
              >
                <div className="project__browser">
                  <div className="project__bar">
                    <span />
                    <span />
                    <span />
                    <em>{p.domain}</em>
                  </div>
                  <div className="project__screen">
                    <span className="project__mark">{p.title.slice(0, 1)}</span>
                    <strong>{p.title}</strong>
                    <small>{p.kicker.split('·').pop()}</small>
                  </div>
                </div>
                <span className="project__no">{p.no}</span>
              </div>

              <div className="project__meta">
                <p className="project__kicker">{p.kicker}</p>
                <h3 className="project__title">{p.title}</h3>
                <p className="project__desc">{p.desc}</p>
                <div className="project__foot">
                  <span className="tag-chip tag-chip--dark">{p.tag}</span>
                  <a href={p.url} target="_blank" rel="noreferrer" className="project__link">
                    Visit live site <span aria-hidden="true">&#8599;</span>
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="work__note">
          <p>
            <span className="script script--light">Your project</span> could be next on this list.
          </p>
          <a href="#contact" className="btn btn--light">
            Start a conversation <span aria-hidden="true">&#8600;</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
