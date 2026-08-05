"use client";

import { useLayoutEffect, useRef, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

type GsapCallback = (context: gsap.Context, scope: HTMLElement) => void;

/**
 * Runs GSAP work inside a `gsap.context` scoped to the returned ref, so every
 * tween and ScrollTrigger is reverted automatically on unmount. Skipped
 * entirely when the user prefers reduced motion — content stays visible
 * because reveal targets are opacity-1 by default in that case.
 */
export function useGsapContext<T extends HTMLElement = HTMLDivElement>(
  callback: GsapCallback,
  deps: unknown[] = [],
): RefObject<T | null> {
  const scope = useRef<T>(null);
  const prefersReducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const element = scope.current;
    if (!element || prefersReducedMotion) return;

    const ctx = gsap.context((self) => callback(self, element), element);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReducedMotion, ...deps]);

  return scope;
}
