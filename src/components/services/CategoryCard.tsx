import { categoryPath, type Category } from "@/src/data/services";
import { Icon } from "../Icon";
import { cx } from "../ui";
import s from "../sections/Services.module.css";

/** Compact link card for a service direction (home page, related services). */
export function CategoryCard({ category: c, num }: { category: Category; num?: string }) {
  return (
    <a href={categoryPath(c.slug)} className={cx("glass", s.dir)}>
      {num && (
        <span className={s.dirNum} aria-hidden="true">
          {num}
        </span>
      )}
      <span className={s.dirIcon}>
        <Icon name={c.icon} size={22} />
      </span>
      <span className={s.dirText}>
        <span className={s.dirName}>{c.title}</span>
        <span className={s.dirShort}>{c.short}</span>
      </span>
      <Icon name="arrowRight" size={18} className={s.dirArrow} />
    </a>
  );
}
