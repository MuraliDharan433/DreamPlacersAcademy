"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { inViewOnce, premiumEase } from "@/lib/motion";

interface MotionCardProps {
  children: ReactNode;
  className?: string;
  index?: number;
  /** Disables the hover lift for cards that sit inside a link or carousel. */
  interactive?: boolean;
}

/**
 * Shared card shell: staggered entrance based on `index`, plus a restrained
 * hover lift. Only transform and shadow animate, so it stays compositor-only.
 */
export function MotionCard({
  children,
  className,
  index = 0,
  interactive = true,
}: MotionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inViewOnce}
      transition={{
        duration: 0.6,
        delay: Math.min(index * 0.07, 0.35),
        ease: premiumEase,
      }}
      whileHover={interactive ? { y: -6 } : undefined}
      className={cn(
        "group relative h-full rounded-3xl transition-shadow duration-500",
        interactive && "hover:shadow-[var(--shadow-lift)]",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
