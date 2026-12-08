import uk from "./uk.json";

/** The site is Ukrainian-only for now. Keep the Locale type so an English version can be added back later. */
export type Locale = "uk";
export type Dictionary = typeof uk;

export function getDictionary(): Dictionary {
  return uk;
}

export const htmlLang: Record<Locale, string> = { uk: "uk" };
