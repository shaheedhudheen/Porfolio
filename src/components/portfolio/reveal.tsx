"use client";

import { memo, type ReactNode } from "react";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

interface RevealSectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Portfolio section container that reveals itself once when scrolled into view,
 * matching the `.reveal` / `.reveal.in` transition of the reference site.
 */
export const RevealSection = memo(function RevealSection({
  id,
  className,
  children,
}: RevealSectionProps) {
  const { ref, visible } = useReveal(0.12);

  return (
    <section
      ref={ref}
      id={id}
      className={cn("portfolio-section reveal", visible && "in", className)}
    >
      {children}
    </section>
  );
});
