import { profile } from "@/src/data/profile";
import { Icon } from "./Icon";
import s from "./StickyCta.module.css";

/** Phones only: an always-visible "Write" button pinned to the bottom of the screen. */
export function StickyCta({ label }: { label: string }) {
  return (
    <div className={s.wrap}>
      <a href={profile.telegram} target="_blank" rel="noopener noreferrer" className={s.btn}>
        <Icon name="telegram" size={20} />
        {label}
      </a>
    </div>
  );
}
