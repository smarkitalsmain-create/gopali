/** Site navigation. Labels and order are editable here. */

export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Expertise", href: "/expertise" },
  { label: "Selected Work", href: "/work" },
];

export const moreNav: NavItem[] = [
  { label: "Social Impact", href: "/impact", description: "Making room for what matters" },
  { label: "Journal", href: "/journal", description: "Notes along the way" },
  { label: "Résumé", href: "/resume", description: "Printable professional profile" },
];

export const ctaNav: NavItem = { label: "Let's Connect", href: "/contact" };

export const footerNav: NavItem[] = [...primaryNav.slice(1), ...moreNav, ctaNav];
