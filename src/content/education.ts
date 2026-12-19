import type { EducationEntry } from "@/lib/types";

/**
 * Education and qualifications.
 * Never describe Gopali as a qualified Chartered Accountant here.
 * When she qualifies, update `status` below and `designation` in site.ts.
 */
export const education: EducationEntry[] = [
  {
    id: "icai",
    institution: "The Institute of Chartered Accountants of India",
    shortName: "ICAI",
    qualification: "Chartered Accountancy",
    status: "CA Finalist",
    published: true,
    verificationStatus: "verified",
    sortOrder: 1,
    results: [
      {
        id: "inter-g2",
        title: "CA Intermediate, Group II",
        date: "January 2025",
        score: "175/300",
        highlight: "Two exemptions",
        details: [
          "Exemption: Cost and Management Accounting",
          "Exemption: Financial Management and Strategic Management",
        ],
      },
      {
        id: "inter-g1",
        title: "CA Intermediate, Group I",
        date: "May 2024",
        score: "158/300",
      },
      {
        id: "foundation",
        title: "CA Foundation",
        date: "December 2022",
        score: "257/400",
        highlight: "Cleared in the first attempt",
      },
    ],
  },
  {
    id: "ignou",
    institution: "Indira Gandhi National Open University",
    shortName: "IGNOU",
    qualification: "Bachelor of Commerce",
    period: "June 2022 – June 2025",
    published: true,
    verificationStatus: "verified",
    sortOrder: 2,
    results: [],
  },
  {
    id: "cbse",
    institution: "Central Board of Secondary Education",
    shortName: "CBSE",
    qualification: "Senior and Secondary School",
    published: true,
    verificationStatus: "self-reported",
    sortOrder: 3,
    results: [
      {
        id: "xii",
        title: "Class XII",
        date: "March 2021 – June 2022",
        score: "92.5%",
        highlight: "Among the top twenty students in school",
      },
      {
        id: "x",
        title: "Class X",
        date: "March 2019 – March 2020",
        score: "95.8%",
        highlight: "Among the top seven students in school",
      },
    ],
  },
];

export const training = [
  "ICAI Information Technology Training Programme",
  "ICAI Orientation Training Programme",
];
