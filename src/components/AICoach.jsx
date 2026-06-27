import { useState } from 'react';

const CHIPS = [
  'My critique room is too quiet',
  'My retro turns into complaining',
  'A senior stakeholder dominates feedback',
  'My team is misaligned before a deadline',
  'Nobody follows up after retros',
  'People get defensive during critique',
];

function getResponse(input) {
  const t = input.toLowerCase();

  if (/quiet|silent|not speaking|shy|withdraw|reserved|won't talk|hesitant/.test(t)) {
    return {
      ritual:   'Design Critique with Silent Review',
      why:      'When a group is quiet, unstructured discussion rewards those who are comfortable speaking first. Silent review creates space for everyone to form independent thoughts before the conversation opens.',
      move:     'Start with 10 minutes of silent review where everyone writes observations before any discussion begins. Then use round-robin sharing: each person reads one observation in turn before the group reacts. No cross-talk until every person has spoken.',
      question: '"Before we open the floor, would each person share one thing they noticed?"',
      pitfall:  'Do not skip silent review when the group seems quiet. The silence is a signal that the room needs structure, not an invitation to move faster. Rushing past silent review makes the quiet worse.',
      next:     'Use the Critique Setup Builder above. Set the team mood to "Quiet" — it will generate opening questions specifically designed to prompt reserved groups and structure the round-robin flow.',
    };
  }

  if (/compla|negat|frustrat|low morale|venting|vent|exhaust|burned|demoralized|toxic/.test(t)) {
    return {
      ritual:   'Retrospective with Rose / Bud / Thorn',
      why:      'When a team is frustrated or venting, they need a structure that makes space for difficulty without getting stuck there. Rose / Bud / Thorn creates equal room for what is working alongside what is not — the structure itself prevents the session from becoming a one-note complaint.',
      move:     'Open with silent card-writing before any discussion. This prevents one person\'s frustration from anchoring the whole conversation. After clustering, ask: "What system created this?" rather than "Who caused this?"',
      question: '"What would it look like if we turned this difficulty into a new working agreement?"',
      pitfall:  'Do not let the retro end without at least one concrete action with an owner. Venting without action creates more cynicism, not less. The ritual only builds trust if something changes afterward.',
      next:     'Open the Rose / Bud / Thorn board below. Before your session, share the three categories with your team in advance so they can begin reflecting before the room opens. Silence the first 10 minutes strictly.',
    };
  }

  if (/stakeholder|senior|dominat|director|executive|leader|boss|power|hierarchy/.test(t)) {
    return {
      ritual:   'Design Critique with Clear Frame',
      why:      'Power dynamics collapse feedback quality in a critique. When senior voices speak first, it signals to everyone else what the "right" answer is before the work has been properly examined. The critique frame must be set explicitly before the most influential person speaks.',
      move:     'Establish a shared norm before the critique begins: "In this room, we are here to improve the work, not evaluate the designer." Use silent review so everyone forms their own response first. Call on quieter participants before opening to senior voices.',
      question: '"What is one observation about this work that you don\'t think has been named yet?"',
      pitfall:  'Do not let a senior leader\'s early direction go unchallenged if it closes down exploration too soon. A gentle reframe: "That\'s a strong direction — let\'s see if the rest of the group has observations that might help shape it."',
      next:     'Before your next critique, send the critique goal to all participants in advance, including stakeholders. When they know the session is framed around a specific question — not a general approval vote — it shifts the dynamic before anyone enters the room.',
    };
  }

  if (/deadline|rushed|align|misalign|pressure|fast|quick|urgent|crunch|timeline/.test(t)) {
    return {
      ritual:   'Short Decision Critique (30 min)',
      why:      'When teams are rushed or misaligned before a deadline, a full critique may not be the right tool. What is needed is a focused, time-bounded decision-support conversation with a single question at the center — not a broad feedback session.',
      move:     'Run the Critique Setup Builder with "Directional feedback" as the goal. Limit the session to 30 minutes. Open with: "We have 30 minutes. The one decision we need to make today is…" Do not allow the scope to expand.',
      question: '"What is the single most important decision we need to make in the next 30 minutes?"',
      pitfall:  'Do not run a full 45-minute critique under deadline pressure. It will feel unproductive and the team will leave with more anxiety. Tighten the scope, not the time. A narrow critique is more useful than a wide one under pressure.',
      next:     'Use the Critique Setup Builder now. Set the goal to "Directional feedback," your current stage, and "Rushed" as the team mood. The output will give you a ready-to-use opening frame you can share with your team before the session.',
    };
  }

  if (/follow.?up|no action|action item|same issue|repeated|nothing change|never change|accountab/.test(t)) {
    return {
      ritual:   'Retrospective with Action Ownership',
      why:      'When retros repeatedly surface the same issues, the problem is almost never a lack of insight — it is a lack of ownership. Each action needs a specific person, a specific deadline, and a specific follow-up moment. Without all three, the action disappears.',
      move:     'Reserve the final 15 minutes of your retro for a commitment round. Each action gets one owner and one deadline. At the start of your next retro, spend the first 5 minutes reviewing what was committed. Name what happened — not to blame, but to close the loop.',
      question: '"Who specifically will do this, and by when? And who will check in with them?"',
      pitfall:  'Do not let action items be assigned to "the team." A shared responsibility is an unowned responsibility. If nobody\'s name is next to it, it will not happen.',
      next:     'After generating your next retro summary with the board below, copy the summary and paste it into a shared doc. Assign names to each action before the session ends. Set a calendar reminder 48 hours before your next retro to check in with owners.',
    };
  }

  if (/personal|defensive|emotional|upset|hurt|feelings|blame|attack/.test(t)) {
    return {
      ritual:   'Design Critique with Observation Framing',
      why:      'When critique becomes personal or people get defensive, it is usually because feedback has shifted from the work to the designer. Observation-based framing creates a buffer between the person and the feedback — "I notice this pattern" lands very differently than "I think you made a mistake."',
      move:     'Pause the critique and reset: "Let\'s focus our feedback on what we observe in the work, not on what we assume about the decisions behind it." Introduce "I notice," "I wonder," and "A risk might be" as the only acceptable feedback forms for the next round.',
      question: '"Can we step back and name one specific thing in the work itself that is creating this tension?"',
      pitfall:  'Do not ignore emotional activation in a critique room and hope it resolves itself. It will not. Name what is happening and reset the container before continuing. Proceeding while someone is activated makes the critique less useful, not more.',
      next:     'Before your next critique, share the three feedback prompts with your team: "I notice," "I wonder," and "A risk might be." Ask them to use only these forms during the session. Use the Setup Builder to generate a full opening frame and share it as a pre-read.',
    };
  }

  return {
    ritual:   'Team Norming Conversation',
    why:      'Before choosing a ritual, it helps to clarify whether the challenge is about the work or about how the team works together. A short norming check-in can identify the right ritual and set the conditions for it to work.',
    move:     'Ask your team: "Is our current challenge about getting better feedback on our work, or about improving how we work together?" Their answer determines the ritual. Design Critique is work-focused. Retrospective is team-focused.',
    question: '"What does our team most need right now — better feedback on our work, or better understanding of how we\'re working together?"',
    pitfall:  'Do not pick a ritual just because it is familiar. A critique run in a team that needs a retro will feel frustrating and beside the point. Match the tool to the actual need before building the agenda.',
    next:     'Use the Ritual Recommender below to match your team\'s current need to a specific ritual, duration, and first facilitation move. It takes 30 seconds and gives you a concrete starting point.',
  };
}

