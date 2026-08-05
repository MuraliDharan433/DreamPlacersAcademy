"use client";

import { gsap, useGsapContext } from "@/hooks/useGsap";

/**
 * Hero background: a dotted grid with two very soft brand-tinted auras that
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
      <div className="grid-lines-light absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div
        data-aura
        className="absolute -left-24 top-[-10%] h-[38rem] w-[38rem] rounded-full bg-brand-600/12 blur-[120px]"
      />
      <div
        data-aura
        className="absolute -right-32 top-[15%] h-[34rem] w-[34rem] rounded-full bg-brand-300/20 blur-[130px]"
      />

      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-white" />
    </div>
  );
}
