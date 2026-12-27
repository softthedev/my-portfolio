import { useEffect, useState } from 'react';
import { profile } from '../data/portfolio.js';

const links = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
];

export function waLink() {
  return `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(profile.whatsappText)}`;
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <a href="#top" className="nav__brand" onClick={close} aria-label={`${profile.name} home`}>
          <span className="nav__mark">{profile.initials}</span>
          <span className="nav__name">{profile.name}</span>
        </a>

        <nav className="nav__links" aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a href={waLink()} target="_blank" rel="noreferrer" className="btn btn--dark btn--sm">
            Let&rsquo;s talk <span aria-hidden="true">&#8599;</span>
          </a>
          <button
            type="button"
            className={`nav__toggle ${open ? 'is-open' : ''}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {open && (
        <div className="nav__panel" role="dialog" aria-label="Menu">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={close}>
              {l.label} <span aria-hidden="true">&#8599;</span>
            </a>
          ))}
          <a href={waLink()} target="_blank" rel="noreferrer" className="btn btn--dark" onClick={close}>
            Start a conversation
          </a>
        </div>
      )}
    </header>
  );
}
