function go(href) {
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <svg className="footer__brand-icon" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
            <line x1="12" y1="2" x2="12" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="12" y1="16" x2="12" y2="22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="2" y1="12" x2="8" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="16" y1="12" x2="22" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <div>
            <strong>Ritual Compass</strong>
            <span>An AI-Assisted Team Ritual Playbook by Yulin Li</span>
          </div>
        </div>

        <nav className="footer__nav">
          {[
            ['Home', '#home'],
            ['Design Critique', '#design-critique'],
            ['Retrospective', '#retrospective'],
            ['AI Coach', '#ai-coach'],
            ['Recommender', '#recommender'],
            ['Rationale', '#rationale'],
          ].map(([label, href]) => (
            <a key={href} href={href} className="footer__link" onClick={e => { e.preventDefault(); go(href); }}>
              {label}
            </a>
          ))}
        </nav>

        <p className="footer__tagline">
          "Design the meeting before the meeting designs the team."
        </p>

        <p className="footer__copy">
          Design Leadership Assignment · Graduate Course · Yulin Li · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
