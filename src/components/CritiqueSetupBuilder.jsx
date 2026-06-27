import { useState } from 'react';

const GOALS = [
  { id: 'directional',  label: 'Directional feedback' },
  { id: 'usability',    label: 'Usability risk' },
  { id: 'visual',       label: 'Visual clarity' },
  { id: 'interaction',  label: 'Interaction flow' },
  { id: 'stakeholder',  label: 'Stakeholder alignment' },
];
const STAGES = [
  { id: 'early',   label: 'Early concept' },
  { id: 'mid',     label: 'Mid-fidelity prototype' },
  { id: 'high',    label: 'High-fidelity design' },
  { id: 'handoff', label: 'Pre-handoff' },
];
const MOODS = [
  { id: 'quiet',      label: 'Quiet' },
  { id: 'opinionated',label: 'Opinionated' },
  { id: 'rushed',     label: 'Rushed' },
  { id: 'confused',   label: 'Confused' },
  { id: 'aligned',    label: 'Aligned' },
];

const FOCUS_MAP = {
  directional: 'strategic direction and problem-fit',
  usability:   'usability risks and friction points',
  visual:      'visual clarity and communication hierarchy',
  interaction: 'interaction patterns and flow logic',
  stakeholder: 'shared alignment around product priorities',
};
const STAGE_LABEL = {
  early:   'concept and direction',
  mid:     'structural decisions and flow',
  high:    'detail, polish, and consistency',
  handoff: 'completeness and developer clarity',
};
const OPENING_QS = {
  directional: ['What decision does this critique need to support today?', 'What is the one thing about the design direction that still feels uncertain?', 'What feedback would most move the work forward right now?'],
  usability:   ['Where in this flow might a user lose confidence or stop?', 'What assumptions about user behavior does this design depend on?', 'What is the riskiest moment in this experience?'],
  visual:      ['Does the visual hierarchy communicate the right priority?', 'What does this design say to someone who sees it for the first time?', 'Where is there visual noise that could be simplified?'],
  interaction: ['Where does this interaction ask the user to think too hard?', "Does the flow match the user's mental model of how this should work?", 'What edge cases has the design not yet addressed?'],
  stakeholder: ['What decision is this group being asked to align on today?', 'What does each stakeholder most need to feel confident about?', 'Where are the biggest gaps between stakeholder expectations and what is shown?'],
};
const FEEDBACK_PROMPTS = {
  early:   ['I notice the concept assumes…', 'I wonder if this direction addresses…', 'A risk at this stage might be…'],
  mid:     ['I notice the flow creates a decision point at…', 'I wonder what happens when the user…', 'A structural risk might be…'],
  high:    ['I notice the detail in this component suggests…', 'I wonder if the visual treatment communicates…', 'A consistency risk might be…'],
  handoff: ['I notice this spec does not clarify…', 'I wonder how engineering will interpret…', 'A handoff risk might be…'],
};
const MOOD_WARNINGS = {
  quiet:       'This group may need structured rounds to generate discussion. Use silent review and round-robin sharing to draw out quieter voices before opening the floor.',
  opinionated: 'Strong opinions can crowd out careful observation. Set a clear norm: observations before suggestions. Use "I notice" framing before "I think."',
  rushed:      'A rushed group will jump to solutions. Set a 15-minute timer for observation and clarifying questions before the group discusses changes.',
  confused:    'The team may not fully understand the design context. Invest extra time in presenter context-setting before moving to feedback.',
  aligned:     'When everyone agrees, challenge the group to name what could still go wrong. Alignment can mask unasked questions.',
};
const CLOSINGS = {
  directional: "Let's name the one directional decision we are making today and what we still need to learn before the next milestone.",
  usability:   "Let's name the highest-risk usability assumption and who will test or validate it next.",
  visual:      "Let's identify the one visual change that would most improve clarity and assign it a clear owner.",
  interaction: "Let's confirm the interaction decision we are confident in and name the edge case that still needs a solution.",
  stakeholder: "Let's state the one point of alignment we reached today and one question the group still needs to answer.",
};

function generateOutput(goal, stage, mood) {
  return {
    focus:           `Today's critique should focus on ${FOCUS_MAP[goal]} at the ${STAGE_LABEL[stage]} level.`,
    openingQuestions: OPENING_QS[goal],
    feedbackPrompts:  FEEDBACK_PROMPTS[stage],
    warning:          MOOD_WARNINGS[mood],
    closing:          CLOSINGS[goal],
  };
}

function formatForCopy(goal, stage, mood, output) {
  const goalLabel  = GOALS.find(g => g.id === goal)?.label;
  const stageLabel = STAGES.find(s => s.id === stage)?.label;
  const moodLabel  = MOODS.find(m => m.id === mood)?.label;

  return `CRITIQUE BRIEF
${'─'.repeat(40)}
Goal: ${goalLabel}  |  Stage: ${stageLabel}  |  Mood: ${moodLabel}

FOCUS
${output.focus}

OPENING QUESTIONS
${output.openingQuestions.map((q, i) => `${i + 1}. ${q}`).join('\n')}

FEEDBACK PROMPTS
${output.feedbackPrompts.map(p => `— ${p}`).join('\n')}

FACILITATOR WARNING
${output.warning}

CLOSING
"${output.closing}"
${'─'.repeat(40)}
Generated by Ritual Compass`;
}

