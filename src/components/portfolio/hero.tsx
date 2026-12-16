import { HERO, SITE } from "./data";
import { HeroSlogan } from "./hero-slogan";
import { RichText } from "./ui";

export function Hero() {
  return (
    <section className="hero portfolio-section" id="top">
      <div className="intro-line">
        {HERO.eyebrow}
        <span className="blink" aria-hidden />
      </div>

      <h1>
        <span className="line">
          <span>{HERO.line1}</span>
        </span>
        <HeroSlogan slogans={HERO.slogans} />
      </h1>

      <p className="sub">
        <RichText parts={HERO.paragraph} />
      </p>

      <div className="cta-row">
        <a href="#work" className="btn primary">
          See the projects <span className="arrow">→</span>
        </a>
        <a href="#contact" className="btn">
          Get in touch
        </a>
        <a href={SITE.resumeUrl} className="btn" download>
          Resume
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
        </a>
      </div>

      <div className="hud">
        {HERO.stats.map((s) => (
          <div key={s.label} className="cell">
            <div className="k">{s.label}</div>
            <div className="v">
              {s.valuePrefix}
              {s.valueAccent ? <em>{s.valueAccent}</em> : null}
              {s.valueSuffix}
            </div>
          </div>
        ))}
      </div>

      <div className="scroll-hint" aria-hidden>
        <div className="line-down" />
        scroll
      </div>
    </section>
  );
}
