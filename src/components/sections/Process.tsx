import type { Dictionary } from "@/src/i18n";
import { Section, SectionHead, cx } from "../ui";
import s from "./Process.module.css";

export function Process({ t, num }: { t: Dictionary; num: string }) {
  const p = t.home.process;
  return (
    <Section id="process" minHeight={0} innerClassName={s.inner} labelledBy="process-title">
      <SectionHead num={num} label={p.label} title={p.title} titleId="process-title" />
      <ol className={s.steps} data-reveal-stagger>
        {p.steps.map((step, i) => (
          <li key={step.title} className={cx("glass", s.step)}>
            <span className={cx("shine", s.num)} aria-hidden="true">
              0{i + 1}
            </span>
            <h3 className={s.title}>{step.title}</h3>
            <p className={s.text}>{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
