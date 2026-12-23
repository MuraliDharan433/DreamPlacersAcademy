"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Thin reading-progress line along the top edge of the page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[55] h-[3px] origin-left bg-gradient-to-r from-brand-600 to-cyan-accent"
    />
  );
}
