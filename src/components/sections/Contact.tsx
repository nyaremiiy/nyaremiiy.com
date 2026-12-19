import type { Dictionary } from "@/src/i18n";
import { profile } from "@/src/data/profile";
import { Icon, type IconName } from "../Icon";
import { Section, SectionHead, cx, ui } from "../ui";
import { formOptions } from "@/src/data/services";
import { ContactForm } from "./ContactForm";
import s from "./Contact.module.css";

/** Contact links used by the contact section and the footer. */
export function contactLinks() {
  return {
    telegram: { href: profile.telegram, icon: "telegram", title: "Telegram", value: profile.telegramHandle },
    phone: { href: `tel:${profile.phone}`, icon: "phone", title: "Телефон", value: profile.phoneDisplay },
    email: { href: `mailto:${profile.email}`, icon: "mail", title: "Email", value: profile.email },
    linkedin: { href: profile.linkedin, icon: "linkedin", title: "LinkedIn", value: profile.linkedinHandle },
    github: { href: profile.github, icon: "github", title: "GitHub", value: profile.githubHandle },
  } satisfies Record<string, { href: string; icon: IconName; title: string; value: string }>;
}

export function isExternal(href: string) {
  return href.startsWith("http");
}

type ContactProps = {
  t: Dictionary;
  num: string;
  /** Overrides for service pages. */
  title?: string;
  lead?: string;
  defaultCategory?: string;
  defaultService?: string;
  defaultFormat?: string;
  defaultLocation?: string;
};

export function Contact({ t, num, title, lead, defaultCategory, defaultService, defaultFormat, defaultLocation }: ContactProps) {
  const c = t.home.contact;
  const links = contactLinks();
  return (
    <Section id="contact" minHeight={0} innerClassName={s.inner} labelledBy="contact-title">
      <SectionHead num={num} label={c.label} titleId="contact-title" title={title ?? c.title} lead={lead ?? c.lead} />

      <div className={s.layout}>
        <div className={s.side} data-reveal>
          <a href={profile.telegram} target="_blank" rel="noopener noreferrer" className={cx(ui.btn, ui.btnGrad, s.telegram)}>
            <Icon name="telegram" size={22} />
            {c.telegram}
          </a>
          <p className={s.reply}>
            <span className={cx("pulse", s.replyDot)} aria-hidden="true" />
            {c.reply}
          </p>
          <p className={s.area}>
            <Icon name="pin" size={18} />
            <span>
              {c.area}{" "}
              <a href="/locations" className={s.areaLink}>
                {t.nav.locations}
              </a>
            </span>
          </p>
          <div className={s.direct}>
            {[links.phone, links.email].map((l) => (
              <a key={l.href} href={l.href} className={cx("glass", s.link)}>
                <span className={s.linkIcon}>
                  <Icon name={l.icon} size={20} />
                </span>
                <span className={s.linkText}>
                  <span className={s.linkTitle}>{l.title}</span>
                  <span className={s.linkValue}>{l.value}</span>
                </span>
              </a>
            ))}
          </div>
        </div>

        <ContactForm f={c.form} options={formOptions()} defaultCategory={defaultCategory} defaultService={defaultService}
          defaultFormat={defaultFormat}
          defaultLocation={defaultLocation}
        />
      </div>
    </Section>
  );
}
