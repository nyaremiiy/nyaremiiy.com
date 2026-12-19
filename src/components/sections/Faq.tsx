import type { Dictionary } from "@/src/i18n";
import { Icon } from "../Icon";
import { Section, SectionHead, cx } from "../ui";
import s from "./Faq.module.css";

type Props = {
  t: Dictionary;
  num: string;
  /** Overrides for service pages; the home page uses i18n `home.faq`. */
  items?: { q: string; a: string }[];
  title?: string;
};

/** Native <details> accordion: works without JavaScript and with the keyboard. */
export function Faq({ t, num, items, title }: Props) {
  const f = t.home.faq;
  return (
    <Section id="faq" minHeight={0} innerClassName={s.inner} labelledBy="faq-title">
      <SectionHead num={num} label={f.label} title={title ?? f.title} titleId="faq-title" />
      <div className={s.list} data-reveal-stagger>
        {(items ?? f.items).map((it) => (
          <details key={it.q} className={cx("glass", s.item)}>
            <summary className={s.q}>
              <span>{it.q}</span>
              <span className={s.icon} aria-hidden="true">
                <Icon name="plus" size={18} />
              </span>
            </summary>
            <p className={s.a}>{it.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
