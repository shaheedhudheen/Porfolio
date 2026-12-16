import { ABOUT } from "./data";
import { RevealSection } from "./reveal";
import { RichText, SectionHeader } from "./ui";

export function About() {
  return (
    <RevealSection className="about" id="about">
      <SectionHeader index="01" title="About" />

      <div className="about-grid">
        <div>
          <div className="about-meta">
            {ABOUT.facts.map((f) => (
              <div key={f.label} className="row">
                <span>{f.label}</span>
                <span className={f.accent ? "accent" : undefined}>{f.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2>
            {ABOUT.headingPlain1} <em>{ABOUT.headingAccent}</em>{" "}
            {ABOUT.headingPlain2}
          </h2>
          {ABOUT.paragraphs.map((p, i) => (
            <p key={i}>
              <RichText parts={p} />
            </p>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
