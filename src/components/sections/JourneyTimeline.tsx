"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { cn } from "@/lib/utilities";
import type { TimelineCategory } from "@/lib/types";

export interface JourneyItem {
  id: string;
  date: string;
  title: string;
  detail?: string;
  category: TimelineCategory;
  year: string;
}

const filters: Array<"All" | TimelineCategory> = ["All", "Education", "Career", "Leadership", "Social Impact"];

/**
 * Interactive journey timeline. Natural page scrolling only, with a
 * progress line that fills as the reader moves through it.
 */
export function JourneyTimeline({ items, headingLevel = 2 }: { items: JourneyItem[]; headingLevel?: 2 | 3 }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  const available = useMemo(() => new Set(items.map((i) => i.category)), [items]);
  const visible = filter === "All" ? items : items.filter((i) => i.category === filter);
  const Heading = headingLevel === 2 ? "h3" : "h4";
  const years = Object.entries(
    visible.reduce<Record<string, JourneyItem[]>>((acc, item) => {
      (acc[item.year] ??= []).push(item);
      return acc;
    }, {}),
  ).sort(([a], [b]) => a.localeCompare(b));

  return (
    <div>
      <div role="group" aria-label="Filter timeline by category" className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const disabled = f !== "All" && !available.has(f as TimelineCategory);
          if (disabled) return null;
          const pressed = filter === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={pressed}
              onClick={() => setFilter(f)}
              className={cn(
                "min-h-10 border px-4 text-xs font-semibold tracking-[0.12em] uppercase transition-colors duration-300",
                pressed ? "border-navy bg-navy text-paper" : "border-line-strong text-graphite hover:border-navy hover:text-navy",
              )}
            >
              {f}
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "milestone" : "milestones"}
        {filter !== "All" ? ` in ${filter}` : ""}.
      </p>

      <ol ref={listRef} className="relative mt-14">
        <span aria-hidden className="absolute top-0 bottom-0 left-[5px] w-px bg-line md:left-[calc(25%-1px)]" />
        <motion.span
          aria-hidden
          className="absolute top-0 bottom-0 left-[5px] w-px origin-top bg-navy md:left-[calc(25%-1px)]"
          style={{ scaleY: reduce ? 1 : progress }}
        />
        <AnimatePresence initial={false}>
          {years.map(([year, entries]) => (
            <motion.li
              key={year}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative grid gap-4 pb-12 pl-10 md:grid-cols-4 md:gap-0 md:pl-0"
            >
              <span aria-hidden className="absolute top-3 left-0 size-[11px] border border-navy bg-paper md:left-[calc(25%-6px)]" />
              <p className="display text-[clamp(2.75rem,5vw,4.5rem)] leading-none text-navy italic md:pr-10 md:text-right">{year}</p>
              <ul className="grid gap-x-10 gap-y-8 md:col-span-3 md:grid-cols-2 md:pl-12">
                {entries.map((item) => (
                  <li key={item.id} className="border-t border-line pt-4">
                    <p className="font-serif text-lg text-navy italic">{item.date}</p>
                    <Heading className="mt-1 font-serif text-[1.6rem] leading-tight text-ink sm:text-[1.75rem]">{item.title}</Heading>
                    {item.detail && <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p>}
                    <p className="mt-3 text-[0.625rem] font-semibold tracking-[0.2em] text-muted uppercase">{item.category}</p>
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>
    </div>
  );
}
