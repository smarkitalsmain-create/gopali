/**
 * Shared content types. Every record that could ever be hidden carries a
 * `published` flag. Unpublished records are filtered out on the server
 * (see src/lib/content.ts) and never reach pages, sitemaps or client bundles.
 */

export type VerificationStatus = "verified" | "self-reported" | "pending";

export interface BaseRecord {
  id: string;
  published: boolean;
  verificationStatus: VerificationStatus;
  featured?: boolean;
  sortOrder?: number;
}

/** ISO-like month string, e.g. "2025-04". */
export type MonthString = `${number}-${string}`;

export interface ExperienceEntry extends BaseRecord {
  organisation: string;
  title: string;
  department?: string;
  startDate: MonthString;
  /** Omit or set to null for a current role. */
  endDate?: MonthString | null;
  location?: string;
  workMode?: "On-site" | "Remote" | "Hybrid";
  domain?: string;
  summary: string;
  responsibilities: string[];
  industries?: string[];
  /** Short note that appears under the role, e.g. scope caveats. */
  note?: string;
  kind: "articleship" | "leadership" | "employment" | "volunteer";
}

export interface ExamResult {
  id: string;
  title: string;
  date: string;
  score?: string;
  highlight?: string;
  details?: string[];
}

export interface EducationEntry extends BaseRecord {
  institution: string;
  shortName?: string;
  qualification: string;
  status?: string;
  period?: string;
  results: ExamResult[];
}

export interface Achievement extends BaseRecord {
  value: string;
  /** Numeric portion used for the optional count-up animation. */
  numeric?: number;
  decimals?: number;
  suffix?: string;
  padTo?: number;
  label: string;
  note?: string;
}

export interface CapabilityGroup {
  id: string;
  number: string;
  title: string;
  summary: string;
  exposure: string;
  developing?: boolean;
  items: { name: string; description: string }[];
}

export type TimelineCategory =
  | "Education"
  | "Career"
  | "Leadership"
  | "Social Impact";

export interface TimelineEntry extends BaseRecord {
  date: string;
  sortDate: string;
  title: string;
  detail?: string;
  category: TimelineCategory;
}

export interface ProcessStep {
  label: string;
  description: string;
}

export interface CaseStudy extends BaseRecord {
  slug: string;
  number: string;
  title: string;
  category: string;
  industry: string;
  areaOfWork: string;
  standfirst: string;
  context: string;
  scope: string[];
  contribution: string[];
  approach: string;
  process?: ProcessStep[];
  skills: string[];
  learning: string;
  extra?: { label: string; items: string[] }[];
}

export interface ImageAsset {
  /** Path inside /public, e.g. "/images/portraits/hero-portrait.webp". */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Words used on the editorial placeholder when the photo is missing. */
  placeholder: { label: string; caption?: string };
  objectPosition?: string;
}

export interface JournalMeta {
  title: string;
  description: string;
  category: JournalCategory;
  date: string;
  published: boolean;
  featured?: boolean;
}

export type JournalCategory =
  | "Finance"
  | "Risk and Audit"
  | "Business"
  | "Leadership"
  | "Personal Growth"
  | "Social Impact";
