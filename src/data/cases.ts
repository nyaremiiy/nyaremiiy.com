import type { Dictionary } from "@/src/i18n";

export type CaseId = keyof Dictionary["home"]["cases"]["items"];

export type CaseStudy = {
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
    url: "https://init.energy/",
    address: "init.energy",
    image: "/images/init-energy.avif",
    imageSize: [2480, 1300],
  },
  {
    id: "komar",
    url: "https://komar.company/",
    address: "komar.company",
    image: "/images/komar.webp",
    imageSize: [2500, 1351],
  },
  {
    id: "rematools",
    url: "https://rematools.com.ua/",
    address: "rematools.com.ua",
    image: "/images/rematools.webp",
    imageSize: [2500, 1345],
  },
  {
    id: "moyamolytva",
    url: "https://moyamolytva.online/",
    address: "moyamolytva.online",
    image: "/images/moyamolytva.webp",
    imageSize: [2500, 1242],
  },
  {
    id: "bakery",
    url: "https://nyaremiiy.github.io/shop-bakery/",
    address: "nyaremiiy.github.io/shop-bakery",
    github: "https://github.com/nyaremiiy/shop-bakery",
    image: "/images/shop-bakery.avif",
    imageSize: [2496, 1312],
  },
];
