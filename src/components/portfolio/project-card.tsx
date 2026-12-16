import { Fragment, memo } from "react";
import type { Project } from "./types";

interface ProjectCardProps {
  project: Project;
}

/**
 * Renders a single portfolio project card matching the reference `version2.0`
 * card anatomy, hover border sweep, spec table, and quote block.
 */
export const ProjectCard = memo(function ProjectCard({
  project: p,
}: ProjectCardProps) {
  return (
    <article className={p.wide ? "project-card wide" : "project-card"}>
      <div className="head">
        <div className="num">
          {p.mostRecent ? `${p.index} — Most recent` : p.index}
        </div>
        <div className="downloads">{p.badge}</div>
      </div>

      <h3>
        {p.titlePlain} <em>{p.titleAccent}</em>
      </h3>
      <div className="genre">{p.category}</div>

      <div className="spec">
        {p.meta.map((m) => (
          <Fragment key={m.label}>
            <div className="k">{m.label}</div>
            <div className="v">{m.value}</div>
          </Fragment>
        ))}
      </div>

      <p className="desc">{p.description}</p>

      {p.highlight ? (
        <p className="quote">&ldquo;{p.highlight}&rdquo;</p>
      ) : null}

      <div className="footer-row">
        <div className="stores">
          {p.links.map((l) => (
            <a
              key={l.label}
              className="store-btn"
              href={l.href}
              {...(l.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              aria-label={`${p.titlePlain} ${p.titleAccent} on ${l.label}`}
            >
              {l.icon === "github" ? (
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
              ) : null}
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
});
