import "server-only";
import { site } from "@/content/site";
import { summary } from "@/content/profile";
import { training } from "@/content/education";
import { capabilityGroups, topSkills } from "@/content/expertise";
import { getCaseStudies, getEducation, getExperience, getImpact } from "./content";
import { formatMonth } from "./utilities";

/**
 * Single structured résumé used by both the /resume page and the PDF.
 * Built only from published records.
 */
export function buildResume() {
  const experience = getExperience().map((e) => ({
    organisation: e.organisation,
    title: e.title,
    department: e.department,
    location: e.location,
    period: `${formatMonth(e.startDate)} – ${e.endDate ? formatMonth(e.endDate) : "Present"}`,
    summary: e.summary,
    bullets: e.responsibilities,
  }));

  const education = getEducation().map((ed) => ({
    institution: ed.institution,
    qualification: ed.qualification,
    status: ed.status,
    period: ed.period,
    results: ed.results.map((r) => ({
      title: r.title,
      date: r.date,
      score: r.score,
      note: [r.highlight, ...(r.details ?? [])].filter(Boolean).join(". "),
    })),
  }));

  const auditExperience = getCaseStudies().map((c) => ({
    title: c.title,
    line: `${c.category}, ${c.industry}. ${c.scope.slice(0, 3).join(", ")}.`,
  }));

  const skills = capabilityGroups
    .filter((g) => !g.developing)
    .map((g) => ({ group: g.title, items: g.items.slice(0, 6).map((i) => i.name) }));

  const developing = capabilityGroups.filter((g) => g.developing).flatMap((g) => g.items.slice(0, 5).map((i) => i.name));

  return {
    name: site.name,
    designation: site.designation,
    location: site.location.display,
    email: site.contact.email,
    linkedin: site.contact.linkedin.replace(/^https?:\/\/(www\.)?/, ""),
    website: site.url.replace(/^https?:\/\//, ""),
    summary,
    topSkills: topSkills.map((s) => s.name),
    experience,
    auditExperience,
    education,
    training,
    skills,
    developing,
    achievements: [
      "CA Foundation cleared in the first attempt (December 2022)",
      "Two exemptions at CA Intermediate: Cost and Management Accounting; Financial Management and Strategic Management",
      "Class X: 95.8%, among the top seven in school",
      "Class XII: 92.5%, among the top twenty in school",
      "100% academic attendance (self-reported)",
    ],
    languages: [...site.languages],
    social: getImpact().map((i) => `${i.name}${i.role ? `, ${i.role}` : ""}: ${i.focus.slice(0, 2).join(", ").toLowerCase()}`),
  };
}

export type Resume = ReturnType<typeof buildResume>;
