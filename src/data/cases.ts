import type { Dictionary } from "@/src/i18n";
import { projects } from "./projects";

export type CaseId = keyof Dictionary["home"]["cases"]["items"];

export type CaseStudy = {
  id: CaseId;
  url: string;
  /** Address shown in the frame header. */
  address: string;
  github?: string;
  /**
   * Screenshot. For now the desktop screenshots from /public/images are used.
   * To show the mobile version: put e.g. /public/images/init-energy-mobile.webp here
   * and set `mobile: true` with its size — it is then shown in a phone frame.
   */
  image: string;
  imageSize: [number, number];
  mobile?: boolean;
};

const shot = (id: "init" | "komar" | "bakery") => {
  const p = projects.find((x) => x.id === id)!;
  return { image: p.image!, imageSize: p.imageSize!, url: p.url, address: p.address.replace(/^https?:\/\//, ""), github: p.github };
};

/** Order of the case cards on the home page. Text lives in i18n `home.cases.items`. */
export const cases: CaseStudy[] = [
  { id: "init", ...shot("init") },
  { id: "komar", ...shot("komar") },
  { id: "bakery", ...shot("bakery") },
];
