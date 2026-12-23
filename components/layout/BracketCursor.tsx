"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const glide = { stiffness: 420, damping: 34, mass: 0.6 };
/** Distance from the pointer to each bracket when nothing is hovered. */
const FREE_GAP = 20;
/** Space left between a hovered element and the brackets around it. */
const SNAP_GAP = 13;

/**
 * A pair of code brackets that glide beside the mouse and close around
 * whatever link or button it is over, like a tag being written around it.
 *
 * The real cursor stays visible, so this is decoration and never the only cue.
 * Not rendered on touch screens or when the user prefers reduced motion.
 */
export function BracketCursor() {
  const enabled = useMediaQuery(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  );

  return enabled ? <Brackets /> : null;
}

function Brackets() {
  const left = useSpring(0, glide);
  const right = useSpring(0, glide);
  const y = useSpring(0, glide);
  const scale = useSpring(1, glide);
  const opacity = useMotionValue(0);
  const color = useMotionValue("var(--color-brand-600)");

  useEffect(() => {
    let pointerX = 0;
    let pointerY = 0;
    let pressed = false;
    let frame = 0;

    const place = (element: Element | null, jump = false) => {
      const target = element?.closest("a, button");
      const box = target?.getBoundingClientRect();
      const snapped = box && box.width <= 520 && box.height <= 140;
      const squeeze = pressed ? 6 : 0;

      const next = snapped
        ? {
            left: box.left - SNAP_GAP + squeeze,
            right: box.right + SNAP_GAP - squeeze,
            y: box.top + box.height / 2,
            scale: Math.min(1.7, Math.max(1.1, box.height / 30)),
          }
        : {
            left: pointerX - FREE_GAP + squeeze,
            right: pointerX + FREE_GAP - squeeze,
            y: pointerY,
            scale: 1,
          };

      if (jump) {
        left.jump(next.left);
        right.jump(next.right);
        y.jump(next.y);
      } else {
        left.set(next.left);
        right.set(next.right);
        y.set(next.y);
      }
      scale.set(next.scale);

      const surface = element?.closest(".bg-white, .bg-slate-50, .bg-navy");
      color.set(
        surface?.classList.contains("bg-navy")
          ? "var(--color-cyan-accent)"
          : "var(--color-brand-600)",
      );
      // Out of the way while someone is typing.
      opacity.set(element?.closest("input, textarea, select, iframe") ? 0 : 1);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      place(event.target as Element, opacity.get() === 0);
    };
    // Content moves under a still pointer while scrolling, so look again.
    const onScroll = () => {
      if (frame || opacity.get() === 0) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        place(document.elementFromPoint(pointerX, pointerY));
      });
    };
    const onPress = (event: PointerEvent) => {
      pressed = event.type === "pointerdown";
      if (opacity.get() === 1) place(event.target as Element);
    };
    const hide = () => opacity.set(0);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", onPress);
    window.addEventListener("pointerup", onPress);
    document.documentElement.addEventListener("mouseleave", hide);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", onPress);
      window.removeEventListener("pointerup", onPress);
      document.documentElement.removeEventListener("mouseleave", hide);
    };
  }, [left, right, y, scale, opacity, color]);

  const bracketClass =
    "pointer-events-none fixed left-0 top-0 z-[70] font-mono text-2xl font-bold leading-none";

  return (
    <div aria-hidden data-bracket-cursor>
      <motion.span style={{ x: left, y, scale, opacity, color, originX: 0, originY: 0 }} className={bracketClass}>
        <span className="block -translate-x-1/2 -translate-y-1/2">&lt;</span>
      </motion.span>
      <motion.span style={{ x: right, y, scale, opacity, color, originX: 0, originY: 0 }} className={bracketClass}>
        <span className="block -translate-x-1/2 -translate-y-1/2">&gt;</span>
      </motion.span>
    </div>
  );
}
