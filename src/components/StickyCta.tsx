import { profile } from "@/src/data/profile";
import { Icon } from "./Icon";
import s from "./StickyCta.module.css";

type Props = {
  label: string;
  /** On-site service pages: call / Telegram / request instead of a single Telegram button. */
  quick?: { call: string; order: string };
};

/*
 * Hides the bar while the contact form is on screen, so it never covers the fields or the
 * submit button. A plain inline script (no hydration needed), like the scroll reveal.
 */
const hideScript = `(function(){var bar=document.getElementById('sticky-cta');var t=document.querySelector('#contact form');
if(!bar||!t||!('IntersectionObserver' in window))return;
new IntersectionObserver(function(e){bar.toggleAttribute('data-hidden',e[0].isIntersecting)},{rootMargin:'0px 0px -20% 0px'}).observe(t)})();`;

/** Phones only: a compact contact bar pinned to the bottom of the screen. */
export function StickyCta({ label, quick }: Props) {
  return (
    <>
      <div id="sticky-cta" className={s.wrap}>
        {quick ? (
          <div className={s.quick}>
            <a href={`tel:${profile.phone}`} className={s.side} aria-label={`${quick.call}: ${profile.phoneDisplay}`}>
              <Icon name="phone" size={20} />
              <span>{quick.call}</span>
            </a>
            <a href={profile.telegram} target="_blank" rel="noopener noreferrer" className={`${s.btn} ${s.main}`}>
              <Icon name="telegram" size={20} />
              Telegram
            </a>
            <a href="#contact" className={s.side}>
              <Icon name="send" size={20} />
              <span>{quick.order}</span>
            </a>
          </div>
        ) : (
          <a href={profile.telegram} target="_blank" rel="noopener noreferrer" className={s.btn}>
            <Icon name="telegram" size={20} />
            {label}
          </a>
        )}
      </div>
      <script dangerouslySetInnerHTML={{ __html: hideScript }} />
    </>
  );
}
