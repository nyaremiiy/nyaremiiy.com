import type { Dictionary } from "@/src/i18n";
import { Icon, type IconName } from "../Icon";
import { IconTile, Section, SectionHead, cx } from "../ui";
import s from "./Services.module.css";

/** Icon per service card, same order as i18n `home.services.items`. */
const icons: IconName[] = ["pen", "grid", "cart", "bot", "spark", "server"];

export function Services({ t, num }: { t: Dictionary; num: string }) {
  const sv = t.home.services;
  return (
    <Section id="services" minHeight={0} innerClassName={s.inner} labelledBy="services-title">
      <SectionHead num={num} label={sv.label} title={sv.title} titleId="services-title" lead={sv.lead} />
      <ul className={s.grid} data-reveal-stagger>
        {sv.items.map((it, i) => (
          <li key={it.title} className={cx("glass", s.card)}>
            <div className={s.top}>
              <IconTile icon={icons[i]} />
              <h3 className={s.title}>{it.title}</h3>
            </div>
            <p className={s.text}>{it.text}</p>
            <div className={s.foot}>
              <span className={s.price}>{it.price}</span>
              <a href="#contact" className={s.discuss}>
                {sv.discuss}
                <Icon name="arrowRight" size={16} />
                <span className="sr-only">: {it.title}</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
