import type { Experience } from "./types";
import { RevealSection } from "./reveal";
import { SectionHeader } from "./ui";

interface TimelineSectionProps {
  id: string;
  index: string;
  title: string;
  items: Experience[];
}

/**
 * Renders a chronological section (Experience, Education) using the shared
 * two-column timeline grid.
 */
export function TimelineSection({
  id,
  index,
  title,
  items,
}: TimelineSectionProps) {
  return (
    <RevealSection className="experience" id={id}>
      <SectionHeader index={index} title={title} />

      <div className="experience-list">
        {items.map((item) => (
          <div key={`${item.period}-${item.role}`} className="exp-item">
            <div className="year">{item.period}</div>
            <div>
              <div className="role">{item.role}</div>
              <div className="company">{item.company}</div>
              <p className="desc">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </RevealSection>
  );
}
