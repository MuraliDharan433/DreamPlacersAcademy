"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { TextReveal } from "@/components/ui/TextReveal";
import { ScrollIndicator } from "@/components/sections/ScrollIndicator";
import { premiumEase } from "@/lib/motion";
import { whatsappEnquiryHref } from "@/lib/utils";
import { gsap, useGsapContext } from "@/hooks/useGsap";

export function Hero() {
  // Slow parallax drift on the background while the hero scrolls away.
  const scope = useGsapContext<HTMLDivElement>((_ctx, element) => {
    gsap.to(element, {
      yPercent: 10,
      scale: 1.06,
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
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-navy pt-[var(--nav-height)]">
      <div ref={scope} aria-hidden className="absolute inset-0 -z-10">
        <Image
          src="/assets/Images/background/Hero Page Background.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Matches the old site's 120deg navy wash so text contrast is guaranteed. */}
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(10,25,47,0.94),rgba(10,25,47,0.80))]" />
        <div className="grid-lines absolute inset-0 opacity-40" />
      </div>

      <Container className="relative z-10 max-w-5xl pb-28 pt-10 md:pb-32 md:pt-14">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: premiumEase }}
          className="inline-flex items-center gap-2.5 rounded-full border border-cyan-accent/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-cyan-accent"
        >
          <span className="relative flex h-2 w-2" aria-hidden>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-accent" />
          </span>
          IT Training &amp; Placement Institute, Chennai
        </motion.div>

        <h1 className="mt-7 max-w-4xl text-[clamp(2.25rem,6vw,4.5rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-white">
          <TextReveal
            as="span"
            immediate
            delay={0.15}
            text="Learn. Build."
            className="block"
          />
          <TextReveal
            as="span"
            immediate
            delay={0.35}
            text="Get Placed"
            className="block text-cyan-accent"
          />
          <TextReveal
            as="span"
            immediate
            delay={0.5}
            text="with Dream Placers Academy"
            className="block"
          />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease: premiumEase }}
          className="mt-7 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg"
        >
          Learn the latest IT technologies from industry experts, gain hands-on
          experience through real-time projects, and get placed in top companies
          with dedicated career support.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85, ease: premiumEase }}
          className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <Button href={whatsappEnquiryHref} size="lg">
            <MessageCircle className="h-4 w-4" aria-hidden />
            Let&apos;s Start
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Button>
          <Button href="/courses" variant="inverse" size="lg">
            Explore Courses
          </Button>
        </motion.div>
      </Container>

      <ScrollIndicator />
    </section>
  );
}
