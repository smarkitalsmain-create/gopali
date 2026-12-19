/**
 * Central site configuration.
 * Change name, designation, contact details, SEO and availability here.
 * Everything in this file is public. Never add private details.
 */

export const site = {
  name: "Gopali Verma",
  firstName: "Gopali",
  lastName: "Verma",
  monogram: "GV",

  /** Keep this as "CA Finalist" until the qualification changes. */
  designation: "CA Finalist",
  disciplines: ["Finance", "Audit", "Business Operations"],
  signature: "Finance. Audit. Business.",

  location: {
    city: "Bathinda",
    region: "Punjab",
    country: "India",
    display: "Bathinda, Punjab, India",
  },

  languages: ["English", "Hindi", "Punjabi"],

  contact: {
    email: "gopaliverma134@gmail.com",
    linkedin: "https://www.linkedin.com/in/gopaliverma",
    linkedinHandle: "in/gopaliverma",
  },

  /**
   * Availability indicator shown on the contact page and footer.
   * Set `show` to false to hide it entirely.
   */
  availability: {
    show: true,
    label: "Open to conversations about finance, audit and consulting roles",
  },

  /**
   * Résumé. To use a manually designed PDF instead of the generated one,
   * place it at /public/resume/gopali-verma-resume.pdf and set
   * `manualPdf` to "/resume/gopali-verma-resume.pdf".
   */
  resume: {
    manualPdf: null as string | null,
    generatedPdfRoute: "/download/resume",
    fileName: "Gopali-Verma-Resume.pdf",
  },

  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),

  seo: {
    title: "Gopali Verma | CA Finalist, Finance & Internal Audit",
    titleTemplate: "%s | Gopali Verma",
    description:
      "Gopali Verma is a CA Finalist with internal audit and risk advisory experience across financial controls, business processes and compliance, building towards management consulting and business operations.",
    keywords: [
      "Gopali Verma",
      "Gopali Verma CA Finalist",
      "Gopali Verma Finance",
      "Gopali Verma Internal Audit",
      "Gopali Verma Bathinda",
      "Gopali Verma Management Consulting",
      "Gopali Verma Risk Advisory",
    ],
    locale: "en_IN",
  },

  brandColours: {
    paper: "#FFFFFF",
    mist: "#F4F5F7",
    navy: "#1B365D",
    ink: "#0E1A2B",
    brass: "#C2A36E",
    steel: "#8A96A8",
    graphite: "#1F2328",
    slate: "#6B7280",
    white: "#FFFFFF",
  },
} as const;

export type Site = typeof site;
