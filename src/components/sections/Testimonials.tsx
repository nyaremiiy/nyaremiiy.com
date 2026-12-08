import type { Dictionary } from "@/src/i18n";
import { Section, SectionHead, cx } from "../ui";
import s from "./Testimonials.module.css";

/**
 * Turn the whole block on/off. While there are no real reviews yet, set this to
 * `false` and the section (and its menu-less anchor) disappears from the page.
 */
export const SHOW_TESTIMONIALS = false;

const isPlaceholder = (text: string) => /^\[.*\]$/.test(text);

export function Testimonials({ t, num }: { t: Dictionary; num: string }) {
  if (!SHOW_TESTIMONIALS) return null;
  const r = t.home.testimonials;
  return (
    <Section id="reviews" minHeight={0} innerClassName={s.inner} labelledBy="reviews-title">
      <SectionHead num={num} label={r.label} title={r.title} titleId="reviews-title" />
      <ul className={s.grid} data-reveal-stagger>
        {r.items.map((it, i) => (
          <li key={i} className={cx("glass", s.card)}>
            <span className={cx("shine", s.quote)} aria-hidden="true">
              “
            </span>
            <blockquote className={cx(s.text, isPlaceholder(it.text) && s.ph)}>{it.text}</blockquote>
            <p className={cx(s.author, isPlaceholder(it.author) && s.ph)}>{it.author}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
