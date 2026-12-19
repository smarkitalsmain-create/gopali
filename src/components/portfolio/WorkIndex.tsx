"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utilities";

export interface WorkIndexItem {
  slug: string;
  number: string;
  title: string;
  category: string;
  industries: string[];
  standfirst: string;
}

/** Contents-page style index with industry filtering. */
export function WorkIndex({ items }: { items: WorkIndexItem[] }) {
  const reduce = useReducedMotion();
  const industries = Array.from(new Set(items.flatMap((i) => i.industries)));
  const [filter, setFilter] = useState("All");
  const visible = filter === "All" ? items : items.filter((i) => i.industries.includes(filter));

  return (
    <div>
      <div role="group" aria-label="Filter case studies by industry" className="flex flex-wrap gap-2">
        {["All", ...industries].map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={cn(
              "min-h-10 border px-4 text-xs font-semibold tracking-[0.12em] uppercase transition-colors",
              filter === f ? "border-navy bg-navy text-paper" : "border-line-strong text-graphite hover:border-navy hover:text-navy",
            )}
          >
            {f}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">Showing {visible.length} case studies.</p>

      <ol className="mt-12 border-t border-line-strong">
        <AnimatePresence initial={false}>
          {visible.map((s) => (
            <motion.li
              key={s.slug}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="border-b border-line"
            >
              <Link href={`/work/${s.slug}`} className="group grid gap-4 py-10 md:grid-cols-12 md:gap-8">
                <span className="display text-6xl text-brass transition-colors duration-500 group-hover:text-navy md:col-span-2 md:text-7xl">{s.number}</span>
                <span className="md:col-span-6">
                  <span className="eyebrow block text-navy">{s.category}</span>
                  <span className="mt-3 block font-serif text-[clamp(1.75rem,3.4vw,2.75rem)] leading-tight text-ink">
                    <span className="link-underline">{s.title}</span>
                  </span>
                </span>
                <span className="text-[0.9375rem] leading-relaxed text-muted md:col-span-4 md:pt-8">
                  {s.standfirst}
                  <span className="mt-4 block text-xs font-semibold tracking-[0.14em] text-graphite uppercase">
                    {s.industries.join(" · ")} <span aria-hidden className="ml-2 inline-block text-navy transition-transform duration-500 group-hover:translate-x-1">→</span>
                  </span>
                </span>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>
    </div>
  );
}
