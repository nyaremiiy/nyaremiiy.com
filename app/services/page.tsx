import type { Metadata } from "next";
import { getDictionary } from "@/src/i18n";
import { buildPageMetadata } from "@/src/lib/metadata";
import { buildServicesIndexJsonLd } from "@/src/lib/seo";
import { SiteShell } from "@/src/components/SiteShell";
import { ServicesIndex } from "@/src/components/services/ServicesIndex";

const t = getDictionary();

export const metadata: Metadata = buildPageMetadata({
  path: "/services",
  title: t.meta.servicesTitle,
  description: t.meta.servicesDescription,
});

export default function ServicesPage() {
  return (
    <SiteShell jsonLd={buildServicesIndexJsonLd()}>
      <ServicesIndex t={t} />
    </SiteShell>
  );
}
