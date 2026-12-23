"use client";

import { motion } from "framer-motion";
import { premiumEase } from "@/lib/motion";

const side = {
  hidden: (from: number) => ({ opacity: 0, x: from }),
  shown: { opacity: 1, x: 0 },
};

/** Oversized code tag that opens as the page loads. Echoes the bracket cursor. */
export function BracketMark() {
  return (
    <motion.div
      aria-hidden
      initial="hidden"
      animate="shown"
      transition={{ duration: 1, ease: premiumEase, delay: 0.15 }}
      className="pointer-events-none flex select-none items-center font-mono text-[13rem] font-bold leading-none text-brand-200"
    >
      <motion.span variants={side} custom={70}>&lt;</motion.span>
      <motion.span variants={side} custom={0} className="-mx-10 text-brand-600">/</motion.span>
      <motion.span variants={side} custom={-70}>&gt;</motion.span>
    </motion.div>
  );
}
