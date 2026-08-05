"use client";

import { useMediaQuery } from "@/hooks/useMediaQuery";

/** True when the OS is set to reduce motion. Defaults to false during SSR. */
export function useReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}
