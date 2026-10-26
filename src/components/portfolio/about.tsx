import { ABOUT } from "./data";
import { Reveal } from "./reveal";
import { Em, RichText, SectionHeader } from "./ui";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <Reveal>
          <SectionHeader index="01" title="About" />
        </Reveal>

        <div className="mt-12 grid gap-14 lg:mt-16 lg:grid-cols-[360px_1fr] lg:gap-20">
          {/* facts column */}
          <Reveal delay={120}>
            <dl className="font-mono text-sm">
              {ABOUT.facts.map((f) => (
                <div
                  key={f.label}
                  className="flex items-baseline justify-between gap-4 border-b border-dashed border-white/15 py-3.5"
                >
                  <dt className="text-white/40">{f.label}</dt>
                  <dd
                    className={`text-right ${
                      f.accent ? "font-medium text-lime" : "text-white/85"
                    }`}
                  >
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* narrative column */}
          <div>
            <Reveal delay={200}>
              <h2 className="text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl">
                {ABOUT.headingPlain1} <Em>{ABOUT.headingAccent}</Em>{" "}
                {ABOUT.headingPlain2}
              </h2>
            </Reveal>

            <Reveal delay={300}>
              <div className="mt-10 space-y-6 text-[15px] leading-relaxed text-white/60 sm:text-base">
                {ABOUT.paragraphs.map((p, i) => (
                  <p key={i}>
                    <RichText parts={p} />
                  </p>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
