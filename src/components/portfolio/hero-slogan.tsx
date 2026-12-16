"use client";

import { useEffect, useState } from "react";
import type { Slogan } from "./types";

interface HeroSloganProps {
  slogans: Slogan[];
  intervalMs?: number;
}

const EXIT_MS = 320;

/**
 * Cycles through hero slogans with a masked vertical slide-up transition,
 * preserving layout height via an invisible longest-line sizer.
 */
export function HeroSlogan({ slogans, intervalMs = 3400 }: HeroSloganProps) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"initial" | "entering" | "exiting">("initial");

  useEffect(() => {
    if (slogans.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let exitTimer: number | undefined;

    const cycleTimer = window.setInterval(() => {
      setPhase("exiting");
      exitTimer = window.setTimeout(() => {
        setIndex((prev) => (prev + 1) % slogans.length);
        setPhase("entering");
      }, EXIT_MS);
    }, intervalMs);

    return () => {
      window.clearInterval(cycleTimer);
      if (exitTimer !== undefined) window.clearTimeout(exitTimer);
    };
  }, [slogans.length, intervalMs]);

  const current = slogans[index];
  const longest = slogans.reduce((a, b) =>
    `${a.plain1} ${a.accent} ${a.plain2}`.length >=
    `${b.plain1} ${b.accent} ${b.plain2}`.length
      ? a
      : b
  );

  return (
    <span className="line slogan-stage">
      <span className="slogan-sizer" aria-hidden>
        {longest.plain1} <em>{longest.accent}</em> {longest.plain2}
      </span>
      <span key={index} className={`slogan-text ${phase}`}>
        {current.plain1} <em>{current.accent}</em> {current.plain2}
      </span>
    </span>
  );
}
