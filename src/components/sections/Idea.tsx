import type { Dictionary } from "@/src/i18n";
import { profile } from "@/src/data/profile";
import { Icon } from "../Icon";
import { Section, cx } from "../ui";
import s from "./Idea.module.css";

/** "Have an idea?" — custom software, devices, prototypes and automation. */
export function Idea({ t, num }: { t: Dictionary; num: string }) {
  const it = t.home.idea;
  return (
    <Section id="idea" minHeight={0} labelledBy="idea-title">
      <div className={s.panel} data-reveal="scale">
        <div aria-hidden="true" className={cx("blob", s.blobA)} />
        <div aria-hidden="true" className={cx("blob b2", s.blobB)} />
        <div className={s.copy}>
          <div className={s.label}>
            <span className={s.labelNum}>{num}</span>
            <span aria-hidden="true">{"//"}</span>
            <span>{it.label}</span>
          </div>
          <h2 id="idea-title" className={s.title}>
            {it.title}
          </h2>
          <p className={s.lead}>{it.lead}</p>
          <div className={s.ctas}>
            <a href="#contact" className={s.cta} data-prefill-category="idea" data-prefill-service="">
              <Icon name="spark" size={20} />
              {it.cta}
            </a>
            <a href={profile.telegram} target="_blank" rel="noopener noreferrer" className={s.ctaGhost}>
              <Icon name="telegram" size={20} />
              {it.telegram}
            </a>
          </div>
        </div>
        <div className={s.side}>
          <ul className={s.points}>
            {it.points.map((p) => (
              <li key={p} className={s.point}>
                <span className={s.check}>
                  <Icon name="check" size={16} strokeWidth={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <p className={s.note}>{it.note}</p>
        </div>
      </div>
    </Section>
  );
}
