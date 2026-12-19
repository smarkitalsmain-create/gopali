"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { CapabilityGroup } from "@/lib/types";
import { cn } from "@/lib/utilities";

/**
 * Split-screen capability explorer. Choose a group, then a capability
 * to reveal what it means and where I have practised it.
 */
export function CapabilityExplorer({ groups }: { groups: CapabilityGroup[] }) {
  const [groupIndex, setGroupIndex] = useState(0);
  const [itemIndex, setItemIndex] = useState(0);
  const reduce = useReducedMotion();
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const group = groups[groupIndex];
  const item = group.items[itemIndex] ?? group.items[0];

  function select(i: number) {
    setGroupIndex(i);
    setItemIndex(0);
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const last = groups.length - 1;
    let next = groupIndex;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = groupIndex === last ? 0 : groupIndex + 1;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = groupIndex === 0 ? last : groupIndex - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <div
        role="tablist"
        aria-label="Capability areas"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:col-span-5 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0"
      >
        {groups.map((g, i) => {
          const selected = i === groupIndex;
          return (
            <button
              key={g.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${g.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(i)}
              className={cn(
                "group relative flex shrink-0 items-baseline gap-4 border px-4 py-3 text-left transition-colors duration-300 lg:border-0 lg:border-b lg:px-0 lg:py-5",
                selected ? "border-navy lg:border-line-strong" : "border-line lg:border-line",
              )}
            >
              <span className={cn("font-serif text-sm italic", selected ? "text-navy" : "text-muted")}>{g.number}</span>
              <span className={cn("font-serif text-xl whitespace-nowrap transition-colors lg:text-[1.85rem] lg:leading-tight lg:whitespace-normal", selected ? "text-navy italic" : "text-ink group-hover:text-navy")}>
                {g.title}
              </span>
              {selected && (
                <motion.span
                  layoutId={`${baseId}-bar`}
                  aria-hidden
                  className="absolute bottom-[-1px] left-0 hidden h-px w-full bg-navy lg:block"
                  transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${group.id}`}
        className="lg:col-span-7"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={group.id}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-wrap items-center gap-3">
              <p className="display text-[5.5rem] leading-none text-brass" aria-hidden>{group.number}</p>
              {group.developing && (
                <p className="border border-navy/40 px-3 py-1 text-[0.6875rem] font-semibold tracking-[0.14em] text-navy uppercase">
                  Developing capability
                </p>
              )}
            </div>
            <h3 className="mt-2 font-serif text-[clamp(2rem,4vw,3rem)] leading-tight text-ink">{group.title}</h3>
            <p className="mt-4 max-w-xl font-serif text-xl leading-snug text-graphite italic">{group.summary}</p>
            <div className="mt-6 border-l border-navy pl-5">
              <p className="eyebrow text-navy">Practical exposure</p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{group.exposure}</p>
            </div>

            <p className="eyebrow mt-10 text-muted" id={`${baseId}-items-label`}>
              Select a capability
            </p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-labelledby={`${baseId}-items-label`}>
              {group.items.map((it, i) => {
                const active = it.name === item.name;
                return (
                  <li key={it.name}>
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => setItemIndex(i)}
                      className={cn(
                        "min-h-10 border px-3.5 py-2 text-left text-sm transition-colors duration-300",
                        active ? "border-navy bg-navy text-paper" : "border-line-strong bg-paper text-graphite hover:border-navy hover:text-navy",
                      )}
                    >
                      {it.name}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 min-h-28 bg-mist p-6" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={item.name}
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="font-serif text-2xl text-ink">{item.name}</p>
                  <p className="mt-2 leading-relaxed text-graphite">{item.description}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
