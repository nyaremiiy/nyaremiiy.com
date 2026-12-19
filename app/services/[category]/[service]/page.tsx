import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/src/i18n";
import { categoryPath, getCategory, getLanding, landingPath, landings } from "@/src/data/services";
import { buildPageMetadata } from "@/src/lib/metadata";
import { buildServiceJsonLd } from "@/src/lib/seo";
import { SiteShell } from "@/src/components/SiteShell";
import { ServicePage } from "@/src/components/services/ServicePage";

type Props = { params: Promise<{ category: string; service: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return landings.map((l) => ({ category: l.category, service: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, service } = await params;
  const landing = getLanding(category, service);
  if (!landing) return {};
  return buildPageMetadata({ path: landingPath(landing), title: landing.metaTitle, description: landing.metaDescription });
}

export default async function LandingPage({ params }: Props) {
  const { category: cat, service } = await params;
  const landing = getLanding(cat, service);
  const category = getCategory(cat);
  if (!landing || !category) notFound();
  const t = getDictionary();
  const path = landingPath(landing);
  const trail = [
    { name: t.nav.services, path: "/services" },
    { name: category.title, path: categoryPath(category.slug) },
    { name: landing.title, path },
  ];
  return (
    <SiteShell view={{ category: category.slug, service: landing.slug }} quickContact={landing.formats.includes("onsite")} jsonLd={buildServiceJsonLd(landing, path, trail, category.title)}>
      <ServicePage t={t} page={landing} category={category} trail={trail} service={landing.service} />
    </SiteShell>
  );
}
