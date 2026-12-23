"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useLenis } from "@/hooks/useLenis";
import { useScrolledPast } from "@/hooks/useScrollPosition";
import { premiumEase } from "@/lib/motion";

/** Appears once the page has scrolled past the hero; scrolls smoothly back to top. */
export function ScrollToTopButton() {
  const visible = useScrolledPast(600);
  const lenis = useLenis();

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3, ease: premiumEase }}
          whileHover={{ y: -3 }}
          className="fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] left-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-ink shadow-[var(--shadow-lift)] transition-colors hover:border-brand-600 hover:text-brand-600 md:bottom-8 md:left-8"
        >
          <ArrowUp className="h-5 w-5" aria-hidden />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
