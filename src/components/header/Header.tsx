"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { Dictionary } from "@/src/i18n";
import { profile } from "@/src/data/profile";
import { navItems } from "@/src/lib/nav";
import { Icon } from "../Icon";
import { Logo } from "../Logo";
import { ThemeToggle } from "./ThemeToggle";
import s from "./Header.module.css";

type Props = { t: Dictionary };

export function Header({ t }: Props) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const openBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
      // keep focus inside the dialog
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const btn = openBtn.current;
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      btn?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  // close the menu if the viewport grows past the mobile breakpoint
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1100px)");
    const onChange = () => mq.matches && setMenuOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const close = () => setMenuOpen(false);

  // "/#id" on the home page: unlock scrolling first, then scroll smoothly.
  const goTo = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute("href") ?? "";
    const hash = href.startsWith("/#") ? href.slice(1) : href.startsWith("#") ? href : "";
    const target = hash && pathname === "/" ? document.getElementById(hash.slice(1)) : null;
    if (!target) return close();
    e.preventDefault();
    close();
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", hash);
      }),
    );
  };

  const current = (href: string) =>
    href === pathname || (href !== "/" && !href.includes("#") && pathname.startsWith(`${href}/`)) ? "page" : undefined;

  return (
    <header className={s.header}>
      <div className={`glass ${s.bar}`}>
        <Logo label={t.ui.home} />
        <nav aria-label="Головна навігація" className={s.nav}>
          {navItems.map((n) => (
            <a key={n.id} href={n.href} className={s.navLink} aria-current={current(n.href)} onClick={goTo}>
              {t.nav[n.id]}
            </a>
          ))}
        </nav>
        <div className={s.controls}>
          <ThemeToggle label={t.ui.theme} />
          <a href={profile.telegram} target="_blank" rel="noopener noreferrer" className={`${s.cta} ${s.desktopOnly}`}>
            <Icon name="telegram" size={18} />
            {t.ui.write}
          </a>
          <button
            ref={openBtn}
            type="button"
            className={`glass ${s.iconBtn} ${s.burger}`}
            aria-label={t.ui.menuOpen}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <Icon name="menu" size={20} />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={t.ui.menuOpen}
        className={`glass ${s.menu}`}
        hidden={!menuOpen}
      >
        <div className={s.menuTop}>
          <Logo label={t.ui.home} onClick={close} />
          <button ref={closeBtn} type="button" className={`glass ${s.iconBtn}`} aria-label={t.ui.menuClose} onClick={close}>
            <Icon name="close" size={20} />
          </button>
        </div>
        <nav aria-label="Мобільна навігація" className={s.menuNav}>
          {navItems.map((n, i) => (
            <a key={n.id} href={n.href} className={s.menuLink} aria-current={current(n.href)} onClick={goTo}>
              <span className={s.menuNum}>0{i + 1}</span>
              {t.nav[n.id]}
            </a>
          ))}
        </nav>
        <div className={s.menuFoot}>
          <a href={profile.telegram} target="_blank" rel="noopener noreferrer" className={`${s.cta} ${s.ctaWide}`}>
            <Icon name="telegram" size={20} />
            {t.ui.writeTelegram}
          </a>
        </div>
      </div>
    </header>
  );
}
