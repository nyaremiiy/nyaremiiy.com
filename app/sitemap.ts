import type { MetadataRoute } from "next";
import { abs } from "@/src/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: abs("/"), lastModified, changeFrequency: "monthly", priority: 1 },
    { url: abs("/cv"), lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: abs("/mentoring"), lastModified, changeFrequency: "monthly", priority: 0.6 },
  ];
}
