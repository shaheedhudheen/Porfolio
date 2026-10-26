import { PROJECTS, type Project } from "./data";
import { Reveal } from "./reveal";
import { Em, Pill, SectionHeader } from "./ui";

function ProjectCard({ p, wide = false }: { p: Project; wide?: boolean }) {
  return (
    <article
      className={`group flex flex-col border border-white/10 bg-card p-7 transition-colors duration-300 hover:border-lime/40 sm:p-9 ${
        wide ? "lg:col-span-2" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        {p.mostRecent ? (
          <span className="font-mono text-sm text-white/30">
            {p.index}{" "}
            <span className="text-white/50">— Most recent</span>
          </span>
        ) : (
          <span className="font-mono text-sm text-white/30">{p.index}</span>
        )}
        <span className="rounded-full border border-lime/60 px-4 py-1.5 font-mono text-xs text-lime">
          {p.badge}
        </span>
      </div>

      <h3
        className={`mt-8 font-bold tracking-[-0.02em] text-white ${
          wide ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl"
        }`}
      >
        {p.titlePlain} <Em>{p.titleAccent}</Em>
      </h3>
      <p className="mt-2.5 font-mono text-xs uppercase tracking-[0.2em] text-white/40">
        {p.category}
      </p>

      <div className="mt-7 border-y border-dashed border-white/10">
        {p.meta.map((m) => (
          <div
            key={m.label}
            className="grid grid-cols-[96px_1fr] gap-4 border-b border-dashed border-white/10 py-3 last:border-b-0 sm:grid-cols-[120px_1fr]"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/35">
              {m.label}
            </span>
            <span className="text-[15px] text-white/85">{m.value}</span>
          </div>
        ))}
      </div>

      <p className="mt-6 text-[15px] leading-relaxed text-white/60">
        {p.description}
      </p>

      <blockquote className="mt-6 border-l-2 border-lime pl-4 font-serif text-[17px] italic leading-relaxed text-white/70">
        &ldquo;{p.highlight}&rdquo;
      </blockquote>

      <div className="mt-auto flex flex-wrap gap-3 pt-8">
        {p.links.map((l) => (
          <Pill key={l.label} href={l.href} external={l.external} small>
            {l.label}
          </Pill>
        ))}
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <Reveal>
          <SectionHeader index="02" title="Selected projects" />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-7">
          {PROJECTS.map((p, i) => (
            <Reveal
              key={p.index}
              delay={i * 120}
              className={p.wide ? "lg:col-span-2" : ""}
            >
              <ProjectCard p={p} wide={p.wide} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
