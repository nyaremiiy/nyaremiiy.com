import type { Dictionary } from "@/src/i18n";
import { profile } from "@/src/data/profile";
import { categories, categoryPath, landingPath, landingsOf, workFormats } from "@/src/data/services";
import { NEGOTIABLE, formatPrice, isNegotiable } from "@/src/data/prices";
import { Icon } from "../Icon";
import { IconTile, Section, SectionHead, cx, ui } from "../ui";
import { Contact } from "../sections/Contact";
import { Breadcrumbs } from "./Breadcrumbs";
import { CategoryNav } from "./CategoryNav";
import s from "./ServicePage.module.css";

/** /services: every direction with its list of works, formats and starting price. */
export function ServicesIndex({ t }: { t: Dictionary }) {
  const sp = t.servicesPage;
  return (
    <>
      <Section id="services" minHeight={0} innerClassName={s.heroInner} labelledBy="services-title">
        <main id="main" className={s.hero}>
          <Breadcrumbs home={sp.home} trail={[{ name: t.nav.services, path: "/services" }]} />
          <h1 id="services-title" className={s.h1}>
            {sp.title} <span className={cx("shine", s.shine)}>{sp.titleShine}</span>
          </h1>
          <p className={s.lead}>{sp.lead}</p>
          <div className={s.ctas}>
            <a href={profile.telegram} target="_blank" rel="noopener noreferrer" className={cx(ui.btn, ui.btnGrad)}>
              <Icon name="telegram" size={20} />
              {sp.telegram}
            </a>
            <a href="#contact" className={cx("glass", ui.btn, ui.btnGlass)}>
              {sp.order}
              <Icon name="arrowRight" size={18} />
            </a>
            <a href="/locations" className={cx("glass", ui.btn, ui.btnGlass)}>
              <Icon name="pin" size={18} />
              {t.nav.locations}
            </a>
          </div>
        </main>
        <CategoryNav label={sp.nav} anchors />
      </Section>

      <Section id="directions" minHeight={0} innerClassName={s.inner} labelledBy="directions-title">
        <SectionHead num="01" label={sp.nav} title={sp.allCategories} titleId="directions-title" />
        <div className={s.blocks}>
          {categories.map((c, i) => {
            const priced = c.prices.find((p) => !isNegotiable(p.price));
            const popular = landingsOf(c.slug);
            return (
              <article key={c.slug} id={c.slug} className={cx("glass", s.block)} data-reveal aria-labelledby={`${c.slug}-title`}>
                <div className={s.blockHead}>
                  <div className={s.blockTop}>
                    <IconTile icon={c.icon} />
                    <span className={s.blockNum}>{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h2 id={`${c.slug}-title`} className={s.blockTitle}>
                    <a href={categoryPath(c.slug)}>{c.title}</a>
                  </h2>
                  <p className={s.blockText}>{c.lead}</p>
                  <ul className={s.formatChips} aria-label={sp.formats}>
                    {c.formats.map((f) => (
                      <li key={f} className={s.formatChip}>
                        <Icon name={workFormats[f].icon} size={16} />
                        {workFormats[f].title}
                      </li>
                    ))}
                  </ul>
                  <span className={s.blockPrice}>{formatPrice(priced ? priced.price : NEGOTIABLE)}</span>
                  <div className={s.blockLinks}>
                    <a href={categoryPath(c.slug)} className={s.back}>
                      {sp.more}
                      <Icon name="arrowRight" size={16} />
                      <span className="sr-only">: {c.title}</span>
                    </a>
                    <a href="#contact" className={s.discuss} data-prefill-category={c.slug} data-prefill-service="">
                      {sp.discuss}
                      <Icon name="arrowRight" size={16} />
                      <span className="sr-only">: {c.title}</span>
                    </a>
                  </div>
                  {popular.length > 0 && (
                    <ul className={s.linkChips}>
                      {popular.map((l) => (
                        <li key={l.slug}>
                          <a href={landingPath(l)} className={s.linkChip}>
                            {l.title}
                            <Icon name="arrowRight" size={14} />
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <ul className={s.blockItems} aria-label={`${sp.items}: ${c.title}`}>
                  {c.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </Section>

      <Contact t={t} num="02" title={sp.contactTitle} lead={sp.contactLead} />
    </>
  );
}
