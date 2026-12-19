import { getDictionary } from "@/src/i18n";
import { buildHomeJsonLd } from "@/src/lib/seo";
import { SiteShell } from "@/src/components/SiteShell";
import { Hero } from "@/src/components/sections/Hero";
import { Services } from "@/src/components/sections/Services";
import { Cases } from "@/src/components/sections/Cases";
import { Advantages } from "@/src/components/sections/Advantages";
import { Idea } from "@/src/components/sections/Idea";
import { Process } from "@/src/components/sections/Process";
import { SHOW_TESTIMONIALS, Testimonials } from "@/src/components/sections/Testimonials";
import { Faq } from "@/src/components/sections/Faq";
import { Contact } from "@/src/components/sections/Contact";

export default function HomePage() {
  const t = getDictionary();
  // section labels are numbered 01, 02, … in page order (skipping a hidden testimonials block)
  let n = 0;
  const num = () => String(++n).padStart(2, "0");
  return (
    <SiteShell jsonLd={buildHomeJsonLd()}>
      <Hero t={t} />
      <Services t={t} num={num()} />
      <Advantages t={t} num={num()} />
      <Cases t={t} num={num()} />
      <Process t={t} num={num()} />
      <Idea t={t} num={num()} />
      {SHOW_TESTIMONIALS && <Testimonials t={t} num={num()} />}
      <Faq t={t} num={num()} />
      <Contact t={t} num={num()} />
    </SiteShell>
  );
}
