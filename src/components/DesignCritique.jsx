import CritiqueSetupBuilder from './CritiqueSetupBuilder';

const agendaSteps = [
  {
    time: '0–5 min',
    title: 'Set the frame',
    desc: 'Facilitator clarifies the goal of the critique, what kind of feedback is needed, and what is out of scope.',
  },
  {
    time: '5–10 min',
    title: 'Presenter context',
    desc: 'Presenter explains the user, problem, constraints, and current design question.',
  },
  {
    time: '10–17 min',
    title: 'Silent review',
    desc: 'Participants review the work quietly and write notes before discussion begins.',
  },
  {
    time: '17–30 min',
    title: 'Focused feedback rounds',
    desc: 'Participants share observations using prompts: "I notice," "I wonder," and "A risk might be."',
  },
  {
    time: '30–38 min',
    title: 'Discussion and clarification',
    desc: 'Presenter asks follow-up questions. Facilitator keeps discussion tied to the original critique goal.',
  },
  {
    time: '38–43 min',
    title: 'Decision and next steps',
    desc: 'Group identifies what will change, what needs more evidence, and who owns the next step.',
  },
  {
    time: '43–45 min',
    title: 'Close the loop',
    desc: 'Presenter summarizes the most useful feedback and confirms next action.',
  },
];

const tips = [
  'Start by asking the presenter what kind of feedback they want.',
  'Separate observation from judgment.',
  'Invite quieter participants to speak before the most senior person dominates.',
  'Use silent review to reduce groupthink.',
  'Redirect vague feedback into specific questions.',
  'Keep the conversation focused on the work, not the designer.',
  'End with decisions, not just opinions.',
];

const pitfalls = [
  'Feedback becomes personal or defensive.',
  'Critique turns into a taste debate.',
  'The loudest person controls the direction.',
  'People jump into solutions too early.',
  'The group gives too much feedback without prioritizing.',
  'There is no clear next step after the meeting.',
];

const whenToUse = [
  'When a concept needs directional feedback',
  'When a design is stuck and needs outside perspective',
  'Before a major design decision',
  'Before user testing or handoff',
  'When a team needs alignment around product, interaction, or visual direction',
];

const whenNot = [
  'When the decision has already been made',
  'When the presenter only wants validation',
  'When the room does not understand the problem context',
  'When feedback cannot affect the work anymore',
  'When power dynamics make honest feedback unsafe',
];

export default function DesignCritique() {
  return (
    <section id="design-critique" className="section section--critique">
      <div className="section__container">

        <div className="ritual-header ritual-header--sage">
          <div className="ritual-header__text">
            <div className="ritual-header__meta">
              <p className="section__label" style={{textAlign:'left',marginBottom:'10px'}}>03 — Work-Focused Ritual</p>
              <span className="ritual-badge ritual-badge--sage">Design Critique · 45 min · 3–8 people</span>
            </div>
            <h2 className="section__title" style={{textAlign:'left'}}>Design Critique Ritual</h2>
            <p className="ritual-purpose">
              The purpose of a design critique is to help a designer or team improve the work through
              focused, structured feedback. A good critique is not about taste, approval, or personal
              preference. It helps the group understand the design goal, identify risks, ask better
              questions, and decide what should happen next.
            </p>
          </div>
          <figure className="ritual-header__img-frame">
            <img
              src="/images/design-critique.jpg"
              alt="Facilitator guiding a structured design critique session"
              className="ritual-header__img"
            />
            <figcaption className="ritual-header__img-caption">Critique in Practice</figcaption>
          </figure>
        </div>

        <div className="two-col-grid">
          <InfoBlock title="When to use" items={whenToUse} variant="positive" />
          <InfoBlock title="When NOT to use" items={whenNot} variant="caution" />
        </div>

        <div className="agenda-section">
          <h3 className="subsection-title">Suggested Agenda</h3>
          <p className="subsection-sub">A 45-minute design critique structure</p>
          <div className="agenda-timeline">
            {agendaSteps.map((step, i) => (
              <div key={i} className="agenda-step">
                <div className="agenda-step__left">
                  <div className="agenda-step__number">{i + 1}</div>
                  {i < agendaSteps.length - 1 && <div className="agenda-step__line" />}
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

        <div className="two-col-grid">
          <TipBlock title="Facilitator Tips" items={tips} variant="tips" />
          <TipBlock title="Common Pitfalls" items={pitfalls} variant="pitfalls" />
        </div>

        <CritiqueSetupBuilder />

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
