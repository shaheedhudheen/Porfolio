import { NAV_LINKS, SITE } from "./data";

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0a0a0a]/85 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[60px] max-w-[1200px] items-center justify-between px-6 lg:px-10"
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 font-mono text-sm font-medium text-white transition-colors hover:text-lime"
        >
          <span
            className="dot-pulse inline-block h-2 w-2 rounded-full bg-lime"
            aria-hidden
          />
          {SITE.domain}
        </a>

        <div className="hidden items-center gap-7 sm:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="font-mono text-[13px] text-white/55 transition-colors hover:text-lime"
            >
              <span className="text-white/30" aria-hidden>{"//"}</span>{" "}
              {l.label}
            </a>
          ))}
        </div>

        {/* compact link for small screens */}
        <a
          href="#contact"
          className="font-mono text-[13px] text-white/55 transition-colors hover:text-lime sm:hidden"
        >
          <span className="text-white/30" aria-hidden>{"//"}</span>{" "}
          contact
        </a>
      </nav>
    </header>
  );
}