function Selector({ label, step, options, value, onChange }) {
  return (
    <div className="builder__group">
      <p className="builder__group-label">
        <span className="builder__group-step">{step}</span>
        {label}
      </p>
      <div className="builder__chips">
        {options.map(opt => (
          <button
            key={opt.id}
            type="button"
            className={`chip${value === opt.id ? ' chip--active' : ''}`}
            onClick={() => onChange(opt.id)}
          >
            {value === opt.id && <span className="chip__check" aria-hidden="true">✓</span>}
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function CritiqueSetupBuilder() {
  const [goal,   setGoal]   = useState(null);
  const [stage,  setStage]  = useState(null);
  const [mood,   setMood]   = useState(null);
  const [output, setOutput] = useState(null);
  const [copied, setCopied] = useState(false);

  const ready = goal && stage && mood;

  const handleGenerate = () => {
    if (ready) setOutput(generateOutput(goal, stage, mood));
  };

  const handleReset = () => {
    setGoal(null); setStage(null); setMood(null); setOutput(null); setCopied(false);
  };

  const handleCopy = async () => {
    if (!output) return;
    const text = formatForCopy(goal, stage, mood, output);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* silently ignore */
    }
  };

  const progress = [goal, stage, mood].filter(Boolean).length;

  return (
    <div className="builder">
      <div className="builder__header">
        <div className="builder__header-top">
          <span className="builder__badge">Interactive Tool</span>
          <div className="builder__progress-dots">
            {[0, 1, 2].map(i => (
              <span key={i} className={`builder__dot${i < progress ? ' builder__dot--filled' : ''}`} />
            ))}
          </div>
        </div>
        <h3 className="builder__title">Critique Setup Builder</h3>
        <p className="builder__desc">
          Select the goal, stage, and team mood to generate a tailored critique plan with opening
          questions, feedback prompts, and a facilitator warning.
        </p>
      </div>

      <div className="builder__selectors">
        <Selector label="What is the critique goal?" step="01 —" options={GOALS}  value={goal}  onChange={g => { setGoal(g);  setOutput(null); }} />
        <Selector label="What stage is the work?"   step="02 —" options={STAGES} value={stage} onChange={s => { setStage(s); setOutput(null); }} />
        <Selector label="What is the team mood?"    step="03 —" options={MOODS}  value={mood}  onChange={m => { setMood(m);  setOutput(null); }} />
      </div>

      <div className="builder__actions">
        <button
          className={`btn btn--primary${!ready ? ' btn--disabled' : ''}`}
          onClick={handleGenerate}
          disabled={!ready}
        >
          {ready ? 'Generate Critique Setup →' : `Select ${3 - progress} more option${3 - progress !== 1 ? 's' : ''} to generate`}
        </button>
        {output && (
          <button className="btn btn--ghost" onClick={handleReset}>
            Start over
          </button>
        )}
      </div>

      {!ready && !output && (
        <p className="builder__hint">
          Each selection narrows the critique focus. All three are required.
        </p>
      )}

      {output && (
        <div className="builder__output">
          <div className="output-doc-header">
            <div className="output-doc-header__left">
              <span className="output-doc-label">Critique Brief</span>
              <span className="output-doc-meta">
                {GOALS.find(g => g.id === goal)?.label} ·{' '}
                {STAGES.find(s => s.id === stage)?.label} ·{' '}
                {MOODS.find(m => m.id === mood)?.label}
              </span>
            </div>
            <button
              className={`btn-copy${copied ? ' btn-copy--done' : ''}`}
              onClick={handleCopy}
              title="Copy to clipboard"
            >
              {copied ? (
                <>
                  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Copied
                </>
              ) : (
                <>
                  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <rect x="5" y="5" width="9" height="9" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M11 5V3a2 2 0 00-2-2H3a2 2 0 00-2 2v6a2 2 0 002 2h2" stroke="currentColor" strokeWidth="1.5"/>
                  </svg>
                  Copy brief
                </>
              )}
            </button>
          </div>

          <div className="output-section output-section--focus">
            <p className="output-label">Critique Focus</p>
            <p className="output-focus">{output.focus}</p>
          </div>

          <div className="output-cols">
            <div className="output-section">
              <p className="output-label">Opening Questions</p>
              <ol className="output-list">
                {output.openingQuestions.map((q, i) => <li key={i}>{q}</li>)}
              </ol>
            </div>
            <div className="output-section">
              <p className="output-label">Feedback Prompts</p>
              <ul className="output-list output-list--prompts">
                {output.feedbackPrompts.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            </div>
          </div>

          <div className="output-section output-section--warning">
            <p className="output-label output-label--warning">⚠ Facilitator Warning</p>
            <p>{output.warning}</p>
          </div>

          <div className="output-section output-section--closing">
            <p className="output-label">Suggested Closing</p>
            <blockquote className="output-closing">"{output.closing}"</blockquote>
          </div>
        </div>
      )}
    </div>
  );
}
