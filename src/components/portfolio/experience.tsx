import { EXPERIENCE } from "./data";
import { TimelineSection } from "./timeline-section";

export function Experience() {
  return (
    <TimelineSection
      id="experience"
      index="04"
      title="Experience"
      items={EXPERIENCE}
    />
  );
}
