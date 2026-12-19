/**
 * Price list: the only place where prices are set. Every page, the JSON-LD and
 * llms.txt read prices from here, formatted by `formatPrice`.
 *
 * Kinds:
 * - fixed       "3 000 грн"
 * - from        "від 4 000 грн"
 * - hourly      "500 грн/год"   (optionally `from: true` → "від 500 грн/год")
 * - unit        "150 грн / точка" (price per item; `unit` is the item name)
 * - negotiable  "За домовленістю"
 * `period: "month"` adds "/міс" (subscriptions such as support).
 */
export type Price =
  | { kind: "fixed"; amount: number; period?: "month" }
  | { kind: "from"; amount: number; period?: "month" }
  | { kind: "hourly"; amount: number; from?: boolean }
  | { kind: "unit"; amount: number; unit: string; from?: boolean }
  | { kind: "negotiable" };

export const NEGOTIABLE: Price = { kind: "negotiable" };

/** Named prices used across the site. Edit amounts here. */
export const prices = {
  landing: { kind: "from", amount: 4000 },
  companySite: { kind: "from", amount: 10000 },
  onlineStore: { kind: "from", amount: 16000 },
  bot: { kind: "from", amount: 3000 },
  automation: { kind: "from", amount: 2500 },
  support: { kind: "from", amount: 1500, period: "month" },
} satisfies Record<string, Price>;

export type PriceId = keyof typeof prices;

const money = (n: number) => `${n.toLocaleString("uk-UA").replace(/\s/g, " ")} грн`;

export function formatPrice(p: Price): string {
  switch (p.kind) {
    case "fixed":
      return `${money(p.amount)}${p.period === "month" ? "/міс" : ""}`;
    case "from":
      return `від ${money(p.amount)}${p.period === "month" ? "/міс" : ""}`;
    case "hourly":
      return `${p.from ? "від " : ""}${money(p.amount)}/год`;
    case "unit":
      return `${p.from ? "від " : ""}${money(p.amount)} / ${p.unit}`;
    case "negotiable":
      return "За домовленістю";
  }
}

export const isNegotiable = (p: Price) => p.kind === "negotiable";

/** Schema.org PriceSpecification, or undefined for a negotiable price (never invent a number). */
export function priceSpecification(p: Price) {
  if (p.kind === "negotiable") return undefined;
  const exact = p.kind === "fixed" || ((p.kind === "hourly" || p.kind === "unit") && !p.from);
  const unitText =
    p.kind === "hourly" ? "HOUR" : p.kind === "unit" ? p.unit : "period" in p && p.period === "month" ? "MONTH" : undefined;
  return {
    "@type": p.kind === "hourly" || p.kind === "unit" || unitText ? "UnitPriceSpecification" : "PriceSpecification",
    ...(exact ? { price: p.amount } : { minPrice: p.amount }),
    priceCurrency: "UAH",
    ...(unitText ? { unitText } : {}),
  };
}
