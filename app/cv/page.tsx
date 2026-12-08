import type { Metadata } from "next";
import { getDictionary } from "@/src/i18n";
import { buildPageMetadata } from "@/src/lib/metadata";
import { buildCvJsonLd } from "@/src/lib/seo";
import { SiteShell } from "@/src/components/SiteShell";
import { CvIntro } from "@/src/components/sections/CvIntro";
import { About } from "@/src/components/sections/About";
import { Skills } from "@/src/components/sections/Skills";
import { Certificates } from "@/src/components/sections/Certificates";
import { Experience } from "@/src/components/sections/Experience";

const t = getDictionary();

export const metadata: Metadata = buildPageMetadata({
  path: "/cv",
  title: t.meta.cvTitle,
  description: t.meta.cvDescription,
  type: "profile",
});

export default function CvPage() {
  return (
    <SiteShell jsonLd={buildCvJsonLd()}>
      <CvIntro t={t} />
      <About t={t} />
      <Skills t={t} num="02" />
      <Certificates t={t} />
      <Experience t={t} />
    </SiteShell>
  );
}
