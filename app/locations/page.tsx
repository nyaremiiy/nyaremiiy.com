import type { Metadata } from "next";
import { getDictionary } from "@/src/i18n";
import { profile } from "@/src/data/profile";
import { locationPath, locations } from "@/src/data/locations";
import { buildPageMetadata } from "@/src/lib/metadata";
import { buildLocationsIndexJsonLd } from "@/src/lib/seo";
import { SiteShell } from "@/src/components/SiteShell";
import { Icon } from "@/src/components/Icon";
import { Section, SectionHead, cx, ui } from "@/src/components/ui";
import { Contact } from "@/src/components/sections/Contact";
import { Breadcrumbs } from "@/src/components/services/Breadcrumbs";
import s from "@/src/components/services/ServicePage.module.css";

const t = getDictionary();

export const metadata: Metadata = buildPageMetadata({
  path: "/locations",
  title: t.meta.locationsTitle,
  description: t.meta.locationsDescription,
});

export default function LocationsPage() {
  const lp = t.locationsPage;
  const sp = t.servicesPage;
  return (
    <SiteShell jsonLd={buildLocationsIndexJsonLd()} quickContact>
      <Section id="locations" minHeight={0} innerClassName={s.heroInner} labelledBy="locations-title">
        <main id="main" className={s.hero}>
          <Breadcrumbs home={sp.home} trail={[{ name: t.nav.locations, path: "/locations" }]} />
          <h1 id="locations-title" className={s.h1}>
            {lp.title} <span className={cx("shine", s.shine)}>{lp.titleShine}</span>
          </h1>
          <p className={s.lead}>{lp.lead}</p>
          <div className={s.ctas}>
            <a href={`tel:${profile.phone}`} className={cx(ui.btn, ui.btnGrad)}>
              <Icon name="phone" size={20} />
              {sp.call}
            </a>
            <a href={profile.telegram} target="_blank" rel="noopener noreferrer" className={cx("glass", ui.btn, ui.btnGlass)}>
              <Icon name="telegram" size={20} />
              {sp.telegram}
            </a>
          </div>
        </main>
      </Section>

      <Section id="areas" minHeight={0} innerClassName={s.inner} labelledBy="areas-title">
        <SectionHead num="01" label={lp.places} title={lp.places} titleId="areas-title" />
        <ul className={s.related} data-reveal-stagger>
          {locations.map((l) => (
            <li key={l.slug}>
              <a href={locationPath(l.slug)} className={cx("glass", s.card, s.linkCard)}>
                <h2 className={s.cardTitle}>{l.name}</h2>
                <span className={s.cardText}>{l.lead}</span>
                <ul className={s.areaList}>
                  {l.places.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <span className={s.back}>
                  {lp.open}
                  <Icon name="arrowRight" size={16} />
                </span>
              </a>
            </li>
          ))}
          <li>
            <div className={cx("glass", s.card)}>
              <h2 className={s.cardTitle}>{lp.remoteTitle}</h2>
              <span className={s.cardText}>{lp.remoteText}</span>
              <a href="/services" className={s.back}>
                {t.nav.services}
                <Icon name="arrowRight" size={16} />
              </a>
            </div>
          </li>
        </ul>
      </Section>

      <Contact t={t} num="02" title={lp.contactTitle} lead={lp.contactLead} defaultFormat="onsite" />
    </SiteShell>
  );
}
