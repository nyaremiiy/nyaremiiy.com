import type { Dictionary } from "@/src/i18n";
import { profile } from "@/src/data/profile";
import { categoryPath, getCategory } from "@/src/data/services";
import { locationPath, locations, type Location } from "@/src/data/locations";
import { Icon } from "../Icon";
import { IconTile, Section, SectionHead, cx, ui } from "../ui";
import { Contact } from "../sections/Contact";
import { Faq } from "../sections/Faq";
import { Breadcrumbs } from "./Breadcrumbs";
import s from "./ServicePage.module.css";

/** /locations/<slug>: what I do on site in these towns, how a visit works, FAQ and the form. */
export function LocationPage({ t, loc }: { t: Dictionary; loc: Location }) {
  const lp = t.locationsPage;
  const sp = t.servicesPage;
  const others = locations.filter((l) => l.slug !== loc.slug);
  return (
    <>
      <Section id="location" minHeight={0} innerClassName={s.heroInner} labelledBy="location-title">
        <main id="main" className={s.hero}>
          <Breadcrumbs
            home={sp.home}
            trail={[
              { name: t.nav.locations, path: "/locations" },
              { name: loc.name, path: locationPath(loc.slug) },
            ]}
          />
          <h1 id="location-title" className={s.h1}>
            {loc.h1} <span className={cx("shine", s.shine)}>{loc.h1Shine}</span>
          </h1>
          <p className={s.lead}>{loc.lead}</p>
          <ul className={s.formatChips} aria-label={lp.places}>
            {loc.places.map((p) => (
              <li key={p} className={s.formatChip}>
                <Icon name="pin" size={16} />
                {p}
              </li>
            ))}
          </ul>
          <div className={s.ctas}>
            <a href={`tel:${profile.phone}`} className={cx(ui.btn, ui.btnGrad)}>
              <Icon name="phone" size={20} />
              {sp.call}
            </a>
            <a href={profile.telegram} target="_blank" rel="noopener noreferrer" className={cx("glass", ui.btn, ui.btnGlass)}>
              <Icon name="telegram" size={20} />
              {sp.telegram}
            </a>
            <a href="#contact" className={cx("glass", ui.btn, ui.btnGlass)}>
              {sp.order}
              <Icon name="arrowRight" size={18} />
            </a>
          </div>
        </main>
      </Section>

      <Section id="services" minHeight={0} innerClassName={s.inner} labelledBy="loc-services-title">
        <SectionHead num="01" label={sp.label} title={lp.services} titleId="loc-services-title" />
        <div className={s.aboutText} data-reveal>
          {loc.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <ul className={s.related} data-reveal-stagger>
          {loc.services.map((x) => {
            const c = getCategory(x.category);
            if (!c) return null;
            return (
              <li key={x.category}>
                <a href={categoryPath(c.slug)} className={cx("glass", s.card, s.linkCard)}>
                  <span className={s.blockTop}>
                    <IconTile icon={c.icon} />
                    <span className={s.cardTitle}>{c.title}</span>
                  </span>
                  <span className={s.cardText}>{x.text}</span>
                  <span className={s.back}>
                    {lp.open}
                    <Icon name="arrowRight" size={16} />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id="details" minHeight={0} innerClassName={s.inner} labelledBy="visit-title">
        <SectionHead num="02" label={sp.details} title={lp.visit} titleId="visit-title" />
        <div className={s.detailsGrid}>
          <article className={cx("glass", s.card)} data-reveal>
            <h3 className={s.cardTitle}>{lp.visit}</h3>
            <ul className={s.examples}>
              {loc.visit.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
            <div className={s.area}>
              <h4 className={s.areaTitle}>
                <Icon name="globe" size={16} />
                {lp.remoteTitle}
              </h4>
              <p className={s.areaNote}>{lp.remoteText}</p>
            </div>
          </article>
          <article className={cx("glass", s.card)} data-reveal>
            <h3 className={s.cardTitle}>{lp.examples}</h3>
            <p className={s.cardLead}>{lp.examplesLead}</p>
            <ul className={s.examples}>
              {loc.examples.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </article>
          <article className={cx("glass", s.card)} data-reveal>
            <h3 className={s.cardTitle}>{lp.places}</h3>
            <ul className={s.areaList}>
              {loc.places.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            {others.map((o) => (
              <a key={o.slug} href={locationPath(o.slug)} className={s.back}>
                {o.name}
                <Icon name="arrowRight" size={16} />
              </a>
            ))}
          </article>
        </div>
      </Section>

      <Faq t={t} num="03" items={loc.faq} title={lp.faq} />

      <Contact t={t} num="04" title={lp.contactTitle} lead={lp.contactLead} defaultFormat="onsite" defaultLocation={loc.formLocality} />
    </>
  );
}
