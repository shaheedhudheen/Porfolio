import { CONTACT } from "./data";
import { Reveal } from "./reveal";
import { Em, SectionHeader } from "./ui";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 py-28 sm:py-40">
      <div className="mx-auto max-w-[1200px] px-6 text-center lg:px-10">
        <Reveal>
          <SectionHeader index="05" title="Contact" center />
        </Reveal>

        <Reveal delay={120}>
          <h2 className="mx-auto mt-10 max-w-[900px] text-[clamp(2.8rem,8vw,6.25rem)] font-bold leading-[1.0] tracking-[-0.035em] text-white">
            {CONTACT.headingPlain1} {CONTACT.headingPlain2}{" "}
            <Em>{CONTACT.headingAccent}</Em>
          </h2>
        </Reveal>

        <Reveal delay={240}>
          <a
            href={`mailto:${"shaheedhudheenpambalath@gmail.com"}`}
            className="mt-14 inline-block border-b border-white/30 pb-2 font-serif text-[clamp(1.35rem,3.6vw,2.75rem)] italic text-white transition-colors duration-200 hover:border-lime hover:text-lime"
          >
            shaheedhudheenpambalath@gmail.com
          </a>
        </Reveal>

        <Reveal delay={320}>
          <p className="mt-8 font-mono text-sm tracking-[0.3em] text-white/45">
            {CONTACT.location}
          </p>
        </Reveal>

        <Reveal delay={400}>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-3 gap-y-3 font-mono text-sm">
            {CONTACT.links.map((l, i) => (
              <span key={l.label} className="flex items-center gap-3">
                <a
                  href={l.href}
                  {...(l.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="text-white/55 transition-colors hover:text-lime"
                >
                  {l.label}
                </a>
                {i < CONTACT.links.length - 1 && (
                  <span className="text-white/25" aria-hidden>
                    ›
                  </span>
                )}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-3 px-6 py-8 font-mono text-xs text-white/35 sm:flex-row lg:px-10">
        <p>© 2026 ahammed shaheedhudheen</p>
        <p>
          kochi · india <span className="mx-2 text-white/20" aria-hidden>/</span>{" "}
          <span className="text-lime/70">open to work</span>
        </p>
      </div>
    </footer>
  );
}
