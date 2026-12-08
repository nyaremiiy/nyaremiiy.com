import type { Metadata } from "next";
import { getDictionary } from "@/src/i18n";
import { profile } from "@/src/data/profile";
import { SiteShell } from "@/src/components/SiteShell";
import { Icon } from "@/src/components/Icon";
import { Section, cx, ui } from "@/src/components/ui";
import s from "@/src/components/sections/NotFound.module.css";

const t = getDictionary();

export const metadata: Metadata = { title: t.meta.notFoundTitle, robots: { index: false, follow: true } };

export default function NotFound() {
  const n = t.notFound;
  return (
    <SiteShell>
      <Section id="not-found" minHeight={0} innerClassName={s.inner} labelledBy="nf-title">
        <main id="main" className={s.main}>
          <div className={cx("shine", s.code)} aria-hidden="true">
            {n.code}
          </div>
          <h1 id="nf-title" className={s.h1}>
            {n.title}
          </h1>
          <p className={s.text}>{n.text}</p>
          <div className={s.actions}>
            <a href="/" className={cx(ui.btn, ui.btnGrad)}>
              {n.home}
            </a>
            <a href={profile.telegram} target="_blank" rel="noopener noreferrer" className={cx("glass", ui.btn, ui.btnGlass)}>
              <Icon name="telegram" size={18} />
              {n.telegram}
            </a>
          </div>
        </main>
      </Section>
    </SiteShell>
  );
}
