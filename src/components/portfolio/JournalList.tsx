"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utilities";

export interface JournalListItem {
  slug: string;
  title: string;
  description: string;
  category: string;
  dateLabel: string;
  readingMinutes: number;
}

/** Article listing with category filtering. */
export function JournalList({ posts, categories }: { posts: JournalListItem[]; categories: string[] }) {
  const [filter, setFilter] = useState("All");
  const used = categories.filter((c) => posts.some((p) => p.category === c));
  const visible = filter === "All" ? posts : posts.filter((p) => p.category === filter);

  return (
    <div>
      <div role="group" aria-label="Filter articles by category" className="flex flex-wrap gap-2">
        {["All", ...used].map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={cn(
              "min-h-10 border px-4 text-xs font-semibold tracking-[0.12em] uppercase transition-colors",
              filter === c ? "border-navy bg-navy text-paper" : "border-line-strong text-graphite hover:border-navy hover:text-navy",
            )}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">Showing {visible.length} articles.</p>
      <ul className="mt-12 border-t border-line-strong">
        {visible.map((p) => (
          <li key={p.slug} className="border-b border-line">
            <Link href={`/journal/${p.slug}`} className="group grid gap-3 py-8 md:grid-cols-12 md:gap-8">
              <span className="eyebrow text-navy md:col-span-3 md:pt-2">{p.category}</span>
              <span className="md:col-span-6">
                <span className="block font-serif text-[1.9rem] leading-tight text-ink group-hover:text-navy">{p.title}</span>
                <span className="mt-2 block text-muted">{p.description}</span>
              </span>
              <span className="text-sm text-muted md:col-span-3 md:pt-2 md:text-right">
                {p.dateLabel} · {p.readingMinutes} min read
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
