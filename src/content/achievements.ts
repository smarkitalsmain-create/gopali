import type { Achievement } from "@/lib/types";

/**
 * Highlight figures shown on the homepage.
 * Only add figures that are documented. `numeric` enables the count-up.
 */
export const achievements: Achievement[] = [
  { id: "x", value: "95.8%", numeric: 95.8, decimals: 1, suffix: "%", label: "Class X", note: "Among the top seven in school", published: true, verificationStatus: "self-reported", featured: true, sortOrder: 1 },
  { id: "xii", value: "92.5%", numeric: 92.5, decimals: 1, suffix: "%", label: "Class XII", note: "Among the top twenty in school", published: true, verificationStatus: "self-reported", sortOrder: 2 },
  { id: "foundation", value: "01", label: "Attempt to clear CA Foundation", published: true, verificationStatus: "verified", featured: true, sortOrder: 3 },
  { id: "exemptions", value: "02", label: "CA Intermediate exemptions", published: true, verificationStatus: "verified", sortOrder: 4 },
  { id: "languages", value: "03", label: "Languages", note: "English, Hindi, Punjabi", published: true, verificationStatus: "self-reported", sortOrder: 6 },
  { id: "attendance", value: "100%", label: "Academic attendance", note: "Self-reported", published: true, verificationStatus: "self-reported", sortOrder: 8 },
];
