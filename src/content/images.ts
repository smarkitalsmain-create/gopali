import type { ImageAsset } from "@/lib/types";

/**
 * Image manifest. To add a real photograph, export it as .webp with the
 * exact filename below and drop it into the matching /public/images folder.
 * The site detects it automatically and replaces the editorial placeholder.
 * See IMAGE_GUIDE.md for direction on each photograph.
 */
export const images = {
  heroPortrait: {
    src: "/images/portraits/hero-portrait.webp",
    alt: "Portrait of Gopali Verma in a dark blazer against a grey studio background",
    width: 1254,
    height: 1254,
    placeholder: { label: "Portrait", caption: "Gopali Verma, Bathinda" },
    objectPosition: "54% 30%",
  },
  aboutPortrait: {
    src: "/images/portraits/about-portrait.webp",
    alt: "Smart casual portrait of Gopali Verma",
    width: 1200,
    height: 1500,
    placeholder: { label: "Introduction", caption: "Gopali Verma" },
  },
  professionalPortrait: {
    src: "/images/professional/professional-portrait.webp",
    alt: "Professional portrait of Gopali Verma",
    width: 1254,
    height: 1254,
    placeholder: { label: "The professional", caption: "CA Finalist" },
    objectPosition: "54% 30%",
  },
  officeCandid: {
    src: "/images/professional/office-candid.webp",
    alt: "Gopali Verma at work",
    width: 1600,
    height: 1200,
    placeholder: { label: "At work", caption: "Internal audit and risk advisory" },
  },
  financeWork: {
    src: "/images/work/finance-work.webp",
    alt: "Gopali Verma reviewing financial documents at a desk",
    width: 1600,
    height: 1200,
    placeholder: { label: "The Analyst", caption: "Finance, audit and data" },
  },
  meetingCandid: {
    src: "/images/professional/meeting-candid.webp",
    alt: "Gopali Verma in a working discussion with colleagues",
    width: 1600,
    height: 2000,
    placeholder: { label: "In discussion", caption: "Process and procedures" },
  },
  socialWork: {
    src: "/images/social-impact/social-work.webp",
    alt: "Gopali Verma volunteering at a community initiative",
    width: 1600,
    height: 1200,
    placeholder: { label: "Community", caption: "Making room for what matters" },
  },
  contactPortrait: {
    src: "/images/portraits/contact-portrait.webp",
    alt: "Gopali Verma smiling",
    width: 1200,
    height: 1500,
    placeholder: { label: "Say hello", caption: "Good conversations begin somewhere" },
  },
} satisfies Record<string, ImageAsset>;

export type ImageKey = keyof typeof images;
