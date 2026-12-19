import "server-only";
import type { TimelineEntry } from "@/lib/types";

/**
 * Personal journey timeline. `sortDate` (YYYY-MM) controls ordering.
 * Add confirmed leadership milestones by copying an entry and setting
 * `published: true`.
 */
export const timeline: TimelineEntry[] = [
  { id: "class-x", date: "2020", sortDate: "2020-03", title: "Class X", detail: "95.8%, among the top seven students in school", category: "Education", published: true, verificationStatus: "self-reported" },
  { id: "class-xii", date: "2022", sortDate: "2022-06", title: "Class XII", detail: "92.5%, among the top twenty students in school", category: "Education", published: true, verificationStatus: "self-reported" },
  { id: "bcom-start", date: "2022", sortDate: "2022-06", title: "Bachelor of Commerce begins", detail: "Indira Gandhi National Open University", category: "Education", published: true, verificationStatus: "verified" },
  { id: "ca-foundation", date: "December 2022", sortDate: "2022-12", title: "CA Foundation cleared", detail: "First attempt, 257/400", category: "Education", published: true, verificationStatus: "verified" },
  { id: "inter-g1", date: "May 2024", sortDate: "2024-05", title: "CA Intermediate Group I cleared", detail: "158/300", category: "Education", published: true, verificationStatus: "verified" },
  { id: "inter-g2", date: "January 2025", sortDate: "2025-01", title: "CA Intermediate Group II cleared", detail: "175/300, with two exemptions", category: "Education", published: true, verificationStatus: "verified" },
  { id: "felix", date: "April 2025", sortDate: "2025-04", title: "Joined Felix Advisory Private Limited", detail: "Article Assistant, Internal Audit and Risk Advisory", category: "Career", published: true, verificationStatus: "verified" },
  { id: "bcom-end", date: "June 2025", sortDate: "2025-06", title: "Bachelor of Commerce academic period completed", category: "Education", published: true, verificationStatus: "verified" },
  { id: "vrj", date: "March 2026", sortDate: "2026-03", title: "Joined Vijay Raj Jindal & Co.", detail: "Articled Assistant", category: "Career", published: true, verificationStatus: "verified" },

  /* Hidden until confirmed */
  { id: "smarkitals", date: "To be confirmed", sortDate: "2026-04", title: "Associate Chief of Staff, Smarkitals Strategist LLP", detail: "Office of the Managing Partner", category: "Leadership", published: false, verificationStatus: "pending" },
  { id: "mel-milap", date: "To be confirmed", sortDate: "2026-05", title: "Director and Vice President, Operations, Mel Milap Foundation", category: "Social Impact", published: false, verificationStatus: "pending" },
];
