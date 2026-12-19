import type { Dictionary } from "@/src/i18n";
import { profile } from "@/src/data/profile";
import {
  categoryPath,
  getCategory,
  landingPath,
  landingsOf,
  serviceArea,
  workFormats,
  type Category,
  type ServicePageData,
} from "@/src/data/services";
import type { Crumb } from "@/src/lib/seo";
import { cases } from "@/src/data/cases";
import { NEGOTIABLE, formatPrice } from "@/src/data/prices";
import { localityPage, locationPath } from "@/src/data/locations";
import { Icon } from "../Icon";
import { Section, SectionHead, cx, ui } from "../ui";
import { Contact } from "../sections/Contact";
import { Faq } from "../sections/Faq";
import { Breadcrumbs } from "./Breadcrumbs";
import { CategoryArt } from "./CategoryArt";
import { CategoryCard } from "./CategoryCard";
import { CategoryNav } from "./CategoryNav";
import s from "./ServicePage.module.css";

type Props = {
  t: Dictionary;
  page: ServicePageData;
  /** The category this page belongs to (itself for a category page). */
  category: Category;
  trail: Crumb[];
  /** Service pre-selected in the form (landing pages). */
  service?: string;
};

/**
 * One template for every category and landing page:
 * hero → about + list of works → examples, formats, area, price → FAQ → related → contact.
 */
