"use client";

import type { PointerEvent, ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface TiltPanelProps {
  children: ReactNode;
  className?: string;
}

const spring = { stiffness: 120, damping: 18, mass: 0.6 };

/** Leans a few degrees towards the mouse. Touch and reduced-motion users get a still panel. */
export function TiltPanel({ children, className }: TiltPanelProps) {
  const prefersReducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-5, 5]), spring);
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [4, -4]), spring);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - box.left) / box.width - 0.5);
    pointerY.set((event.clientY - box.top) / box.height - 0.5);
  };

  const handleLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div onPointerMove={handleMove} onPointerLeave={handleLeave} className={className}>
      <motion.div style={{ rotateX, rotateY, transformPerspective: 1100 }}>
        {children}
      </motion.div>
    </div>
  );
}
