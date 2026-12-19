import type { Crumb } from "@/src/lib/seo";
import s from "./ServicePage.module.css";

/** Visible breadcrumbs; the same trail is in the BreadcrumbList JSON-LD. */
export function Breadcrumbs({ home, trail }: { home: string; trail: Crumb[] }) {
  const all = [{ name: home, path: "/" }, ...trail];
  return (
    <nav aria-label="Хлібні крихти" className={s.crumbs}>
      <ol>
        {all.map((c, i) =>
          i === all.length - 1 ? (
            <li key={c.path} aria-current="page">
              {c.name}
            </li>
          ) : (
            <li key={c.path}>
              <a href={c.path}>{c.name}</a>
            </li>
          ),
        )}
      </ol>
    </nav>
  );
}
