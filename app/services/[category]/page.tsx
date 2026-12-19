import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/src/i18n";
import { categories, categoryPath, getCategory } from "@/src/data/services";
import { buildPageMetadata } from "@/src/lib/metadata";
import { buildServiceJsonLd } from "@/src/lib/seo";
import { SiteShell } from "@/src/components/SiteShell";
import { ServicePage } from "@/src/components/services/ServicePage";

type Props = { params: Promise<{ category: string }> };

// only the categories from src/data/services.ts exist; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).category);
  if (!category) return {};
  return buildPageMetadata({ path: categoryPath(category.slug), title: category.metaTitle, description: category.metaDescription });
}

export default async function CategoryPage({ params }: Props) {
  const category = getCategory((await params).category);
  if (!category) notFound();
  const t = getDictionary();
  const path = categoryPath(category.slug);
  const trail = [
    { name: t.nav.services, path: "/services" },
    { name: category.title, path },
  ];
  return (
    <SiteShell view={{ category: category.slug }} quickContact={category.formats.includes("onsite")} jsonLd={buildServiceJsonLd(category, path, trail)}>
      <ServicePage t={t} page={category} category={category} trail={trail} />
    </SiteShell>
  );
}
