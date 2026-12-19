import type { Dictionary } from "@/src/i18n";

export type CaseId = keyof Dictionary["home"]["cases"]["items"];

/**
 * Portfolio categories, in display order. A category appears on the site only when at
 * least one case has it, so new ones can be listed here before there is work to show.
 * Add a real, completed project to `cases` (with its text in i18n `home.cases.items`)
 * and tag it with one or more of these ids.
 */
export const portfolioCategories = [
  { id: "web", title: "Веброзробка" },
  { id: "programming", title: "Програмування" },
  { id: "automation", title: "Автоматизація" },
  { id: "electronics", title: "Електроніка" },
  { id: "engineering", title: "Інженерія пристроїв" },
  { id: "installation", title: "Монтаж та налаштування обладнання" },
] as const;

export type PortfolioCategory = (typeof portfolioCategories)[number]["id"];

export type CaseStudy = {
  /** Portfolio categories this project belongs to (first one is the main). */
  categories: PortfolioCategory[];
  id: CaseId;
  url: string;
  /** Address shown in the frame header. */
  address: string;
  github?: string;
  /**
   * Screenshot in /public/images. For now these are desktop screenshots.
   * To show a phone screenshot instead: point `image` at it, set its `imageSize`
   * and `mobile: true` — it is then shown in a narrow phone-style frame.
   */
  image: string;
  /** Pixel size [width, height]; reserves the space before the image loads. */
  imageSize: [number, number];
  mobile?: boolean;
};

/** Order of the case cards on the home page. Text lives in i18n `home.cases.items`. */
export const cases: CaseStudy[] = [
  {
    id: "init",
    categories: ["web"],
    url: "https://init.energy/",
    address: "init.energy",
    image: "/images/init-energy.avif",
    imageSize: [2480, 1300],
  },
  {
    id: "komar",
    categories: ["web"],
    url: "https://komar.company/",
    address: "komar.company",
    image: "/images/komar.webp",
    imageSize: [2500, 1351],
  },
  {
    id: "rematools",
    categories: ["web", "automation"],
    url: "https://rematools.com.ua/",
    address: "rematools.com.ua",
    image: "/images/rematools.webp",
    imageSize: [2500, 1345],
  },
  {
    id: "moyamolytva",
    categories: ["web"],
    url: "https://moyamolytva.online/",
    address: "moyamolytva.online",
    image: "/images/moyamolytva.webp",
    imageSize: [2500, 1351],
  },
  {
    id: "bakery",
    categories: ["web"],
    url: "https://nyaremiiy.github.io/shop-bakery/",
    address: "nyaremiiy.github.io/shop-bakery",
    github: "https://github.com/nyaremiiy/shop-bakery",
    image: "/images/shop-bakery.avif",
    imageSize: [2496, 1312],
  },
];

/** Categories that have at least one case, with their count (empty ones are never shown). */
export function usedPortfolioCategories() {
  return portfolioCategories
    .map((c) => ({ ...c, count: cases.filter((cs) => cs.categories.includes(c.id)).length }))
    .filter((c) => c.count > 0);
}
