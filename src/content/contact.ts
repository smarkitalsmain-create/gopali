/** Contact form options. Add or rename purposes here. */
export const contactPurposes = [
  "Professional Opportunity",
  "Business Collaboration",
  "Networking",
  "Social Initiative",
  "Speaking Engagement",
  "General Enquiry",
] as const;

export type ContactPurpose = (typeof contactPurposes)[number];

export const contactCopy = {
  headline: "Good conversations begin somewhere.",
  intro:
    "Whether you'd like to discuss a professional opportunity, collaborate on an initiative or simply exchange ideas, I'd be happy to hear from you.",
  responseNote: "I read every message myself and reply as soon as I reasonably can.",
};
