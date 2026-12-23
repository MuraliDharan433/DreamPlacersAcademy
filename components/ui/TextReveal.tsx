"use client";

import { createElement } from "react";
import { cn, splitWords } from "@/lib/utils";
import { gsap, useGsapContext } from "@/hooks/useGsap";

interface TextRevealProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  /** Animate on mount instead of waiting for the element to scroll into view. */
  immediate?: boolean;
}

/**
 * Word-by-word masked reveal driven by GSAP. Words are wrapped in
 * overflow-hidden spans so they slide up from behind a clean edge.
 * The full string stays on an aria-label so screen readers read it normally.
 */
export function TextReveal({
  text,
  className,
  as = "h2",
  delay = 0,
  immediate = false,
}: TextRevealProps) {
  const scope = useGsapContext<HTMLElement>(
    (_ctx, element) => {
      const words = element.querySelectorAll<HTMLElement>("[data-word]");

      gsap.fromTo(
        words,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          delay,
          ease: "power3.out",
          stagger: 0.055,
          scrollTrigger: immediate
            ? undefined
            : { trigger: element, start: "top 85%", once: true },
        },
      );
    },
    [text, immediate, delay],
  );

  const words = splitWords(text);

  return createElement(
    as,
    {
      ref: scope,
      className: cn("[text-wrap:balance]", className),
      "aria-label": text,
    },
    words.flatMap((word, index) => [
      // A real space, not a margin: search engines read the raw text.
      index > 0 ? " " : null,
      createElement(
        "span",
        {
          key: `${word}-${index}`,
          "aria-hidden": true,
          className:
            "inline-block overflow-hidden pb-[0.12em] align-bottom",
        },
        createElement("span", { "data-word": true, className: "inline-block" }, word),
      ),
    ]),
  );
}
