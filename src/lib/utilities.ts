/** Small, dependency-free helpers shared by server and client code. */

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "2025-04" -> "April 2025" */
export function formatMonth(value: string) {
  const [y, m] = value.split("-").map(Number);
  if (!y || !m) return value;
  return `${MONTHS[m - 1]} ${y}`;
}

/** "2025-04" -> "Apr 2025" */
export function formatMonthShort(value: string) {
  return formatMonth(value).replace(/^(\w{3})\w*/, "$1");
}

export function formatDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

/**
 * Whole months between two "YYYY-MM" values, counting both the start and
 * end months (the convention LinkedIn and most résumés use).
 * Used instead of hard-coding durations, so figures stay current.
 */
export function monthsBetween(start: string, end?: string | null, now: Date = new Date()) {
  const [sy, sm] = start.split("-").map(Number);
  let ey: number, em: number;
  if (end) {
    [ey, em] = end.split("-").map(Number);
  } else {
    ey = now.getFullYear();
    em = now.getMonth() + 1;
  }
  return Math.max(0, (ey - sy) * 12 + (em - sm) + 1);
}

/** 14 -> "1 yr 2 mos" */
export function formatDuration(months: number) {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts: string[] = [];
  if (y) parts.push(`${y} yr${y > 1 ? "s" : ""}`);
  if (m) parts.push(`${m} mo${m > 1 ? "s" : ""}`);
  return parts.join(" ") || "Less than a month";
}

export function readingTime(text: string) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function absoluteUrl(path = "/", base?: string) {
  const root = (base ?? process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
  return `${root}${path.startsWith("/") ? path : `/${path}`}`;
}
