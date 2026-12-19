import type { Dictionary } from "@/src/i18n";

export type NavId = keyof Dictionary["nav"];

/**
 * Site navigation, in order. Home sections are absolute ("/#id") so the same
 * links work from every page; "Послуги" opens /services. Labels live in i18n `nav`.
 */
export const navItems: { id: NavId; href: string }[] = [
  { id: "services", href: "/services" },
  { id: "work", href: "/#work" },
  { id: "process", href: "/#process" },
  { id: "contact", href: "/#contact" },
  { id: "cv", href: "/cv" },
  { id: "mentoring", href: "/mentoring" },
];
