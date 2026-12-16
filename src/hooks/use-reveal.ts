"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Tracks whether a section has scrolled into the viewport (threshold 0.12,
 * matching the reference IntersectionObserver).
 */
export function useReveal(
  threshold = 0.12
): { ref: React.RefObject<HTMLElement | null>; visible: boolean } {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}
