import type { CSSProperties } from "react";
import type { Dictionary } from "@/src/i18n";
import { profile } from "@/src/data/profile";
import { categoryPath } from "@/src/data/services";
import { Icon, type IconName } from "../Icon";
import { Blobs, IconTile, ui, cx } from "../ui";
import s from "./Hero.module.css";

const pointIcons: IconName[] = ["code", "bot", "cpu"];
const bobs = ["", "d1", "d2"];
/** Where each hero card leads (same order as i18n `home.hero.points`). */
const pointLinks = [categoryPath("web-development"), categoryPath("programming"), categoryPath("electronics")];

export function Hero({ t }: { t: Dictionary }) {
  const h = t.home.hero;
  return (
    <div className={ui.section} style={{ "--min-h": "760px" } as CSSProperties}>
      <Blobs />
      <main id="main" className={s.main}>
        <div className={s.copy}>
          <div className={cx("glass", s.status)}>
            <span className={cx("pulse", s.dot)} />
            {h.status}
          </div>
          <h1 className={s.h1}>
            {h.title} <span className={cx("shine", s.shine)}>{h.titleShine}</span>
          </h1>
          <p className={s.lead}>{h.lead}</p>
          <div className={s.ctas}>
            <a href={profile.telegram} target="_blank" rel="noopener noreferrer" className={cx(ui.btn, s.ctaPrimary)}>
              <Icon name="telegram" size={20} />
              {h.ctaTelegram}
            </a>
            <a href="#work" className={cx("glass", ui.btn, ui.btnGlass)}>
              {h.ctaWork}
              <Icon name="arrowRight" size={18} />
            </a>
          </div>
        </div>

        <ul className={s.cards}>
          {h.points.map((p, i) => (
            <li key={p.title} className={cx("bob", bobs[i])}>
              <a href={pointLinks[i]} className={cx("glass", s.card)}>
                <IconTile icon={pointIcons[i]} className={s.cardIcon} />
                <span className={s.cardBody}>
                  <span className={s.cardTitle}>{p.title}</span>
                  <span className={s.cardText}>{p.text}</span>
                </span>
                <span className={s.cardArrow} aria-hidden="true">
                  <Icon name="arrowRight" size={18} />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
