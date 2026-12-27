import { profile, skills } from '../data/portfolio.js';
import { Reveal } from '../hooks/useReveal.jsx';
import { waLink } from './Nav.jsx';

export default function About() {
  return (
    <section className="section section--tint" id="about">
      <div className="container about">
        <Reveal className="about__visual">
          <div className="about__portrait">
            <span className="about__initials">{profile.initials}</span>
            <span className="about__badge">
              <strong>Open</strong> for projects
            </span>
          </div>
          <div className="about__card">
            <span className="script">Nice to meet you!</span>
            <p>Based in {profile.location}, working with clients everywhere.</p>
          </div>
        </Reveal>

        <Reveal className="about__copy">
          <p className="eyebrow">ABOUT ME</p>
          <h2 className="section__title">
            A developer who cares about <em>the details.</em>
          </h2>
          <p className="section__lead">
            Hi, I&rsquo;m {profile.name}. I help businesses and creators turn their ideas into websites
            that look good, load fast and do a real job.
          </p>
          <p>
            I work closely with every client, from the first conversation to launch day and beyond. No
            confusing jargon, no hidden costs and no disappearing after the site goes live. You get a
            partner who answers your messages and explains each step in plain words.
          </p>

          <ul className="chips" aria-label="Skills">
            {skills.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>

          <div className="about__actions">
            <a href={waLink()} target="_blank" rel="noreferrer" className="btn btn--dark">
              Let&rsquo;s work together <span aria-hidden="true">&#8599;</span>
            </a>
            <div className="about__socials">
              {profile.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
