import { EDUCATION, EXPERIENCE } from "./data";
import { Reveal } from "./reveal";
import { SectionHeader } from "./ui";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <Reveal>
          <SectionHeader index="04" title="Experience" />
        </Reveal>

        <div className="mt-12 border-t border-dashed border-white/15">
          {EXPERIENCE.map((e, i) => (
            <Reveal key={e.role} delay={i * 120}>
              <div className="grid gap-5 border-b border-dashed border-white/15 py-10 md:grid-cols-[190px_1fr] md:gap-10">
                <p className="font-mono text-sm text-white/45">{e.period}</p>
                <div>
                  <h3 className="text-2xl font-bold tracking-[-0.01em] text-white">
                    {e.role}
                  </h3>
                  <p className="mt-1.5 font-mono text-sm text-lime/90">
                    {e.company}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {e.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex gap-3 text-[15px] leading-relaxed text-white/60"
                      >
                        <span className="mt-[2px] shrink-0 text-lime" aria-hidden>
                          –
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* education */}
        <Reveal delay={120}>
          <div className="grid gap-5 pt-10 md:grid-cols-[190px_1fr] md:gap-10">
            <p className="font-mono text-sm uppercase tracking-[0.18em] text-white/35">
              {EDUCATION.label}
            </p>
            <div>
              <h3 className="text-xl font-bold tracking-[-0.01em] text-white sm:text-2xl">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1.5 text-[15px] text-white/55">
                {EDUCATION.school}
              </p>
              <p className="mt-2 font-mono text-sm text-lime/90">
                {EDUCATION.detail}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
