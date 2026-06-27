import { useState } from 'react';

const OPTIONS = [
  {
    id:      'feedback',
    num:     '01',
    label:   'Better feedback on work',
    ritual:  'Design Critique',
    badge:   '45 minutes',
    move:    'Start with the Critique Setup Builder to define your critique goal before the meeting. Then open with 10 minutes of silent review to generate independent observations before discussion begins.',
    scroll:  '#design-critique',
  },
  {
    id:      'process',
    num:     '02',
    label:   'Space to process a recent project',
    ritual:  'Retrospective',
    badge:   '60 minutes',
    move:    'Use Rose / Bud / Thorn to give the team equal space for what worked, what is emerging, and what felt painful. Begin with silent card writing before any discussion. This prevents one voice from anchoring the session.',
    scroll:  '#retrospective',
  },
  {
    id:      'alignment',
    num:     '03',
    label:   'Alignment before a deadline',
    ritual:  'Short Decision Critique',
    badge:   '30 minutes',
    move:    'Run a focused critique with one clear question at the center. Open with: "We have 30 minutes. The one decision we need to make today is…" Use the Setup Builder with "Directional feedback" and your current stage.',
    scroll:  '#design-critique',
  },
  {
    id:      'repair',
    num:     '04',
    label:   'Repair after tension',
    ritual:  'Retrospective — Agreements Focus',
    badge:   '60 minutes',
    move:    'Open with a brief check-in before the retro proper. Keep the Thorn round focused on systemic causes, not individual actions. Close the session with at least two explicit working agreements that the whole team names aloud.',
    scroll:  '#retrospective',
  },
  {
    id:      'voices',
    num:     '05',
    label:   'More participation from quiet voices',
    ritual:  'Design Critique with Silent Review',
    badge:   '45 minutes',
    move:    'Mandate silent review before any open discussion. Use round-robin sharing so every participant speaks before the group reacts. Call on quieter participants first. Do not allow cross-talk until every person has given one observation.',
    scroll:  '#design-critique',
  },
  {
    id:      'nextsteps',
    num:     '06',
    label:   'Clearer next steps',
    ritual:  'Retrospective — Action Commitment',
    badge:   '60 minutes',
    move:    'Reserve the final 15 minutes for action ownership. Each item needs one owner, one deadline, and one check-in moment. Do not let the session end until every action item has a name next to it.',
    scroll:  '#retrospective',
  },
];

function go(href) {
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
}

export default function Recommender() {
  const [selected, setSelected] = useState(null);

  const pick = (opt) => setSelected(opt.id === selected?.id ? null : opt);

  return (
    <section id="recommender" className="section section--recommender">
      <div className="section__container">
        <div className="section__header">
          <p className="section__label">06 — Quick Recommender</p>
          <h2 className="section__title">What does your team need right now?</h2>
          <p className="section__subtitle">
            Select the situation that most closely matches your team's current state
            to receive a ritual recommendation and first facilitation move.
          </p>
        </div>

        <div className="recommender-grid">
          {OPTIONS.map(opt => (
            <button
              key={opt.id}
              type="button"
              className={`recommender-option${selected?.id === opt.id ? ' is-selected' : ''}`}
              onClick={() => pick(opt)}
            >
              <span className="recommender-option__num">{opt.num}</span>
              <span className="recommender-option__label">{opt.label}</span>
              {selected?.id === opt.id && (
                <span className="recommender-option__check" aria-hidden="true">✓</span>
              )}
            </button>
          ))}
        </div>

        {!selected && (
          <p className="recommender-empty">
            Select one of the six situations above to see your recommendation.
          </p>
        )}

        {selected && (
          <div className="recommender-result">
            <div className="recommender-result__header">
              <div>
                <span className="output-label">Recommended for your situation</span>
                <h3 className="recommender-result__ritual">{selected.ritual}</h3>
                <span className="recommender-result__badge">{selected.badge}</span>
              </div>
            </div>

            <div className="output-section recommender-result__move">
              <p className="output-label">First Facilitation Move</p>
              <p>{selected.move}</p>
            </div>

            <div className="recommender-result__footer">
              <button
                className="btn btn--outline recommender-result__cta"
                onClick={() => go(selected.scroll)}
              >
                Open {selected.ritual.split(' ')[0] === 'Design' ? 'Design Critique' : 'Retrospective'} →
              </button>
              <button className="btn btn--ghost" onClick={() => setSelected(null)}>
                Choose different need
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
