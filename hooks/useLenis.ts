"use client";

import { createContext, useContext } from "react";
import type Lenis from "lenis";

export const LenisContext = createContext<Lenis | null>(null);

/** Access the shared Lenis instance (e.g. to `scrollTo` a section). */
export function useLenis(): Lenis | null {
  return useContext(LenisContext);
}
