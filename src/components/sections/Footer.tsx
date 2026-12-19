import type { Dictionary } from "@/src/i18n";
import { profile } from "@/src/data/profile";
import { navItems } from "@/src/lib/nav";
import { categories, categoryPath } from "@/src/data/services";
import { locationPath, locations } from "@/src/data/locations";
import { Icon } from "../Icon";
import { Logo } from "../Logo";
import { Section, ui, cx } from "../ui";
import { contactLinks, isExternal } from "./Contact";
import s from "./Footer.module.css";

type LinkItem = ReturnType<typeof contactLinks>[keyof ReturnType<typeof contactLinks>];

function FooterLink({ l }: { l: LinkItem }) {
  return (
    <a href={l.href} className={s.link} {...(isExternal(l.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      <span className={s.linkIcon}>
        <Icon name={l.icon} size={18} />
      </span>
      <span className={s.linkText}>
        <span className={s.linkTitle}>{l.title}</span>
        <span className={s.linkValue}>{l.value}</span>
      </span>
    </a>
  );
}

export function Footer({ t }: { t: Dictionary }) {
  const f = t.footer;
  const links = contactLinks();
  return (
    <Section id="footer" as="footer" minHeight={0} innerClassName={s.inner}>
      <div className={cx("glass", s.card)} data-reveal>
        <div className={s.cols}>
          <div className={s.brand}>
            <Logo label={t.ui.home} size="lg" />
            <p className={s.tagline}>{f.tagline}</p>
            <div className={s.status}>
              <span className={cx("pulse", s.dot)} />
              {f.status}
            </div>
            <div className={s.ctas}>
              <a
                href={profile.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className={cx(ui.btn, ui.btnGrad, s.btnSm, s.btnMail)}
              >
                {f.emailMe}
                <Icon name="arrowRight" size={18} />
              </a>
              <a href="/cv" className={cx("glass", ui.btn, ui.btnGlass, s.btnSm, s.btnCv)}>
                {f.cv}
              </a>
            </div>
          </div>

          <div className={s.colContacts}>
            <h2 className={s.colTitle}>{f.contactsTitle}</h2>
            <div className={s.links}>
              <FooterLink l={links.telegram} />
              <FooterLink l={links.phone} />
              <FooterLink l={links.email} />
            </div>
          </div>

          <div className={s.colProfiles}>
            <h2 className={s.colTitle}>{f.profilesTitle}</h2>
            <div className={s.links}>
              <FooterLink l={links.linkedin} />
              <FooterLink l={links.github} />
            </div>
          </div>

          <nav aria-label="Послуги у футері" className={s.colServices}>
            <h2 className={s.colTitle}>{f.servicesTitle}</h2>
            {categories.map((c) => (
              <a key={c.slug} href={categoryPath(c.slug)} className={s.navLink}>
                {c.title}
              </a>
            ))}
          </nav>

          <nav aria-label="Навігація у футері" className={s.colNav}>
            <h2 className={s.colTitle}>{f.locationsTitle}</h2>
            <a href="/locations" className={s.navLink}>
              {t.nav.locations}
            </a>
            {locations.map((l) => (
              <a key={l.slug} href={locationPath(l.slug)} className={s.navLink}>
                {l.name}
              </a>
            ))}
            <h2 className={cx(s.colTitle, s.colTitleGap)}>{f.navTitle}</h2>
            {navItems.map((n) => (
              <a key={n.id} href={n.href} className={s.navLink}>
                {t.nav[n.id]}
              </a>
            ))}
          </nav>
        </div>

        <div className={s.bottom}>
          <span className={s.copy}>{f.copyright}</span>
          <a href="#top" className={cx("glass", s.toTop)}>
            {f.toTop}
            <Icon name="arrowUp" size={18} />
          </a>
        </div>
      </div>
      <div aria-hidden="true" className={cx("shine", s.bigName)} data-reveal="scale">
        {f.bigName}
      </div>
    </Section>
  );
}
