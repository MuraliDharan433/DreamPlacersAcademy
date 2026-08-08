"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { premiumEase } from "@/lib/motion";

interface CountUpNumberProps {
  /** e.g. "500+", "1000+", "11" — non-numeric values (placeholders) render as-is. */
  value: string;
}

/**
 * Renders `value` immediately — correct for SSR, no-JS and crawlers, and
 * matches the server render so hydration never mismatches. Once mounted and
 * scrolled into view, briefly counts up from 0 as a visual flourish. A
 * timeout guarantees the real value lands even if the animation frame loop
 * never progresses (e.g. a tab that never becomes visible).
 */
export function CountUpNumber({ value }: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!isInView) return;

    const match = value.match(/^(\d+)(.*)$/);
    if (!match) return;

    const target = parseInt(match[1], 10);
    const suffix = match[2];
    setDisplay(`0${suffix}`);

    const controls = animate(0, target, {
      duration: 1.4,
      ease: premiumEase,
      onUpdate: (latest) => setDisplay(`${Math.round(latest)}${suffix}`),
    });
    const safetyTimeout = setTimeout(() => setDisplay(value), 2000);

    return () => {
      controls.stop();
      clearTimeout(safetyTimeout);
    };
  }, [isInView, value]);

  return <span ref={ref}>{display}</span>;
}
