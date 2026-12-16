import { PROJECTS, PROJECTS_CALLOUT, SITE } from "./data";
import { ProjectCard } from "./project-card";
import { RevealSection } from "./reveal";
import { SectionHeader } from "./ui";

export function Projects() {
  return (
    <RevealSection className="projects" id="work">
      <SectionHeader index="02" title="Selected Projects" />

      <div className="projects-grid">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.index} project={project} />
        ))}
      </div>

      <div className="studio-callout">
        <div className="txt">
          {PROJECTS_CALLOUT.prefix}
          <strong>{PROJECTS_CALLOUT.strong1}</strong>
          {PROJECTS_CALLOUT.middle}
          <strong>{PROJECTS_CALLOUT.strong2}</strong>
        </div>
        <a
          href={`${SITE.github}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="stat"
          aria-label="View all public repositories on GitHub"
        >
          {PROJECTS_CALLOUT.stat}
          <span className="stat-arrow" aria-hidden>↗</span>
        </a>
      </div>
    </RevealSection>
  );
}
