"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utilities";

export interface ExplorerIdentity {
  id: string;
  number: string;
  name: string;
  short: string;
  intro: string;
  highlights: string[];
  accent: string;
  cta: { label: string; href: string };
  image: {
    src: string;
    alt: string;
    available: boolean;
    label: string;
    caption?: string;
  };
}

/**
 * "The different sides of me": an accessible tabbed explorer.
 * Arrow keys, Home and End move between identities; clicking or tapping selects.
 */
export function IdentityExplorer({ identities, showImages = false }: { identities: ExplorerIdentity[]; showImages?: boolean }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const active = identities[index];

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const last = identities.length - 1;
    let next = index;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setIndex(next);
    tabRefs.current[next]?.focus();
  }

  const fade = reduce
    ? { initial: { opacity: 1 }, animate: { opacity: 1 }, exit: { opacity: 1 } }
    : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -10 } };

  return (
    <motion.section
      aria-labelledby={`${baseId}-title`}
      className="on-dark relative overflow-hidden py-24 text-paper sm:py-32"
      animate={{ backgroundColor: active.accent }}
      initial={false}
      transition={{ duration: reduce ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
      style={{ backgroundColor: identities[0].accent }}
    >
      <div className="container-editorial relative">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow flex items-center gap-4 text-brass">
              <span className="font-serif text-base font-normal tracking-normal normal-case italic">03</span>
              <span className="h-px w-8 bg-brass/50" aria-hidden />
              <span>How I work</span>
            </p>
            <h2 id={`${baseId}-title`} className="display mt-6 text-[clamp(2.6rem,6vw,5.25rem)]">
              Four ways I <em className="text-brass">add value.</em>
            </h2>
          </div>
          <p className="max-w-xs text-sm text-paper/75">Select a strength to see where it shows up in my work.</p>
        </div>

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          <div
            role="tablist"
            aria-label="Professional strengths"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:col-span-4 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {identities.map((idt, i) => {
              const selected = i === index;
              return (
                <button
                  key={idt.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  type="button"
                  id={`${baseId}-tab-${idt.id}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setIndex(i)}
                  className={cn(
                    "group relative shrink-0 snap-start border px-4 py-3 text-left transition-colors duration-500 lg:border-0 lg:border-t lg:px-0 lg:py-5",
                    selected ? "border-brass/70 lg:border-brass/40" : "border-paper/15 lg:border-paper/15",
                  )}
                >
                  <span className="flex items-baseline gap-4">
                    <span className={cn("font-serif text-sm italic transition-colors", selected ? "text-brass" : "text-paper/60")}>{idt.number}</span>
                    <span className={cn("font-serif text-2xl whitespace-nowrap transition-colors lg:text-[2rem]", selected ? "text-paper italic" : "text-paper/70 group-hover:text-paper")}>
                      {idt.name}
                    </span>
                  </span>
                  <span className={cn("mt-1 hidden pl-9 text-sm transition-colors lg:block", selected ? "text-paper/85" : "text-paper/55")}>{idt.short}</span>
                  {selected && (
                    <motion.span
                      layoutId={`${baseId}-indicator`}
                      aria-hidden
                      className="absolute top-0 left-0 hidden h-px w-full bg-brass lg:block"
                      transition={{ duration: reduce ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${active.id}`}
            tabIndex={0}
            className={cn("grid gap-8 lg:col-span-8 lg:gap-10", showImages && "sm:grid-cols-2")}
          >
            {showImages && (
            <div className="relative aspect-[4/5] overflow-hidden sm:order-2">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.div
                  key={active.id}
                  className="absolute inset-0"
                  initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image src={active.image.src} alt={active.image.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw" className="object-cover" />
                </motion.div>
              </AnimatePresence>
            </div>
            )}

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                {...fade}
                transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col justify-between gap-10 sm:order-1"
              >
                <div>
                  <p className="font-serif text-[5rem] leading-none text-brass/40 italic" aria-hidden>{active.number}</p>
                  <h3 className="mt-2 font-serif text-4xl">{active.name}</h3>
                  <p className="mt-5 text-[1.0625rem] leading-relaxed text-paper/85">{active.intro}</p>
                </div>
                <div>
                  <p className="eyebrow text-brass">Where it shows up</p>
                  <ul className="mt-4 space-y-3">
                    {active.highlights.map((h) => (
                      <li key={h} className="flex gap-3 border-b border-paper/15 pb-3 text-sm text-paper/90">
                        <span aria-hidden className="mt-2 h-px w-4 shrink-0 bg-brass" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={active.cta.href}
                    className="group mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brass"
                  >
                    <span className="link-underline">{active.cta.label}</span>
                    <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
