"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Thin reading progress bar pinned under the header. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-[var(--header-h)] z-40 h-0.5 origin-left bg-navy"
      style={{ scaleX }}
    />
  );
}
