import { useState, useEffect } from 'react';

const LINKS = [
  { label: 'Home',           href: '#home' },
  { label: 'Rituals',        href: '#rituals' },
  { label: 'Design Critique',href: '#design-critique' },
  { label: 'Retrospective',  href: '#retrospective' },
  { label: 'AI Coach',       href: '#ai-coach' },
  { label: 'Recommender',    href: '#recommender' },
  { label: 'Rationale',      href: '#rationale' },
];
const SECTION_IDS = LINKS.map(l => l.href.slice(1));

export default function Nav() {
  const [scrolled, setScrolled]   = useState(false);
  const [open, setOpen]           = useState(false);
  const [progress, setProgress]   = useState(0);
  const [active, setActive]       = useState('home');

  useEffect(() => {
    const onScroll = () => {
      const y    = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;

      setScrolled(y > 48);
      setProgress(docH > 0 ? (y / docH) * 100 : 0);

      const mid = y + window.innerHeight * 0.38;
      let cur = SECTION_IDS[0];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= mid) cur = id;
      }
      setActive(cur);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <>
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${progress / 100})` }}
        aria-hidden="true"
      />

      <nav className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
        <div className="nav__inner">
          <a href="#home" className="nav__brand" onClick={e => go(e, '#home')}>
            <svg className="nav__brand-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
              <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.5"/>
              <line x1="12" y1="2"  x2="12" y2="8.5"  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="12" y1="15.5" x2="12" y2="22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="2"  y1="12" x2="8.5"  y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="15.5" y1="12" x2="22" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span className="nav__brand-name">Ritual Compass</span>
          </a>

          <button
            className={`nav__toggle${open ? ' is-open' : ''}`}
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            <span /><span /><span />
          </button>

          <ul className={`nav__links${open ? ' is-open' : ''}`}>
            {LINKS.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`nav__link${active === link.href.slice(1) ? ' nav__link--active' : ''}`}
                  onClick={e => go(e, link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
