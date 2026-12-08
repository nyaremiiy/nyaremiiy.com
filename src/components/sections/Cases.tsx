import Image from "next/image";
import type { Dictionary } from "@/src/i18n";
import { cases } from "@/src/data/cases";
import { Icon } from "../Icon";
import { Section, SectionHead, cx, ui } from "../ui";
import s from "./Cases.module.css";

/** Text in [SQUARE BRACKETS] is a placeholder to be filled in; it is shown highlighted. */
function Fill({ text }: { text: string }) {
  return /^\[.*\]$/.test(text) ? <mark className={s.placeholder}>{text}</mark> : <>{text}</>;
}

export function Cases({ t, num }: { t: Dictionary; num: string }) {
  const c = t.home.cases;
  return (
    <Section id="work" minHeight={0} innerClassName={s.inner} labelledBy="work-title">
      <SectionHead num={num} label={c.label} title={c.title} titleId="work-title" lead={c.lead} />
      <div className={s.list}>
        {cases.map((cs) => {
          const it = c.items[cs.id];
          return (
            <article key={cs.id} className={cx("glass", s.card)} data-reveal aria-labelledby={`case-${cs.id}`}>
              <div className={cx(s.frame, cs.mobile && s.frameMobile)}>
                <div className={s.bar} aria-hidden="true">
                  <span className={s.dot} />
                  <span className={s.dot} />
                  <span className={s.dot} />
                  <span className={s.address}>{cs.address}</span>
                </div>
                <Image
                  src={cs.image}
                  alt={it.alt}
                  width={cs.imageSize[0]}
                  height={cs.imageSize[1]}
                  sizes={cs.mobile ? "320px" : "(max-width: 900px) 92vw, 560px"}
                  quality={75}
                  className={s.img}
                />
              </div>

              <div className={s.body}>
                <div className={s.kicker}>{it.kicker}</div>
                <h3 id={`case-${cs.id}`} className={s.name}>
                  {it.name}
                </h3>
                <dl className={s.facts}>
                  <div className={s.fact}>
                    <dt>{c.task}</dt>
                    <dd>{it.task}</dd>
                  </div>
                  <div className={s.fact}>
                    <dt>{c.done}</dt>
                    <dd>{it.done}</dd>
                  </div>
                  <div className={s.fact}>
                    <dt>{c.result}</dt>
                    <dd>
                      <Fill text={it.result} />
                    </dd>
                  </div>
                </dl>
                <div className={s.actions}>
                  <a href={cs.url} className={cx(ui.btn, ui.btnGrad, s.btn)} target="_blank" rel="noopener noreferrer">
                    {c.visit}
                    <Icon name="external" size={18} />
                  </a>
                  {cs.github && (
                    <a href={cs.github} className={cx("glass", ui.btn, ui.btnGlass, s.btn)} target="_blank" rel="noopener noreferrer">
                      <Icon name="github" size={18} />
                      {c.github}
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
