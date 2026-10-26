import { STACK } from "./data";
import { Reveal } from "./reveal";
import { SectionHeader } from "./ui";

export function Stack() {
  return (
    <section id="stack" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <Reveal>
          <SectionHeader index="03" title="Stack" />
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-12 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {STACK.map((cat) => (
              <div key={cat.label} className="bg-[#0d0d0d] p-7 sm:p-8">
                <div className="flex items-center gap-2.5">
                  <span
                    className="inline-block h-1.5 w-1.5 rounded-full bg-lime"
                    aria-hidden
                  />
                  <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
                    {cat.label}
                  </h3>
                </div>
                <ul className="mt-6 space-y-3">
                  {cat.items.map((item) => (
                    <li key={item} className="text-[15px] text-white/85">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {/* two empty grid cells, echoing the blueprint aesthetic */}
            <div className="hidden bg-white/[0.015] lg:block" aria-hidden />
            <div className="hidden bg-white/[0.015] lg:block" aria-hidden />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