export function ServicePage({ t, page, category, trail, service }: Props) {
  const sp = t.servicesPage;
  const isLanding = page !== category;
  const onsite = page.formats.includes("onsite");
  const popular = landingsOf(category.slug).filter((l) => l.slug !== page.slug);
  const prices = page.prices.length ? page.prices : [{ title: page.title, price: NEGOTIABLE, service }];
  const related = page.related.map(getCategory).filter((c): c is Category => !!c && c.slug !== page.slug);
  const prefill = { "data-prefill-category": category.slug, "data-prefill-service": service ?? "" };
  let n = 0;
  const num = () => String(++n).padStart(2, "0");

  return (
    <>
      <Section id="service" minHeight={0} innerClassName={s.heroInner} labelledBy="service-title">
        <div className={s.heroRow}>
        <main id="main" className={s.hero}>
          <Breadcrumbs home={sp.home} trail={trail} />
          <div className={cx("glass", s.kicker)}>
            <Icon name={category.icon} size={18} />
            {isLanding ? category.title : sp.label}
          </div>
          <h1 id="service-title" className={s.h1}>
            {page.h1} {page.h1Shine && <span className={cx("shine", s.shine)}>{page.h1Shine}</span>}
          </h1>
          <p className={s.lead}>{page.lead}</p>
          <ul className={s.formatChips} aria-label={sp.formats}>
            {page.formats.map((f) => (
              <li key={f} className={s.formatChip}>
                <Icon name={workFormats[f].icon} size={16} />
                {workFormats[f].title}
              </li>
            ))}
          </ul>
          <div className={s.ctas}>
            {onsite && (
              <a href={`tel:${profile.phone}`} className={cx(ui.btn, ui.btnGrad)}>
                <Icon name="phone" size={20} />
                {sp.call}
              </a>
            )}
            <a href={profile.telegram} target="_blank" rel="noopener noreferrer" className={cx(ui.btn, onsite ? cx("glass", ui.btnGlass) : ui.btnGrad)}>
              <Icon name="telegram" size={20} />
              {sp.telegram}
            </a>
            <a href="#contact" className={cx("glass", ui.btn, ui.btnGlass)} {...prefill}>
              {sp.order}
              <Icon name="arrowRight" size={18} />
            </a>
          </div>
        </main>
        <div className={cx("glass", s.artFrame)} data-reveal="scale">
          <CategoryArt slug={category.slug} />
        </div>
        </div>
        <CategoryNav label={sp.nav} current={category.slug} />
      </Section>

      <Section id="about" minHeight={0} innerClassName={s.inner} labelledBy="about-title">
        <SectionHead num={num()} label={sp.about} title={sp.items} titleId="about-title" />
        <div className={s.aboutGrid}>
          <div className={s.aboutText} data-reveal>
            {page.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {popular.length > 0 && (
              <nav aria-label={sp.popular} className={s.popular}>
                <h3 className={s.smallTitle}>{sp.popular}</h3>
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
              </nav>
            )}
            {isLanding && (
              <a href={categoryPath(category.slug)} className={s.back}>
                {sp.allCategories}: {category.title}
                <Icon name="arrowRight" size={16} />
              </a>
            )}
          </div>
          <ul className={cx("glass", s.checklist)} data-reveal-stagger>
            {page.items.map((it) => (
              <li key={it} className={s.check}>
                <span className={s.checkIcon}>
                  <Icon name="check" size={14} strokeWidth={3} />
                </span>
                {it}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="details" minHeight={0} innerClassName={s.inner} labelledBy="details-title">
        <SectionHead num={num()} label={sp.details} title={sp.detailsTitle} titleId="details-title" />
        <div className={s.detailsGrid}>
          <article className={cx("glass", s.card)} data-reveal>
            <h3 className={s.cardTitle}>{sp.examples}</h3>
            <p className={s.cardLead}>{sp.examplesLead}</p>
            <ul className={s.examples}>
              {page.examples.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </article>

          <article className={cx("glass", s.card)} data-reveal>
            <h3 className={s.cardTitle}>{sp.formats}</h3>
            <ul className={s.formats}>
              {page.formats.map((f) => (
                <li key={f} className={s.format}>
                  <span className={s.formatIcon}>
                    <Icon name={workFormats[f].icon} size={20} />
                  </span>
                  <span>
                    <span className={s.formatTitle}>{workFormats[f].title}</span>
                    <span className={s.formatText}>
                      {workFormats[f].text}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            {page.formats.includes("onsite") && (
              <div className={s.area}>
                <h4 className={s.areaTitle}>
                  <Icon name="pin" size={16} />
                  {sp.area}
                </h4>
                <ul className={s.areaList}>
                  {serviceArea.localities.map((l) => (
                    <li key={l}>{localityPage[l] ? <a href={locationPath(localityPage[l])}>{l}</a> : l}</li>
                  ))}
                </ul>
                <p className={s.areaNote}>{serviceArea.schedule}</p>
              </div>
            )}
          </article>

          <article className={cx("glass", s.card, s.priceCard)} data-reveal>
            <h3 className={s.cardTitle}>{sp.price}</h3>
            <ul className={s.prices}>
              {prices.map((p) => (
                <li key={p.title} className={s.priceRow}>
                  <span className={s.priceTitle}>{p.title}</span>
                  <span className={s.priceValue}>{formatPrice(p.price)}</span>
                  <a
                    href="#contact"
                    className={s.discuss}
                    data-prefill-category={category.slug}
                    data-prefill-service={p.service ?? service ?? ""}
                  >
                    {sp.discuss}
                    <Icon name="arrowRight" size={16} />
                    <span className="sr-only">: {p.title}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className={s.priceNote}>{page.priceNote}</p>
          </article>
        </div>
      </Section>

      {page.cases && page.cases.length > 0 && (
        <Section id="cases" minHeight={0} innerClassName={s.inner} labelledBy="cases-title">
          <SectionHead num={num()} label={t.home.cases.label} title={sp.cases} titleId="cases-title" lead={sp.casesLead} />
          <ul className={s.related} data-reveal-stagger>
            {cases
              .filter((c) => page.cases?.includes(c.id))
              .map((c) => {
                const it = t.home.cases.items[c.id];
                return (
                  <li key={c.id}>
                    <a href={c.url} target="_blank" rel="noopener noreferrer" className={cx("glass", s.card, s.linkCard)}>
                      <span className={s.caseKicker}>{it.kicker}</span>
                      <span className={s.cardTitle}>{it.name}</span>
                      <span className={s.cardText}>{it.task}</span>
                      <span className={s.back}>
                        {c.address}
                        <Icon name="external" size={16} />
                      </span>
                    </a>
                  </li>
                );
              })}
          </ul>
        </Section>
      )}

      <Faq t={t} num={num()} items={page.faq} title={sp.faq} />

      {related.length > 0 && (
        <Section id="related" minHeight={0} innerClassName={s.inner} labelledBy="related-title">
          <SectionHead num={num()} label={sp.related} title={sp.related} titleId="related-title" />
          <ul className={s.related} data-reveal-stagger>
            {related.map((c) => (
              <li key={c.slug}>
                <CategoryCard category={c} />
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Contact
        t={t}
        num={num()}
        title={sp.contactTitle}
        lead={sp.contactLead}
        defaultCategory={category.slug}
        defaultService={service}
      />
    </>
  );
}
