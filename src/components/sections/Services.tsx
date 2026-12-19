import type { Dictionary } from "@/src/i18n";
import { categories, homeCardTargets } from "@/src/data/services";
import { formatPrice, prices, type PriceId } from "@/src/data/prices";
import { CategoryCard } from "../services/CategoryCard";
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
        {sv.items.map((it, i) => {
          const target = homeCardTargets[i];
          return (
            <li key={it.title} className={cx("glass", s.card)}>
              <div className={s.top}>
                <IconTile icon={icons[i]} />
                <h3 className={s.title}>
                  <a href={target.href} className={s.titleLink}>
                    {it.title}
                  </a>
                </h3>
              </div>
              <p className={s.text}>{it.text}</p>
              <div className={s.foot}>
                <span className={s.price}>{formatPrice(prices[it.priceId as PriceId])}</span>
                <a
                  href="#contact"
                  className={s.discuss}
                  data-prefill-category={target.category}
                  data-prefill-service={target.service}
                >
                  {sv.discuss}
                  <Icon name="arrowRight" size={16} />
                  <span className="sr-only">: {it.title}</span>
                </a>
              </div>
            </li>
          );
        })}
      </ul>

      <div className={s.directions}>
        <div className={s.dirHead}>
          <div>
            <h3 className={s.dirTitle}>{sv.directionsTitle}</h3>
            <p className={s.dirLead}>{sv.directionsLead}</p>
          </div>
          <a href="/services" className={s.all}>
            {sv.allServices}
            <Icon name="arrowRight" size={16} />
          </a>
        </div>
        <ul className={s.dirGrid} data-reveal-stagger>
          {categories.map((c, i) => (
            <li key={c.slug}>
              <CategoryCard category={c} num={String(i + 1).padStart(2, "0")} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
