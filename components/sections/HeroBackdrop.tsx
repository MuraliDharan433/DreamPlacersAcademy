"use client";

import { gsap, useGsapContext } from "@/hooks/useGsap";

/**
 * Hero background: a dotted grid with the brand glows, blue top right and gold bottom left, that
 * drift slowly and parallax on scroll. Pure CSS shapes — no images, no canvas,
 * and only `transform`/`opacity` animate, so it stays off the main thread.
 */
export function HeroBackdrop() {
  const scope = useGsapContext<HTMLDivElement>((_ctx, element) => {
    const auras = element.querySelectorAll<HTMLElement>("[data-aura]");

    auras.forEach((aura, index) => {
      gsap.to(aura, {
        xPercent: index === 0 ? 8 : -10,
        yPercent: index === 0 ? -6 : 8,
        duration: 14 + index * 4,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    });

    gsap.to(element, {
      yPercent: 12,
      ease: "none",
      scrollTrigger: {
        trigger: element.parentElement,
        start: "top top",
        end: "bottom top",
        scrub: 0.6,
      },
    });
  });

  return (
    <div ref={scope} aria-hidden className="pointer-events-none absolute inset-0">
      <div className="grid-lines absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div
        data-aura
        className="absolute -left-52 bottom-[-20%] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(closest-side,rgb(245_184_0/0.16),transparent)]"
      />
      <div
        data-aura
        className="absolute -right-40 top-[-18%] h-[46rem] w-[46rem] rounded-full bg-[radial-gradient(closest-side,rgb(27_78_216/0.65),transparent)]"
      />

      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-midnight" />
    </div>
  );
}
