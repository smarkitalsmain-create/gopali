import type { ImageKey } from "./images";

/** "The different sides of me" identity explorer. */
export interface Identity {
  id: string;
  number: string;
  name: string;
  short: string;
  intro: string;
  highlights: string[];
  imageKey: ImageKey;
  accent: string;
  cta: { label: string; href: string };
}

export const identities: Identity[] = [
  {
    id: "analyst",
    number: "01",
    name: "The Analyst",
    short: "Finance, accounting and data.",
    intro:
      "I enjoy a reconciliation that finally balances. My CA training taught me to read numbers carefully, and audit work taught me to ask what process produced them.",
    highlights: [
      "CA Finalist, Foundation cleared in the first attempt",
      "Two exemptions at CA Intermediate",
      "Top skills: Data Analysis, Auditing, GST",
    ],
    imageKey: "financeWork",
    accent: "#0e1a2b",
    cta: { label: "See my expertise", href: "/expertise" },
  },
  {
    id: "auditor",
    number: "02",
    name: "The Auditor",
    short: "Controls, compliance and risk.",
    intro:
      "Internal audit showed me how businesses work from the inside. I test whether controls do what they promise and document what I find clearly.",
    highlights: [
      "Internal financial controls testing",
      "Engagements across real estate and hospitality",
      "Compliance and departmental reviews",
    ],
    imageKey: "officeCandid",
    accent: "#13233a",
    cta: { label: "See selected work", href: "/work" },
  },
  {
    id: "process",
    number: "03",
    name: "The Process Thinker",
    short: "Procure-to-Pay, Order-to-Cash and SOPs.",
    intro:
      "Every business has a story hidden in its processes. I like mapping how work actually flows, finding the gaps between teams and turning practice into clear procedures.",
    highlights: [
      "Procure-to-Pay and Order-to-Cash reviews",
      "Drafted and reviewed standard operating procedures",
      "Process gap identification and recommendations",
    ],
    imageKey: "meetingCandid",
    accent: "#172b47",
    cta: { label: "Read the case studies", href: "/work" },
  },
  {
    id: "operator",
    number: "04",
    name: "The Operator",
    short: "Coordination, reporting and follow-through.",
    intro:
      "I am building towards management consulting and business operations: how priorities are set, how teams coordinate and how decisions are followed through.",
    highlights: [
      "Worked across multiple client engagements",
      "Developing capability in management reporting",
      "Growing interest in consulting and operations",
    ],
    imageKey: "professionalPortrait",
    accent: "#1b365d",
    cta: { label: "View my experience", href: "/experience" },
  },
];
