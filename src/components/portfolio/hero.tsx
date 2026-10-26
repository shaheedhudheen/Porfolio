import { HERO } from "./data";
import { Reveal } from "./reveal";
import { Em, Pill, RichText } from "./ui";

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen flex-col">
      <div className="mx-auto w-full max-w-[1200px] flex-1 px-6 pt-36 sm:pt-44 lg:px-10">
        <Reveal>
          <p className="font-mono text-xs text-white/50 sm:text-sm">
            {HERO.eyebrow}
            <span className="cursor-block" aria-hidden />
          </p>
        </Reveal>

        <Reveal delay={120}>
          <h1 className="mt-6 text-[clamp(2.55rem,6.6vw,6rem)] font-bold leading-[0.98] tracking-[-0.035em] text-white">
            {HERO.titlePlain1} {HERO.titlePlain2} <Em>{HERO.titleAccent}</Em>{" "}
            {HERO.titlePlain3}
          </h1>
        </Reveal>

        <Reveal delay={240}>
          <p className="mt-8 max-w-[640px] text-base leading-relaxed text-white/60 sm:text-lg">
            <RichText parts={HERO.paragraph} />
          </p>
        </Reveal>

        <Reveal delay={360}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Pill href="#projects" variant="lime">
              See the projects →
            </Pill>
            <Pill href="#contact">Get in touch</Pill>
            <Pill href="https://github.com/shaheedhudheen" external>
              GitHub ↗
            </Pill>
          </div>
        </Reveal>
      </div>

      {/* stat bar */}
      <Reveal delay={200} className="mt-20 sm:mt-24">
        <div className="border-y border-white/10">
          <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-px bg-white/10 px-0 lg:grid-cols-4">
            {HERO.stats.map((s) => (
              <div key={s.label} className="bg-[#0a0a0a] px-6 py-6 lg:px-10">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35 sm:text-[11px]">
                  {s.label}
                </p>
                <p className="mt-2.5 text-lg font-semibold text-white sm:text-xl">
                  {s.value}
                  {s.accent ? <Em>{s.accent}</Em> : null}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