export default function AICoach() {
  const [input,   setInput]   = useState('');
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);   // [{q, r}]

  const ask = () => {
    if (!input.trim()) return;
    setLoading(true);
    const q = input.trim();
    setTimeout(() => {
      const r = getResponse(q);
      setResponse(r);
      setHistory(prev => [...prev, { q, r }]);
      setLoading(false);
    }, 900);
  };

  const useChip = (chip) => {
    setInput(chip);
    setResponse(null);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ask(); }
  };

  return (
    <section id="ai-coach" className="section section--coach">

      {/* Atmospheric low-opacity background image for the AI section */}
      <div className="coach-bg-img" aria-hidden="true">
        <img src="/images/ai-coach-map.jpg" alt="" />
      </div>

      <div className="section__container">
        <div className="section__header section__header--dark">
          <p className="section__label section__label--coach">05 — AI-Assisted Feature</p>
          <h2 className="section__title section__title--light">AI Ritual Coach</h2>
          <p className="section__subtitle section__subtitle--light">
            Describe a team situation and receive facilitation coaching grounded
            in the Design Critique and Retrospective rituals.
          </p>
        </div>

        <div className="coach-panel">
          {/* Panel header */}
          <div className="coach-panel__header">
            <div className="coach-panel__header-left">
              <svg className="coach-panel__icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <circle cx="10" cy="10" r="9"  stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="10" cy="10" r="3.5" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="10" y1="1"  x2="10" y2="6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="10" y1="13.5" x2="10" y2="19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="1"  y1="10" x2="6.5"  y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="13.5" y1="10" x2="19" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <div>
                <span className="coach-panel__name">Ritual Coach</span>
                <span className="coach-panel__model">Grounded in Ritual Compass templates</span>
              </div>
            </div>
            <div className="coach-panel__status">
              <span className="coach-panel__status-dot" aria-hidden="true" />
              <span>Ready</span>
            </div>
          </div>

          {/* Main area */}
          <div className="coach-panel__body">

            {/* Example chips */}
            <div className="coach-chips-section">
              <p className="coach-chips-label">Try an example situation</p>
              <div className="coach-chips">
                {CHIPS.map(chip => (
                  <button
                    key={chip}
                    type="button"
                    className={`chip chip--coach${input === chip ? ' chip--active' : ''}`}
                    onClick={() => useChip(chip)}
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            {/* Response area */}
            <div className="coach-messages">
              {!response && !loading && (
                <div className="coach-empty-state">
                  <div className="coach-empty-state__icon" aria-hidden="true">◎</div>
                  <p className="coach-empty-state__text">
                    Select an example above or describe your team situation below.
                    The coach will recommend a ritual and give you a concrete facilitation move.
                  </p>
                </div>
              )}

              {loading && (
                <div className="coach-thinking" aria-live="polite" aria-label="Coach is thinking">
                  <div className="coach-thinking__avatar" aria-hidden="true">◎</div>
                  <div className="coach-thinking__bubble">
                    <div className="coach-loading__dots">
                      <span /><span /><span />
                    </div>
                    <span className="coach-thinking__label">Consulting the playbook…</span>
                  </div>
                </div>
              )}

              {response && !loading && (
                <div className="coach-message" aria-live="polite">
                  <div className="coach-message__avatar" aria-hidden="true">◎</div>
                  <div className="coach-message__content">

                    <div className="coach-response-ritual">
                      <span className="output-label">Recommended Ritual</span>
                      <strong className="coach-response-ritual__name">{response.ritual}</strong>
                    </div>

                    <div className="coach-response-grid">
                      <div className="coach-response-item">
                        <p className="output-label">Why this fits</p>
                        <p>{response.why}</p>
                      </div>
                      <div className="coach-response-item">
                        <p className="output-label">Facilitation move</p>
                        <p>{response.move}</p>
                      </div>
                      <div className="coach-response-item coach-response-item--question">
                        <p className="output-label">Question to ask the group</p>
                        <blockquote className="output-closing">{response.question}</blockquote>
                      </div>
                      <div className="coach-response-item coach-response-item--pitfall">
                        <p className="output-label output-label--warning">⚠ Pitfall to avoid</p>
                        <p>{response.pitfall}</p>
                      </div>
                    </div>

                    <div className="coach-response-next">
                      <p className="output-label">→ Next step</p>
                      <p>{response.next}</p>
                    </div>

                  </div>
                </div>
              )}
            </div>

            {/* Input area */}
            <div className="coach-input-area">
              <div className="coach-input-row">
                <textarea
                  className="coach-textarea"
                  value={input}
                  onChange={e => { setInput(e.target.value); setResponse(null); }}
                  onKeyDown={handleKey}
                  placeholder="Describe your team situation… (Shift+Enter for new line, Enter to send)"
                  rows={2}
                />
                <button
                  className={`coach-send-btn${!input.trim() || loading ? ' coach-send-btn--disabled' : ''}`}
                  onClick={ask}
                  disabled={!input.trim() || loading}
                  aria-label="Ask Ritual Coach"
                >
                  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="M18 10L2 3l4 7-4 7 16-7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
              <p className="coach-input-hint">Enter to send · Shift+Enter for new line</p>
            </div>

          </div>

          {/* Panel footer */}
          <div className="coach-panel__footer">
            <svg viewBox="0 0 14 14" fill="none" aria-hidden="true" className="coach-panel__footer-icon">
              <path d="M7 1a6 6 0 100 12A6 6 0 007 1z" stroke="currentColor" strokeWidth="1.2"/>
              <path d="M7 6v4M7 4.5v.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
            Grounded in Ritual Compass templates. A lightweight simulation, not a replacement for human facilitation judgment.
          </div>
        </div>

      </div>
    </section>
  );
}
