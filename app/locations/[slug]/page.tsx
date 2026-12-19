import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/src/i18n";
import { getLocation, locationPath, locations } from "@/src/data/locations";
import { buildPageMetadata } from "@/src/lib/metadata";
import { buildLocationJsonLd } from "@/src/lib/seo";
import { SiteShell } from "@/src/components/SiteShell";
import { LocationPage } from "@/src/components/services/LocationPage";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const loc = getLocation((await params).slug);
  if (!loc) return {};
  return buildPageMetadata({ path: locationPath(loc.slug), title: loc.metaTitle, description: loc.metaDescription });
}

export default async function LocationRoute({ params }: Props) {
  const loc = getLocation((await params).slug);
  if (!loc) notFound();
  return (
    <SiteShell view={{ location: loc.slug }} jsonLd={buildLocationJsonLd(loc)} quickContact>
      <LocationPage t={getDictionary()} loc={loc} />
    </SiteShell>
  );
}
