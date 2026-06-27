import RetroBoard from './RetroBoard';

const agendaSteps = [
  {
    time: '0–5 min',
    title: 'Set the container',
    desc: 'Facilitator explains the purpose, working agreements, and psychological safety expectations.',
  },
  {
    time: '5–10 min',
    title: 'Revisit the moment',
    desc: 'Team briefly names the project, sprint, or collaboration period being reflected on.',
  },
  {
    time: '10–20 min',
    title: 'Silent card writing',
    desc: 'Participants add Rose, Bud, and Thorn cards independently before any discussion.',
  },
  {
    time: '20–35 min',
    title: 'Share and cluster',
    desc: 'Team reads cards, groups similar themes, and notices repeated patterns.',
  },
  {
    time: '35–45 min',
    title: 'Discuss highest-impact themes',
    desc: 'Facilitator helps the team focus on patterns, not blame.',
  },
  {
    time: '45–55 min',
    title: 'Commit to one or two actions',
    desc: 'Team chooses concrete changes with owners and timeframes.',
  },
  {
    time: '55–60 min',
    title: 'Closing check-out',
    desc: 'Each person shares one word or one commitment they are leaving with.',
  },
];

const tips = [
  'Start with silent writing before discussion.',
  'Treat repeated themes as signals, not complaints.',
  'Ask "What system created this?" instead of "Who caused this?"',
  'Protect emotional safety without avoiding hard truths.',
  'Convert broad concerns into specific next actions.',
  'Do not let the retro end without ownership.',
  'Follow up later so the ritual builds trust.',
];

const pitfalls = [
  'The retro becomes a venting session without action.',
  'The same issues are raised repeatedly but never acted on.',
  'Leaders become defensive.',
  'The team focuses only on process and avoids relationship tension.',
  'Action items are too vague to implement.',
  'Quiet participants do not contribute.',
  'The team leaves emotionally heavier, not clearer.',
];

const whenToUse = [
  'After a sprint, launch, workshop, or project milestone',
  'After a tense collaboration moment',
  'When the team keeps repeating the same problem',
  'When morale feels low or unclear',
  'When the team needs to turn experience into new working agreements',
];

const whenNot = [
  'When leadership is not willing to act on what is surfaced',
  'When the team does not feel safe enough to speak honestly',
  'When the retro will become a blame session',
  'When there is no time to define follow-up actions',
  'When participants are too emotionally activated and need repair first',
];

export default function Retrospective() {
  return (
    <section id="retrospective" className="section section--retro">
      <div className="section__container">

        <div className="ritual-header ritual-header--blue">
          <div className="ritual-header__text">
            <div className="ritual-header__meta">
              <p className="section__label" style={{textAlign:'left',marginBottom:'10px'}}>04 — Team-Focused Ritual</p>
              <span className="ritual-badge ritual-badge--blue">Retrospective · 60 min · 3–12 people</span>
            </div>
            <h2 className="section__title" style={{textAlign:'left'}}>Retrospective Ritual</h2>
            <p className="ritual-purpose">
              The purpose of a retrospective is to help a team learn from recent work and improve
              how they work together. A good retro is not a complaint session. It gives the team a
              safe structure to name what worked, what felt difficult, what is emerging, and what
              should change next.
            </p>
          </div>
          <figure className="ritual-header__img-frame">
            <img
              src="/images/retro-board.jpg"
              alt="Team collaborating on a Rose Bud Thorn retrospective board"
              className="ritual-header__img"
            />
            <figcaption className="ritual-header__img-caption">Retrospective in Practice</figcaption>
          </figure>
        </div>

        <div className="two-col-grid">
          <InfoBlock title="When to use" items={whenToUse} variant="positive" />
          <InfoBlock title="When NOT to use" items={whenNot} variant="caution" />
        </div>

        <div className="agenda-section">
          <h3 className="subsection-title">Suggested Agenda</h3>
          <p className="subsection-sub">A 60-minute Rose / Bud / Thorn retrospective</p>
          <div className="agenda-timeline">
            {agendaSteps.map((step, i) => (
              <div key={i} className="agenda-step agenda-step--blue">
                <div className="agenda-step__left">
                  <div className="agenda-step__number agenda-step__number--blue">{i + 1}</div>
                  {i < agendaSteps.length - 1 && <div className="agenda-step__line agenda-step__line--blue" />}
                </div>
                <div className="agenda-step__content">
                  <div className="agenda-step__time">{step.time}</div>
                  <h4 className="agenda-step__title">{step.title}</h4>
                  <p className="agenda-step__desc">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rbt-definitions">
          <h3 className="subsection-title">Rose · Bud · Thorn</h3>
          <div className="rbt-grid">
            <div className="rbt-card rbt-card--rose">
              <span className="rbt-card__emoji">🌹</span>
              <h4 className="rbt-card__name">Rose</h4>
              <p>Something that worked well or gave the team energy.</p>
            </div>
            <div className="rbt-card rbt-card--bud">
              <span className="rbt-card__emoji">🌱</span>
              <h4 className="rbt-card__name">Bud</h4>
              <p>A possibility, opportunity, or emerging idea worth nurturing.</p>
            </div>
            <div className="rbt-card rbt-card--thorn">
              <span className="rbt-card__emoji">🌵</span>
              <h4 className="rbt-card__name">Thorn</h4>
              <p>Something painful, blocked, confusing, or draining.</p>
            </div>
          </div>
        </div>

        <div className="two-col-grid">
          <TipBlock title="Facilitator Tips" items={tips} variant="tips" />
          <TipBlock title="Common Pitfalls" items={pitfalls} variant="pitfalls" />
        </div>

        <RetroBoard />

      </div>
    </section>
  );
}

function InfoBlock({ title, items, variant }) {
  return (
    <div className={`info-block info-block--${variant}`}>
      <h3 className="info-block__title">{title}</h3>
      <ul className="info-block__list">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function TipBlock({ title, items, variant }) {
  return (
    <div className={`tip-block tip-block--${variant}`}>
      <h3 className="tip-block__title">{title}</h3>
      <ul className="tip-block__list">
        {items.map((item, i) => (
          <li key={i}>
            <span className="tip-block__marker">{variant === 'tips' ? '→' : '×'}</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
