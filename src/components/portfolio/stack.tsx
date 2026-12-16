import { STACK } from "./data";
import { RevealSection } from "./reveal";
import { SectionHeader } from "./ui";

export function Stack() {
  return (
    <RevealSection className="skills" id="stack">
      <SectionHeader index="03" title="Stack" />

      <div className="skills-grid">
        {STACK.map((cat) => (
          <div key={cat.label} className="skill-card">
            <h3>{cat.label}</h3>
            <ul>
              {cat.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </RevealSection>
  );
}
