import type { Dictionary } from "@/src/i18n";
import { profile } from "@/src/data/profile";
import { Icon } from "../Icon";
import { Section, cx, ui } from "../ui";
import s from "./CvIntro.module.css";

/** Top of /cv: page title, resume PDF and professional profiles. */
export function CvIntro({ t }: { t: Dictionary }) {
  return (
    <Section id="cv" minHeight={0} innerClassName={s.inner} labelledBy="cv-title">
      <main id="main" className={s.main}>
        <h1 id="cv-title" className={s.h1}>
          CV <span className="shine">Nazar Yaremiiy</span>
        </h1>
        <p className={s.lead}>{t.footer.tagline}</p>
        <div className={s.actions}>
          <a href={profile.resume} download className={cx(ui.btn, ui.btnGrad)}>
            <Icon name="download" size={18} />
            {t.about.resume.download} PDF
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={cx("glass", ui.btn, ui.btnGlass)}>
            <Icon name="github" size={18} />
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={cx("glass", ui.btn, ui.btnGlass)}>
            <Icon name="linkedin" size={18} />
            LinkedIn
          </a>
        </div>
        <a href="/#services" className={s.back}>
          {t.cvPage.backHome}
          <Icon name="arrowRight" size={16} />
        </a>
      </main>
    </Section>
  );
}
