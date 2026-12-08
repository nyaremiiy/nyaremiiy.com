import type { Metadata } from "next";
import { getDictionary } from "@/src/i18n";
import { buildPageMetadata } from "@/src/lib/metadata";
import { buildMentoringJsonLd } from "@/src/lib/seo";
import { SiteShell } from "@/src/components/SiteShell";
import { Mentoring } from "@/src/components/sections/Mentoring";

const t = getDictionary();

export const metadata: Metadata = buildPageMetadata({
  path: "/mentoring",
  title: t.meta.mentoringTitle,
  description: t.meta.mentoringDescription,
});

export default function MentoringPage() {
  return (
    <SiteShell jsonLd={buildMentoringJsonLd()}>
      <main id="main">
        <Mentoring t={t} />
      </main>
    </SiteShell>
  );
}
