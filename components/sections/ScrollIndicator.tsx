"use client";

import { motion } from "framer-motion";
import { premiumEase } from "@/lib/motion";

export function ScrollIndicator() {
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.3, duration: 0.6, ease: premiumEase }}
      /* Hidden on small screens, where the hero already fills the viewport. */
      className="absolute inset-x-0 bottom-8 z-10 hidden flex-col items-center gap-3 sm:flex"
    >
      <span className="text-[0.65rem] uppercase tracking-[0.28em] text-slate-400">
        Scroll
      </span>
      <span className="relative h-12 w-px overflow-hidden bg-slate-200">
        <motion.span
          className="absolute inset-x-0 top-0 h-5 bg-brand-600"
          animate={{ y: ["-100%", "240%"] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </span>
    </motion.div>
  );
}
