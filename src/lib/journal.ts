import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";
import type { JournalCategory, JournalMeta } from "./types";
import { readingTime } from "./utilities";

export const journalCategories: JournalCategory[] = [
  "Finance",
  "Risk and Audit",
  "Business",
  "Leadership",
  "Personal Growth",
  "Social Impact",
];

export interface JournalPost extends JournalMeta {
  slug: string;
  readingMinutes: number;
}

const DIR = path.join(process.cwd(), "src", "content", "journal");

function slugs() {
  try {
    return fs
      .readdirSync(DIR)
      .filter((f) => f.endsWith(".mdx"))
      .map((f) => f.replace(/\.mdx$/, ""));
  } catch {
    return [];
  }
}

async function load(slug: string) {
  const mod = (await import(`@/content/journal/${slug}.mdx`)) as {
    default: ComponentType;
    meta: JournalMeta;
  };
  let minutes = 1;
  try {
    minutes = readingTime(fs.readFileSync(path.join(DIR, `${slug}.mdx`), "utf8").replace(/export const meta[\s\S]*?\n};?\n/, ""));
  } catch {
    /* reading time is optional */
  }
  return { Content: mod.default, post: { ...mod.meta, slug, readingMinutes: minutes } as JournalPost };
}

/**
 * Published posts only, newest first. Drafts (`published: false`) are never
 * listed, statically generated, added to the sitemap or rendered.
 * Set SHOW_DRAFTS=true locally to preview drafts in development only.
 */
export async function getPublishedPosts(): Promise<JournalPost[]> {
  const showDrafts = process.env.NODE_ENV === "development" && process.env.SHOW_DRAFTS === "true";
  const all = await Promise.all(slugs().map(async (s) => (await load(s)).post));
  return all
    .filter((p) => p.published || showDrafts)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPost(slug: string) {
  if (!slugs().includes(slug)) return null;
  const loaded = await load(slug);
  const showDrafts = process.env.NODE_ENV === "development" && process.env.SHOW_DRAFTS === "true";
  if (!loaded.post.published && !showDrafts) return null;
  return loaded;
}
