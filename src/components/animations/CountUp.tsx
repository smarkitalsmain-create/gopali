"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

interface CountUpProps {
  to: number;
  decimals?: number;
  suffix?: string;
  padTo?: number;
}

/** Selective number animation. Renders the final value on the server. */
export function CountUp({ to, decimals = 0, suffix = "", padTo = 0 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const format = (n: number) => n.toFixed(decimals).padStart(padTo, "0") + suffix;
  const [display, setDisplay] = useState(format(to));

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(format(v)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, to]);

  return (
    <span ref={ref} aria-label={format(to)}>
      <span aria-hidden>{display}</span>
    </span>
  );
}
