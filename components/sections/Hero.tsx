"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { TextReveal } from "@/components/ui/TextReveal";
import { ScrollIndicator } from "@/components/sections/ScrollIndicator";
import { HeroBackdrop } from "@/components/sections/HeroBackdrop";
import { premiumEase } from "@/lib/motion";
import { whatsappEnquiryHref } from "@/lib/utils";

const trustPoints = [
  "Industry-expert trainers",
  "Real-time projects",
  "Dedicated placement support",
];

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-white pt-[var(--nav-height)]">
      <HeroBackdrop />

      <Container className="relative z-10 pb-16 pt-8 sm:pb-28 sm:pt-10 md:pb-32 md:pt-14">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: premiumEase }}
          className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white/70 px-4 py-1.5 text-xs font-medium text-slate-600 backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2" aria-hidden>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          IT Training &amp; Placement Institute, Chennai
        </motion.div>

        <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.25rem,6.5vw,5.25rem)] font-semibold leading-[1] tracking-[-0.04em] text-ink">
          <TextReveal as="span" immediate delay={0.15} text="Learn. Build." />
          <TextReveal
            as="span"
            immediate
            delay={0.35}
            text="Get Placed."
            className="text-brand-600"
          />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6, ease: premiumEase }}
          className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:mt-6 sm:text-lg md:text-xl"
        >
          Learn the latest IT technologies from industry experts, gain hands-on
          experience through real-time projects, and get placed in top companies
          with dedicated career support.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75, ease: premiumEase }}
          className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center"
        >
          <Button href={whatsappEnquiryHref} size="lg">
            <MessageCircle className="h-4 w-4" aria-hidden />
            Let&apos;s Start
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Button>
          <Button href="/courses" variant="secondary" size="lg">
            Explore Courses
          </Button>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.95, ease: premiumEase }}
          className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2 text-sm text-slate-500 sm:mt-11 sm:gap-y-3"
        >
          {trustPoints.map((point) => (
            <li key={point} className="flex items-center gap-2.5">
              <span aria-hidden className="h-1 w-1 rounded-full bg-brand-600" />
              {point}
            </li>
          ))}
        </motion.ul>
      </Container>

      <ScrollIndicator />
    </section>
  );
}
