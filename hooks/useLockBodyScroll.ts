"use client";

import { useEffect } from "react";
import { useLenis } from "@/hooks/useLenis";

/**
 * Freezes page scroll while an overlay is open. Lenis owns scrolling, so it
 * must be stopped as well as the body being locked.
 */
export function useLockBodyScroll(locked: boolean): void {
  const lenis = useLenis();

  useEffect(() => {
    if (!locked) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();

    return () => {
      document.body.style.overflow = previous;
      lenis?.start();
    };
  }, [locked, lenis]);
}
