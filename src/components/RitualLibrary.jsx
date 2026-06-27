function go(href) {
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
}

const rituals = [
  {
    id:     'design-critique',
    num:    '01',
    tag:    'Work-Focused',
    title:  'Design Critique',
    desc:   'A structured feedback ritual for helping design work move forward without turning critique into personal judgment or scattered opinions.',
    meta: [
      { label: 'Best for',      value: 'Design teams, product squads' },
      { label: 'Time needed',   value: '45 minutes' },
      { label: 'Group size',    value: '3–8 people' },
      { label: 'Energy level',  value: 'Focused, deliberate' },
      { label: 'Main outcome',  value: 'Clearer direction + next steps' },
    ],
    accent: 'sage',
    href:   '#design-critique',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="4" y="6" width="24" height="18" rx="3" stroke="currentColor" strokeWidth="1.5"/>
        <line x1="9" y1="12" x2="23" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="9" y1="16" x2="19" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="9" y1="20" x2="16" y2="20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="26" cy="26" r="5" fill="currentColor" opacity="0.12" stroke="currentColor" strokeWidth="1.5"/>
        <line x1="24" y1="26" x2="28" y2="26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="26" y1="24" x2="26" y2="28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id:     'retrospective',
    num:    '02',
    tag:    'Team-Focused',
    title:  'Retrospective',
    desc:   'A reflective team ritual for learning from recent work, surfacing tensions, and turning experience into better team agreements.',
    meta: [
      { label: 'Best for',     value: 'Full project teams' },
      { label: 'Time needed',  value: '60 minutes' },
      { label: 'Group size',   value: '3–12 people' },
      { label: 'Energy level', value: 'Reflective, open' },
      { label: 'Main outcome', value: 'Shared learning + action items' },
    ],
    accent: 'blue',
    href:   '#retrospective',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M16 9v7l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 5l-3-3M24 5l3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export default function RitualLibrary() {
  return (
    <section id="rituals" className="section section--library">
      <div className="section__container">
        <div className="section__header">
          <p className="section__label">02 — Ritual Library</p>
          <h2 className="section__title">Two Rituals. Two Purposes.</h2>
          <p className="section__subtitle">
            One improves the work. The other improves the team. Together, they give a design leader
            the tools to lead with structure and care.
          </p>
        </div>

        <div className="library-grid">
          {rituals.map(r => (
            <article key={r.id} className={`ritual-card ritual-card--${r.accent}`}>
              <div className="ritual-card__accent-bar" />
              <div className="ritual-card__body">
                <div className="ritual-card__header">
                  <div className={`ritual-card__icon ritual-card__icon--${r.accent}`}>
                    {r.icon}
                  </div>
                  <div className="ritual-card__header-right">
                    <span className="ritual-card__num">{r.num}</span>
                    <span className="ritual-card__tag">{r.tag}</span>
                  </div>
                </div>
                <h3 className="ritual-card__title">{r.title}</h3>
                <p className="ritual-card__desc">{r.desc}</p>

                <dl className="ritual-card__meta">
                  {r.meta.map(({ label, value }) => (
                    <div key={label} className="ritual-card__meta-item">
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>

                <button
                  className={`btn btn--ritual-${r.accent}`}
                  onClick={() => go(r.href)}
                >
                  Open Ritual →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
