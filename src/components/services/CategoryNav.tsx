import { categories, categoryPath } from "@/src/data/services";
import { Icon } from "../Icon";
import { cx } from "../ui";
import s from "./ServicePage.module.css";

/**
 * Horizontal strip of all directions (scrolls sideways on phones).
 * `current` marks the active page; `anchors` links to sections of /services instead.
 */
export function CategoryNav({ label, current, anchors }: { label: string; current?: string; anchors?: boolean }) {
  return (
    <nav aria-label={label} className={s.catNav}>
      <ul className={s.catList}>
        {categories.map((c) => (
          <li key={c.slug}>
            <a
              href={anchors ? `#${c.slug}` : categoryPath(c.slug)}
              className={cx("glass", s.catLink)}
              aria-current={c.slug === current ? "page" : undefined}
            >
              <Icon name={c.icon} size={16} />
              {c.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
