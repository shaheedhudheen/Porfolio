import { EDUCATION } from "./data";
import { TimelineSection } from "./timeline-section";

export function Education() {
  return (
    <TimelineSection
      id="education"
      index="05"
      title="Education"
      items={EDUCATION}
    />
  );
}
