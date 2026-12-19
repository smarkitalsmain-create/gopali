import "server-only";
import { experience } from "@/content/experience";
import { education } from "@/content/education";
import { achievements } from "@/content/achievements";
import { caseStudies } from "@/content/projects";
import { timeline } from "@/content/timeline";
import { impact } from "@/content/social-impact";
import type { BaseRecord } from "./types";

/**
 * The only way pages read structured content.
 * Every getter drops unpublished records before anything is rendered,
 * so hidden entries never reach HTML, client bundles, sitemaps or metadata.
 */
function visible<T extends BaseRecord>(records: T[]) {
  return records
    .filter((r) => r.published)
    .sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999));
}

export const getExperience = () => visible(experience);
export const getCurrentRole = () => getExperience().find((e) => !e.endDate);
export const getEducation = () => visible(education);
export const getAchievements = () => visible(achievements);
export const getCaseStudies = () => visible(caseStudies);
export const getCaseStudy = (slug: string) => getCaseStudies().find((c) => c.slug === slug);
export const getImpact = () => visible(impact);
export const getTimeline = () =>
  timeline.filter((t) => t.published).sort((a, b) => a.sortDate.localeCompare(b.sortDate));
