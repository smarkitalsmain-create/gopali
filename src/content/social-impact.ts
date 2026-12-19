import "server-only";
import type { BaseRecord } from "@/lib/types";

export interface ImpactEntry extends BaseRecord {
  name: string;
  role?: string;
  description: string;
  focus: string[];
  imageKey?: string;
}

/**
 * Social impact associations. Never add beneficiary numbers, donation
 * amounts, volunteer hours or results unless they are documented.
 */
export const impact: ImpactEntry[] = [
  {
    id: "helping-souls",
    name: "Helping Souls",
    role: "Member",
    description:
      "As a member of Helping Souls, I've been part of efforts focused on underprivileged children and the wider community. It is a reminder that a career is only one way of being useful.",
    focus: ["Supporting underprivileged children", "Community welfare", "Social participation"],
    published: true,
    verificationStatus: "self-reported",
    sortOrder: 1,
  },
  {
    id: "sewa",
    name: "SEWA Group",
    description:
      "My association with SEWA Group centres on supporting people in need, with a focus on children and community assistance.",
    focus: ["Supporting individuals in need", "Child welfare", "Community assistance", "Social upliftment"],
    published: true,
    verificationStatus: "self-reported",
    sortOrder: 2,
  },
  {
    id: "mel-milap",
    name: "Mel Milap Foundation",
    role: "Director and Vice President, Operations",
    description:
      "Leading operations for community programmes, from planning and volunteers to partners and reporting.",
    focus: [
      "Community programme management",
      "Volunteer coordination",
      "Field execution",
      "Operational planning",
      "Programme monitoring",
      "Social impact reporting",
    ],
    published: false,
    verificationStatus: "pending",
    sortOrder: 3,
  },
];
