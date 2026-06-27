export default function Rationale() {
  return (
    <section id="rationale" className="section section--rationale">
      <div className="section__container">
        <div className="section__header">
          <p className="section__label">07 — Design Rationale</p>
          <h2 className="section__title">Why This Playbook Exists</h2>
        </div>

        <div className="rationale-content">
          <div className="rationale-body">
            <p>
              Ritual Compass is designed as a practical playbook rather than a static report because
              team rituals are learned through use. I focused on design critique and retrospectives
              because they are two of the most common rituals a design leader facilitates: one
              improves the work, and the other improves how the team works. The interactive tools
              are meant to help a facilitator prepare, make decisions, and practice facilitation
              moves in context.
            </p>
            <p>
              The AI Ritual Coach is intentionally grounded in the playbook's ritual templates.
              Instead of giving generic leadership advice, it recommends facilitation moves based
              on the situation a user describes. This keeps the AI layer connected to the actual
              content of the playbook — it cannot invent a ritual you have not already been given
              the tools to run.
            </p>

            <blockquote className="rationale-pullquote">
              "A good ritual is not a meeting template. It is a small system — a container with
              a clear opening, focused middle, and closed loop. The difference between a ritual
              and a meeting is the presence of intentional design."
            </blockquote>
          </div>

          <div className="rationale-cards">
            {[
              {
                num:   '01',
                title: 'Interactive over static',
                body:  'Rituals are learned by doing. The Setup Builder and Retro Board make the playbook something you use before a meeting, not just read after it.',
              },
              {
                num:   '02',
                title: 'Two rituals, deep coverage',
                body:  'Depth over breadth. Design critique and retrospectives together cover two of the most impactful facilitation moments a design leader will face.',
              },
              {
                num:   '03',
                title: 'AI grounded in content',
                body:  'The AI Coach does not offer generic advice. Every response traces back to specific ritual moves from within this playbook — not from a general advice corpus.',
              },
              {
                num:   '04',
                title: 'Designed for day one',
                body:  'This is something a new design manager could bring to their first week and actually use — not a theoretical framework, but a practical facilitation guide.',
              },
            ].map(card => (
              <div key={card.num} className="rationale-card">
                <div className="rationale-card__num">{card.num}</div>
                <h4>{card.title}</h4>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
