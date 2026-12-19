import type { MetadataRoute } from "next";
import { abs } from "@/src/lib/seo";
import { categories, categoryPath, landingPath, landings } from "@/src/data/services";
import { locationPath, locations } from "@/src/data/locations";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: abs("/"), lastModified, changeFrequency: "monthly", priority: 1 },
    { url: abs("/cv"), lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: abs("/services"), lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...categories.map((c) => ({ url: abs(categoryPath(c.slug)), lastModified, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...landings.map((l) => ({ url: abs(landingPath(l)), lastModified, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: abs("/locations"), lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...locations.map((l) => ({ url: abs(locationPath(l.slug)), lastModified, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: abs("/mentoring"), lastModified, changeFrequency: "monthly", priority: 0.6 },
  ];
}
