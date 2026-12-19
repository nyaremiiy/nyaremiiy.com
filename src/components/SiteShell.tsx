import type { ReactNode } from "react";
import { getDictionary } from "@/src/i18n";
import { Header } from "./header/Header";
import { RevealObserver } from "./RevealObserver";
import { Tracking } from "./Tracking";
import { ScrollToTop } from "./ScrollToTop";
import { StickyCta } from "./StickyCta";
import { Footer } from "./sections/Footer";
import s from "./SiteShell.module.css";

/** Header, one continuous page background, footer and the floating buttons — shared by every page. */
type Props = {
  children: ReactNode;
  jsonLd?: object;
  /** Phones: call / Telegram / request bar instead of the single Telegram button (on-site services). */
  quickContact?: boolean;
  /** Service page context for the service_view analytics event. */
  view?: Record<string, string>;
};

export function SiteShell({ children, jsonLd, quickContact, view }: Props) {
  const t = getDictionary();
  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          // escape "<" so the JSON can never close the script tag
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      )}
      <a href="#main" className="skip-link">
        {t.ui.skip}
      </a>
      <Header t={t} />
      {/* One continuous background (grid + section blobs). Only this root clips. */}
      <div id="top" className={s.page}>
        {children}
        <Footer t={t} />
      </div>
      <ScrollToTop label={t.footer.toTop} />
      <StickyCta label={t.ui.write} quick={quickContact ? { call: t.ui.call, order: t.ui.order } : undefined} />
      <RevealObserver />
      <Tracking view={view} />
    </>
  );
}
