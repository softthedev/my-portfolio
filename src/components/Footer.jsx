import { useEffect, useState } from 'react';
import { profile } from '../data/portfolio.js';
import { waLink } from './Nav.jsx';

function useLocalTime(timeZone) {
  const format = () =>
    new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone,
    }).format(new Date());

  const [time, setTime] = useState(format);

  useEffect(() => {
    const id = setInterval(() => setTime(format()), 30000);
    return () => clearInterval(id);
  }, [timeZone]);

  return time;
}

export default function Footer() {
  const time = useLocalTime(profile.timeZone);
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <p className="footer__big">
              Got a project <em>in mind?</em>
            </p>
            <p className="footer__sub">
              Tell me what you need. I will help you find a clear plan and the next step.
            </p>
          </div>
          <div className="footer__contact">
            <a href={`mailto:${profile.email}`} className="footer__link">
              {profile.email}
            </a>
            <a href={waLink()} target="_blank" rel="noreferrer" className="footer__link">
              WhatsApp me <span aria-hidden="true">&#8599;</span>
            </a>
            <p className="footer__time">
              It is <strong>{time}</strong> in {profile.location}
            </p>
          </div>
        </div>

        <div className="footer__cols">
          <div className="footer__brand">
            <span className="nav__mark">{profile.initials}</span>
            <p>
              {profile.role}. Built with React.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#pricing">Pricing</a>
          </div>
          <div>
            <h4>More</h4>
            <a href="#about">About</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
          </div>
          <div>
            <h4>Elsewhere</h4>
            {profile.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label} <span aria-hidden="true">&#8599;</span>
              </a>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            &copy; {year} {profile.name}. All rights reserved.
          </p>
          <a href="#top">Back to top <span aria-hidden="true">&#8593;</span></a>
        </div>
      </div>
    </footer>
  );
}
