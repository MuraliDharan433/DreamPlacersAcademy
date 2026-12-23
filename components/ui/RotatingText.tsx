"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { premiumEase } from "@/lib/motion";

interface RotatingTextProps {
  items: string[];
  className?: string;
}

/**
 * Cycles through `items` in place. An invisible copy of every item shares the
 * same grid cell, so the box is always as wide as the longest one and nothing
 * around it shifts. Holds still when the user prefers reduced motion.
 */
export function RotatingText({ items, className }: RotatingTextProps) {
  const [index, setIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = setInterval(
      () => setIndex((current) => (current + 1) % items.length),
      2400,
    );
    return () => clearInterval(timer);
  }, [items.length, prefersReducedMotion]);

  return (
    <span className={className}>
      <span className="sr-only">{items.join(", ")}</span>
      <span aria-hidden className="inline-grid align-baseline [clip-path:inset(-0.1em_0_-0.25em)]">
        {items.map((item) => (
          <span key={item} className="invisible col-start-1 row-start-1">
            {item}
          </span>
        ))}
        <AnimatePresence initial={false}>
          <motion.span
            key={items[index]}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.55, ease: premiumEase }}
            className="col-start-1 row-start-1"
          >
            {items[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}
