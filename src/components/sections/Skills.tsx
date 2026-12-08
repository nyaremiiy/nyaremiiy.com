import type { Dictionary } from "@/src/i18n";
import { skillGroups, spokenLevels } from "@/src/data/skills";
import { Section, SectionHead, Tags, cx } from "../ui";
import s from "./Skills.module.css";

/** Every skill once, in group order (the old grouped cards repeated PHP, Python, Claude Code…). */
export function uniqueSkills(t: Dictionary) {
  return [...new Set(skillGroups.flatMap((g) => t.skills.groups[g.id].tags))];
}

export function Skills({ t, num }: { t: Dictionary; num: string }) {
  const k = t.skillsList;
  const spoken = t.skills.spoken;
  return (
    <Section id="skills" minHeight={0} innerClassName={s.inner} labelledBy="skills-title">
      <SectionHead num={num} label={k.label} title={k.title} titleId="skills-title" lead={k.lead} />
      <div className={cx("glass", s.card)} data-reveal>
        <Tags items={uniqueSkills(t)} />
      </div>
      <div className={cx("glass", s.card)} data-reveal>
        <h3 className={s.title}>{spoken.title}</h3>
        <div className={s.langs}>
          {spoken.items.map((l, i) => (
            <div key={l.name} className={s.lang}>
              <div className={s.langRow}>
                <span className={s.langName}>{l.name}</span>
                <span className={s.langLevel}>{l.level}</span>
              </div>
              <div aria-hidden="true" className={s.meter}>
                {Array.from({ length: 5 }, (_, n) => (
                  <span key={n} className={n < spokenLevels[i] ? s.segOn : s.segOff} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
