import "server-only";
import type { ExperienceEntry } from "@/lib/types";

/**
 * Professional experience, newest first.
 *
 * To publish a hidden role: confirm the exact title with Gopali,
 * set `published: true` and `verificationStatus: "verified"`.
 * Unpublished roles never leave the server.
 */
export const experience: ExperienceEntry[] = [
  {
    id: "vrj",
    organisation: "Vijay Raj Jindal & Co.",
    title: "Articled Assistant",
    startDate: "2026-03",
    endDate: null,
    location: "Bathinda, Punjab, India",
    kind: "articleship",
    summary:
      "Continuing my Chartered Accountancy articleship while developing practical experience in professional services, accounting and compliance.",
    responsibilities: [
      "Developing practical exposure to accounting and compliance work within a Chartered Accountancy practice.",
      "Building familiarity with taxation, GST and financial documentation as part of broader professional learning.",
    ],
    note: "Specific engagements at this firm are not listed publicly.",
    published: true,
    verificationStatus: "verified",
    sortOrder: 1,
  },
  {
    id: "felix",
    organisation: "Felix Advisory Private Limited",
    title: "Article Assistant",
    department: "Internal Audit and Risk Advisory",
    startDate: "2025-04",
    endDate: "2026-03",
    location: "Gurugram, Haryana, India",
    domain: "Internal Audit and Risk Advisory",
    kind: "articleship",
    summary:
      "Worked across multiple internal audit engagements, learning how controls, policies and day-to-day operations fit together inside real businesses.",
    responsibilities: [
      "Conducted internal financial controls testing.",
      "Reviewed procurement policy compliance.",
      "Performed Order-to-Cash process audits.",
      "Identified process gaps.",
      "Recommended procedural improvements.",
      "Drafted and reviewed standard operating procedures.",
      "Assisted with legal and contracting audits.",
      "Evaluated financial reporting accuracy.",
      "Reviewed corporate internal controls.",
      "Conducted hospitality operational audits.",
      "Reviewed regulatory and departmental compliance.",
      "Worked across multiple client engagements.",
    ],
    industries: ["Real estate", "Hospitality", "Corporate operations", "Financial processes"],
    published: true,
    verificationStatus: "verified",
    sortOrder: 2,
  },

  /* ---------------- Hidden until confirmed ----------------
   Start dates below are placeholders. Confirm the real dates
   before publishing. See VERIFICATION_CHECKLIST.md. */
  {
    id: "smarkitals",
    organisation: "Smarkitals Strategist LLP",
    title: "Associate Chief of Staff",
    department: "Office of the Managing Partner",
    startDate: "2026-01",
    endDate: null,
    workMode: "Remote",
    kind: "leadership",
    summary:
      "Supporting the Managing Partner's office with decision support, priority management and organisational follow-through.",
    responsibilities: [
      "Executive decision support",
      "Business priority management",
      "Project coordination",
      "Client engagement tracking",
      "Operational reporting",
      "Meeting briefs and decision notes",
      "Management action registers",
      "Cross-functional coordination",
      "Milestone monitoring",
      "Business risk identification",
      "Organisational follow-through",
    ],
    published: false,
    verificationStatus: "pending",
    sortOrder: 3,
  },
  {
    id: "mel-milap",
    organisation: "Mel Milap Foundation",
    title: "Director and Vice President, Operations",
    startDate: "2026-01",
    endDate: null,
    kind: "leadership",
    summary:
      "Leading operations for community programmes, from planning and volunteers to partners and reporting.",
    responsibilities: [
      "Programme planning",
      "Volunteer coordination",
      "Operational management",
      "Partner coordination",
      "Community initiatives",
      "Budget monitoring",
      "Social impact reporting",
      "Field activity coordination",
      "Programme execution",
    ],
    published: false,
    verificationStatus: "pending",
    sortOrder: 4,
  },
];
