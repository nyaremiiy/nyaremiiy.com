import type { Dictionary } from "@/src/i18n";
import type { IconName } from "../Icon";
import { IconTile, Section, SectionHead, cx } from "../ui";
import s from "./Advantages.module.css";

/** Same order as i18n `home.advantages.items`. */
const icons: IconName[] = ["user", "clock", "globe", "check", "spark", "briefcase"];

export function Advantages({ t, num }: { t: Dictionary; num: string }) {
  const a = t.home.advantages;
  return (
    <Section id="advantages" minHeight={0} innerClassName={s.inner} labelledBy="advantages-title">
      <SectionHead num={num} label={a.label} title={a.title} titleId="advantages-title" />
      <ul className={s.grid} data-reveal-stagger>
        {a.items.map((it, i) => (
          <li key={it.title} className={cx("glass", s.item)}>
            <IconTile icon={icons[i]} />
            <div>
              <h3 className={s.title}>{it.title}</h3>
              <p className={s.text}>{it.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
