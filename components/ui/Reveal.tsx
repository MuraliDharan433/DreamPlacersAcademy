"use client";

import { motion } from "framer-motion";
import type { ElementType, ReactNode } from "react";
import { inViewOnce, premiumEase } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: ElementType;
}

/**
 * The single reveal primitive used across the site. Keeping one implementation
 * means every section enters with identical timing and easing.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  as = "div",
}: RevealProps) {
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inViewOnce}
      transition={{ duration: 0.65, delay, ease: premiumEase }}
    >
      {children}
    </MotionTag>
  );
}
