"use client";

import { useEffect, useState } from "react";
import { NAV_LINKS, SITE } from "./data";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="Primary"
      className={scrolled ? "site-nav scrolled" : "site-nav"}
    >
      <a href="#top" className="logo">
        <span className="dot" aria-hidden />
        {SITE.domain}
      </a>
      <div className="links">
        {NAV_LINKS.map((l) => (
          <a key={l.label} href={l.href}>
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
