"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, FolderCheck, MessagesSquare, PhoneCall, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { RotatingText } from "@/components/ui/RotatingText";
import { TextReveal } from "@/components/ui/TextReveal";
import { TiltPanel } from "@/components/ui/TiltPanel";
import { ScrollIndicator } from "@/components/sections/ScrollIndicator";
import { HeroBackdrop } from "@/components/sections/HeroBackdrop";
import { premiumEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

const trustPoints = [
  "Most courses need no coding background",
  "Weekday, weekend and online batches",
  "Full fee told upfront",
];

/** Job titles from the course data, cycled through under the headline. */
const roles = [
  "MERN Stack Developer",
  "Test Engineer",
  "Data Analyst",
  "DevOps Engineer",
  "UI/UX Designer",
];

/**
 * Floating cards overlaid on the hero photo, in a fixed position after they
 * enter — a continuous bob animation here read as janky rather than premium,
 * especially combined with the backdrop blur.
 */
const heroFloatingCards = [
  {
    icon: Users,
    value: "Small batches",
    label: "Your questions get answered",
    // Phones have room for two cards without covering a face.
    className: "hidden sm:flex sm:-left-6 sm:bottom-20",
  },
  {
    icon: MessagesSquare,
    value: "Mock interviews",
    label: "With honest feedback",
    className: "right-0 -top-4 sm:-right-6 sm:top-0",
  },
  {
    icon: FolderCheck,
    value: "Real projects",
    label: "Reviewed by your trainer",
    className: "bottom-8 right-2 sm:-bottom-6 sm:right-10",
  },
];

export function Hero() {
  return (
    <section className="on-dark bg-midnight relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-[var(--nav-height)]">
      <HeroBackdrop />

      <Container className="relative z-10 pb-20 pt-8 sm:pb-28 sm:pt-10 md:pb-32 md:pt-14">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: premiumEase }}
              className="inline-flex items-center gap-2.5 rounded-full border border-line bg-card px-4 py-1.5 text-xs font-medium text-mist backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-tick opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-500" />
              </span>
              IT Training &amp; Placement Institute, Chennai
            </motion.div>

            <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.25rem,6.5vw,5.25rem)] font-black leading-[0.98] tracking-[-0.025em] text-fg">
              <TextReveal as="span" immediate delay={0.15} text="Learn. Build." />{" "}
              <TextReveal
                as="span"
                immediate
                delay={0.35}
                text="Get Placed."
                highlight="Get Placed."
              />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5, ease: premiumEase }}
              className="mt-6 font-display text-xl font-extrabold text-fg sm:text-2xl"
            >
              Train to be a{" "}
              <RotatingText items={roles} className="text-accent" />
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6, ease: premiumEase }}
              className="mt-4 max-w-xl text-base leading-relaxed text-mist sm:text-lg"
            >
              Job-focused IT courses in Chennai and live online. Learn from trainers
              with industry experience, build projects you can show, and get
              interview support until you are hired.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.75, ease: premiumEase }}
              className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center"
            >
              <Button href="#enquire" size="lg">
                <PhoneCall className="h-4 w-4" aria-hidden />
                Get a call back
              </Button>
              <Button href="#course-finder" variant="secondary" size="lg">
                Find my course
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.95, ease: premiumEase }}
              className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2 text-sm text-soft sm:mt-11 sm:gap-y-3"
            >
              {trustPoints.map((point) => (
                <li key={point} className="flex items-center gap-2.5">
                  <span aria-hidden className="h-1 w-1 rounded-full bg-gold-500" />
                  {point}
                </li>
              ))}
            </motion.ul>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: premiumEase }}
            className="relative mx-auto w-full max-w-md pb-8 pt-4 sm:pb-10 lg:max-w-none lg:pt-0"
          >
            <div
              aria-hidden
              className="absolute -inset-10 -z-10 bg-[radial-gradient(closest-side,rgb(245_184_0/0.22),transparent)]"
            />

            <TiltPanel>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border-2 border-gold-500/70 bg-[linear-gradient(150deg,#1b4ed8,#0b1030_78%)] shadow-[var(--shadow-lift)] sm:rounded-[2.5rem]">
                <Image
                  src="/assets/Images/Students.webp"
                  alt="Three young people working together at a laptop"
                  fill
                  priority
                  sizes="(min-width: 1024px) 45vw, 90vw"
                  className="object-cover"
                />
              </div>
            </TiltPanel>

            {heroFloatingCards.map((card, index) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 16, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.6,
                  delay: 1.0 + index * 0.15,
                  ease: premiumEase,
                }}
                className={cn(
                  "absolute z-10 flex items-center gap-3 rounded-2xl border border-gold-500/50 bg-surface px-4 py-3 shadow-[var(--shadow-lift)] backdrop-blur-sm",
                  card.className,
                )}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tint text-accent">
                  <card.icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="font-display text-[0.95rem] font-extrabold leading-none text-fg">
                    {card.value}
                  </p>
                  <p className="mt-1 text-xs text-soft">{card.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>

      <ScrollIndicator />
    </section>
  );
}
