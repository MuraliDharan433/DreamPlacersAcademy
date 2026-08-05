import type { Transition, Variants } from "framer-motion";

/** Shared easing so Framer and GSAP animations feel like one system. */
export const premiumEase = [0.22, 1, 0.36, 1] as const;

export const baseTransition: Transition = {
  duration: 0.6,
  ease: premiumEase,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: baseTransition },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: baseTransition },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: baseTransition },
};

/** Viewport config used by every scroll-triggered Framer animation. */
export const inViewOnce = { once: true, amount: 0.25 } as const;
