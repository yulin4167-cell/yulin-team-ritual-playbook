function go(href) {
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
}

export default function Hero() {
  return (
    <section id="home" className="hero">

      {/* Atmospheric background image — right side, very low opacity */}
      <div className="hero__bg-img" aria-hidden="true">
        <img src="/images/hero-workshop.jpg" alt="" />
      </div>

      <div className="hero__inner">

        {/* Left column */}
        <div className="hero__content">

          <h1 className="hero__title">
            <span className="hero__title-word">Ritual</span>
            <span className="hero__title-word hero__title-word--accent">Compass</span>
          </h1>

          <div className="hero__meta-line" aria-label="Playbook edition">
            <span>Ritual Playbook</span>
            <span className="hero__meta-sep" aria-hidden="true">·</span>
            <span>Vol. I</span>
            <span className="hero__meta-sep" aria-hidden="true">·</span>
            <span>No. 001</span>
            <span className="hero__meta-sep" aria-hidden="true">·</span>
            <span>Design Leadership &amp; Facilitation</span>
          </div>

          <p className="hero__byline">An AI-Assisted Team Ritual Playbook by Yulin Li</p>

          <div className="hero__divider" aria-hidden="true">
            <span className="hero__divider-rule" />
            <span className="hero__divider-mark">◈</span>
            <span className="hero__divider-rule" />
          </div>

          <blockquote className="hero__tagline">
            Design the meeting before the meeting designs the team.
          </blockquote>

          <p className="hero__intro">
            Team rituals are not just meetings. They are small systems for building trust,
            alignment, feedback, and creative momentum. Ritual Compass helps design leaders
            prepare and facilitate two high-impact rituals: design critiques and retrospectives.
          </p>

          <div className="hero__actions">
            <button className="btn btn--primary" onClick={() => go('#rituals')}>
              Explore Rituals
            </button>
            <button className="btn btn--outline" onClick={() => go('#ai-coach')}>
              Ask AI Coach
            </button>
          </div>

          <div className="hero__stats-row" aria-label="Playbook stats">
            <span className="hero__stat"><strong>2</strong> Rituals</span>
            <span className="hero__stat-sep" aria-hidden="true">·</span>
            <span className="hero__stat"><strong>45–60</strong> min each</span>
            <span className="hero__stat-sep" aria-hidden="true">·</span>
            <span className="hero__stat"><strong>1</strong> AI Coach</span>
          </div>
        </div>

        {/* Right column — original compass visual */}
        <div className="hero__visual" aria-hidden="true">
          <CompassDiagram />
        </div>

      </div>
    </section>
  );
}

function CompassDiagram() {
  const ticks = Array.from({ length: 60 }, (_, i) => {
    const angle = (i / 60) * 2 * Math.PI;
    const isMaj = i % 15 === 0;
    const isMid = i % 5 === 0;
    const r1    = isMaj ? 98 : isMid ? 103 : 105;
    return {
      x1: 120 + r1  * Math.sin(angle),
      y1: 120 - r1  * Math.cos(angle),
      x2: 120 + 109 * Math.sin(angle),
      y2: 120 - 109 * Math.cos(angle),
      isMaj, isMid,
    };
  });

  return (
    <div className="compass-diagram">
      <div className="compass-glow" aria-hidden="true" />

      <svg viewBox="0 0 240 240" className="compass-svg" role="img" aria-label="Compass rose illustration">
        <defs>
          <radialGradient id="compassBg" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#F2EDE4" stopOpacity="0.4" />
          </radialGradient>
          <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#C49848" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#C49848" stopOpacity="0"   />
          </radialGradient>
          <filter id="softShadow">
            <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#1E1C1A" floodOpacity="0.12" />
          </filter>
        </defs>

        <circle cx="120" cy="120" r="116" fill="none" stroke="#E2DDD6" strokeWidth="1" strokeDasharray="2 6" />

        {ticks.map((t, i) => (
          <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2}
            stroke={t.isMaj ? '#A07228' : t.isMid ? '#C8C3BA' : '#DDD8D0'}
            strokeWidth={t.isMaj ? 2.5 : t.isMid ? 1.5 : 1}
          />
        ))}

        <circle cx="120" cy="120" r="96" fill="url(#compassBg)" filter="url(#softShadow)" />
        <circle cx="120" cy="120" r="88" fill="none" stroke="#E2DDD6" strokeWidth="1" />
        <circle cx="120" cy="120" r="54" fill="none" stroke="#6B8F6E" strokeWidth="1.5" />
        <circle cx="120" cy="120" r="49" fill="none" stroke="#6B8F6E" strokeWidth="0.5" opacity="0.4" />
        <circle cx="120" cy="120" r="54" fill="url(#centerGlow)" />

        <line x1="120" y1="56"  x2="120" y2="66"  stroke="#C8C3BA" strokeWidth="1" />
        <line x1="120" y1="174" x2="120" y2="184" stroke="#C8C3BA" strokeWidth="1" />
        <line x1="56"  y1="120" x2="66"  y2="120" stroke="#C8C3BA" strokeWidth="1" />
        <line x1="174" y1="120" x2="184" y2="120" stroke="#C8C3BA" strokeWidth="1" />

        <polygon points="120,58 114,96 126,96" fill="#7A2740" />
        <polygon points="120,58 114,96 120,90" fill="#5C1A2C" />
        <polygon points="120,182 114,144 126,144" fill="#C8C3BA" />
        <polygon points="182,120 144,114 144,126" fill="#C8C3BA" />
        <polygon points="58,120 96,114 96,126"   fill="#C8C3BA" />

        <circle cx="120" cy="120" r="9"   fill="#F7F4EF" stroke="#A07228" strokeWidth="1.5" />
        <circle cx="120" cy="120" r="3.5" fill="#A07228" />

        <text x="120" y="22"  textAnchor="middle" fill="#1E1C1A" fontSize="11" fontFamily="Georgia, serif" fontWeight="700">N</text>
        <text x="120" y="228" textAnchor="middle" fill="#7A7774" fontSize="10" fontFamily="Georgia, serif">S</text>
        <text x="230" y="124" textAnchor="middle" fill="#7A7774" fontSize="10" fontFamily="Georgia, serif">E</text>
        <text x="10"  y="124" textAnchor="middle" fill="#7A7774" fontSize="10" fontFamily="Georgia, serif">W</text>

        <text x="120" y="115" textAnchor="middle" fill="#5C5854" fontSize="6.5" fontFamily="Georgia, serif" letterSpacing="2">RITUAL</text>
        <text x="120" y="125" textAnchor="middle" fill="#5C5854" fontSize="6.5" fontFamily="Georgia, serif" letterSpacing="2">COMPASS</text>
      </svg>

      <div className="compass-cards">
        <div className="compass-card compass-card--critique">
          <span className="compass-card__pip" />
          <div className="compass-card__text">
            <strong>Design Critique</strong>
            <span>Improve the work</span>
          </div>
          <span className="compass-card__time">45 min</span>
        </div>
        <div className="compass-card compass-card--retro">
          <span className="compass-card__pip" />
          <div className="compass-card__text">
            <strong>Retrospective</strong>
            <span>Improve the team</span>
          </div>
          <span className="compass-card__time">60 min</span>
        </div>
      </div>
    </div>
  );
}
