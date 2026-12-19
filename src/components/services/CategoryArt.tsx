import type { ReactNode } from "react";
import s from "./CategoryArt.module.css";

/*
 * Line illustrations for the service directions. Inline SVG (no extra requests, a few KB),
 * drawn with the site's tokens so they follow the light / dark theme:
 *   .ln  base line (ink)       .sf  soft fill (chip)      .ac  accent gradient line
 *   .af  accent gradient fill  .led blinking indicator    .dim faint detail
 */

type Scene = (g: string) => ReactNode;

const grid = (
  <g className={s.dim}>
    {Array.from({ length: 9 }, (_, i) => (
      <path key={`v${i}`} d={`M${20 + i * 40} 10V250`} />
    ))}
    {Array.from({ length: 7 }, (_, i) => (
      <path key={`h${i}`} d={`M10 ${10 + i * 40}H350`} />
    ))}
  </g>
);

const scenes: Record<string, Scene> = {
  "web-development": (g) => (
    <>
      <rect x="48" y="40" width="264" height="180" rx="18" className={s.sf} />
      <rect x="48" y="40" width="264" height="180" rx="18" className={s.ln} />
      <path d="M48 72H312" className={s.ln} />
      <circle cx="68" cy="56" r="4" className={s.af} fill={`url(#${g})`} />
      <circle cx="82" cy="56" r="4" className={s.ln} />
      <circle cx="96" cy="56" r="4" className={s.ln} />
      <rect x="120" y="50" width="120" height="12" rx="6" className={s.ln} />
      <rect x="68" y="90" width="120" height="14" rx="7" className={s.af} fill={`url(#${g})`} />
      <path d="M68 118H220M68 132H200" className={s.ln} />
      <rect x="68" y="150" width="70" height="26" rx="13" className={s.ac} stroke={`url(#${g})`} />
      <rect x="216" y="90" width="76" height="86" rx="12" className={s.sf} />
      <rect x="216" y="90" width="76" height="86" rx="12" className={s.ln} />
      <path d="M232 150l14-18 12 12 8-8 12 14" className={s.ac} stroke={`url(#${g})`} />
      <path d="M68 196H292" className={s.dim} />
      <path d="M262 18l-12 12 12 12M298 18l12 12-12 12" className={s.ac} stroke={`url(#${g})`} />
    </>
  ),
  programming: (g) => (
    <>
      <rect x="36" y="56" width="170" height="150" rx="16" className={s.sf} />
      <rect x="36" y="56" width="170" height="150" rx="16" className={s.ln} />
      <path d="M36 84H206" className={s.ln} />
      <path d="M56 106l14 10-14 10" className={s.ac} stroke={`url(#${g})`} />
      <path d="M80 126H130M56 148H160M56 166H120M56 184H146" className={s.ln} />
      <rect x="226" y="40" width="104" height="64" rx="18" className={s.af} fill={`url(#${g})`} />
      <path d="M246 104l-8 18 24-18" className={s.af} fill={`url(#${g})`} />
      <circle cx="258" cy="72" r="5" fill="#fff" />
      <circle cx="278" cy="72" r="5" fill="#fff" />
      <circle cx="298" cy="72" r="5" fill="#fff" />
      <circle cx="258" cy="170" r="14" className={s.ln} />
      <circle cx="312" cy="150" r="10" className={s.ln} />
      <circle cx="306" cy="208" r="12" className={s.ac} stroke={`url(#${g})`} />
      <path d="M206 150H244M270 164l32-10M266 182l30 18" className={s.ln} />
      <circle cx="258" cy="170" r="4" className={s.led} fill={`url(#${g})`} />
    </>
  ),
  "computer-repair": (g) => (
    <>
      <rect x="40" y="46" width="190" height="126" rx="14" className={s.sf} />
      <rect x="40" y="46" width="190" height="126" rx="14" className={s.ln} />
      <rect x="54" y="60" width="162" height="98" rx="8" className={s.ln} />
      <path d="M135 172v26M100 206h70" className={s.ln} />
      <path d="M70 128l26-30 22 18 30-36 24 22" className={s.ac} stroke={`url(#${g})`} />
      <rect x="250" y="40" width="74" height="176" rx="12" className={s.sf} />
      <rect x="250" y="40" width="74" height="176" rx="12" className={s.ln} />
      <circle cx="287" cy="150" r="24" className={s.ln} />
      <path d="M287 150c0-14 10-20 18-14M287 150c-14 0-20 10-14 18M287 150c0 14-10 20-18 14M287 150c14 0 20-10 14-18" className={s.ac} stroke={`url(#${g})`} />
      <path d="M266 62h42M266 76h42M266 90h28" className={s.ln} />
      <circle cx="306" cy="198" r="4" className={s.led} fill={`url(#${g})`} />
      <rect x="64" y="216" width="142" height="16" rx="8" className={s.ln} />
    </>
  ),
  electronics: (g) => (
    <>
      <rect x="40" y="70" width="230" height="150" rx="14" className={s.sf} />
      <rect x="40" y="70" width="230" height="150" rx="14" className={s.ln} />
      <rect x="124" y="114" width="62" height="62" rx="8" className={s.ln} />
      <path d="M134 104v10M150 104v10M166 104v10M134 176v10M150 176v10M166 176v10M114 130h10M114 146h10M114 162h10M186 130h10M186 146h10M186 162h10" className={s.ln} />
      <path d="M60 100h40v30h14M60 196h44l10-20M250 96h-32v34h-22M250 200h-40l-14-24" className={s.ac} stroke={`url(#${g})`} />
      <circle cx="60" cy="100" r="5" className={s.ln} />
      <circle cx="60" cy="196" r="5" className={s.ln} />
      <circle cx="250" cy="96" r="5" className={s.ln} />
      <circle cx="250" cy="200" r="5" className={s.ln} />
      <path d="M262 30l58 58-14 14-58-58z" className={s.sf} />
      <path d="M262 30l58 58-14 14-58-58z" className={s.ln} />
      <path d="M248 44l-30 30" className={s.ac} stroke={`url(#${g})`} />
      <circle cx="214" cy="78" r="5" className={s.led} fill={`url(#${g})`} />
      <path d="M200 64l-8-8M204 92l-10 4M226 92l4 10" className={s.ac} stroke={`url(#${g})`} />
    </>
  ),
  engineering: (g) => (
    <>
      <rect x="92" y="60" width="140" height="160" rx="12" className={s.sf} />
      <rect x="92" y="60" width="140" height="160" rx="12" className={s.ln} />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d={`M92 ${82 + i * 18}h-14M232 ${82 + i * 18}h14`} className={s.ln} />
      ))}
      <rect x="122" y="104" width="80" height="60" rx="8" className={s.af} fill={`url(#${g})`} />
      <path d="M140 124h44M140 136h30M140 148h38" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".85" />
      <rect x="132" y="70" width="60" height="22" rx="4" className={s.ln} />
      <path d="M138 82h8l4-6 4 12 4-6h8" className={s.ac} stroke={`url(#${g})`} />
      <rect x="146" y="184" width="32" height="20" rx="4" className={s.ln} />
      <path d="M262 74a30 30 0 0 1 0 42M276 60a50 50 0 0 1 0 70" className={s.ac} stroke={`url(#${g})`} />
      <circle cx="254" cy="95" r="4" className={s.led} fill={`url(#${g})`} />
      <circle cx="46" cy="180" r="18" className={s.ln} />
      <path d="M46 168v12l8 6" className={s.ac} stroke={`url(#${g})`} />
      <path d="M64 180h14" className={s.ln} />
    </>
  ),
  networking: (g) => (
    <>
      <rect x="96" y="150" width="168" height="52" rx="14" className={s.sf} />
      <rect x="96" y="150" width="168" height="52" rx="14" className={s.ln} />
      <path d="M126 150l-14-48M234 150l14-48" className={s.ln} />
      <circle cx="132" cy="176" r="4" className={s.led} fill={`url(#${g})`} />
      <circle cx="150" cy="176" r="4" className={s.ln} />
      <circle cx="168" cy="176" r="4" className={s.ln} />
      <path d="M196 176h44" className={s.ln} />
      <path d="M140 92a56 56 0 0 1 80 0M120 70a86 86 0 0 1 120 0M160 114a26 26 0 0 1 40 0" className={s.ac} stroke={`url(#${g})`} />
      <circle cx="180" cy="128" r="5" className={s.af} fill={`url(#${g})`} />
      <rect x="28" y="60" width="46" height="34" rx="8" className={s.ln} />
      <rect x="290" y="60" width="44" height="64" rx="10" className={s.ln} />
      <rect x="30" y="200" width="40" height="28" rx="6" className={s.ln} />
      <path d="M74 80l40 70M290 92l-46 58M70 214h26" className={s.dim} />
      <path d="M264 186h40v40h28" className={s.ac} stroke={`url(#${g})`} />
      <rect x="320" y="216" width="18" height="20" rx="3" className={s.ln} />
    </>
  ),
  "video-surveillance": (g) => (
    <>
      <path d="M40 40v52h40" className={s.ln} />
      <rect x="80" y="64" width="130" height="56" rx="14" className={s.sf} transform="rotate(14 145 92)" />
      <rect x="80" y="64" width="130" height="56" rx="14" className={s.ln} transform="rotate(14 145 92)" />
      <circle cx="196" cy="112" r="16" className={s.ac} stroke={`url(#${g})`} />
      <circle cx="196" cy="112" r="6" className={s.af} fill={`url(#${g})`} />
      <path d="M212 120l110 60M206 132l70 100" className={s.ac} stroke={`url(#${g})`} opacity=".7" />
      <path d="M212 120l110 60-46 52z" fill={`url(#${g})`} opacity=".12" />
      <circle cx="104" cy="78" r="4" className={s.led} fill={`url(#${g})`} />
      <rect x="48" y="150" width="70" height="104" rx="14" className={s.sf} />
      <rect x="48" y="150" width="70" height="104" rx="14" className={s.ln} />
      <rect x="56" y="166" width="54" height="40" rx="6" className={s.ln} />
      <path d="M64 196l12-12 10 8 8-8 10 10" className={s.ac} stroke={`url(#${g})`} />
      <path d="M72 230h22" className={s.ln} />
    </>
  ),
  "smart-home": (g) => (
    <>
      <path d="M60 122L170 40l110 82" className={s.ln} />
      <path d="M80 110v110h180V110" className={s.sf} />
      <path d="M80 110v110h180V110" className={s.ln} />
      <rect x="104" y="150" width="44" height="70" rx="6" className={s.ln} />
      <path d="M198 136a20 20 0 1 1 28 18v10h-20v-10a20 20 0 0 1-8-18z" className={s.ac} stroke={`url(#${g})`} />
      <path d="M206 176h20" className={s.ln} />
      <circle cx="216" cy="140" r="5" className={s.led} fill={`url(#${g})`} />
      <circle cx="306" cy="80" r="24" className={s.ln} />
      <path d="M296 80h20M306 70v20" className={s.ac} stroke={`url(#${g})`} />
      <path d="M282 92l-22 22" className={s.dim} />
      <rect x="30" y="150" width="34" height="70" rx="17" className={s.ln} />
      <path d="M47 200v-34" className={s.ac} stroke={`url(#${g})`} />
      <circle cx="47" cy="204" r="7" className={s.af} fill={`url(#${g})`} />
      <path d="M290 220c0-30 20-40 30-60M300 196c10 0 18 4 22 12" className={s.ac} stroke={`url(#${g})`} />
    </>
  ),
  "backup-power": (g) => (
    <>
      <rect x="40" y="70" width="150" height="120" rx="16" className={s.sf} />
      <rect x="40" y="70" width="150" height="120" rx="16" className={s.ln} />
      <rect x="84" y="56" width="62" height="14" rx="5" className={s.ln} />
      <rect x="58" y="150" width="114" height="22" rx="8" className={s.af} fill={`url(#${g})`} />
      <path d="M122 92l-22 30h20l-8 22 26-32h-20l8-20z" className={s.ac} stroke={`url(#${g})`} />
      <path d="M190 130h50v-30h24" className={s.ac} stroke={`url(#${g})`} />
      <rect x="264" y="80" width="70" height="40" rx="10" className={s.ln} />
      <path d="M280 80l-8-24M318 80l8-24" className={s.ln} />
      <circle cx="282" cy="100" r="4" className={s.led} fill={`url(#${g})`} />
      <path d="M296 100h26" className={s.ln} />
      <path d="M190 160h70v40h30" className={s.ln} />
      <rect x="290" y="186" width="44" height="30" rx="6" className={s.ln} />
      <path d="M304 196l8 10 12-14" className={s.ac} stroke={`url(#${g})`} />
      <path d="M60 220h18M92 220h18M124 220h18" className={s.dim} />
    </>
  ),
};

/** Decorative illustration for a service direction (hidden from assistive tech). */
export function CategoryArt({ slug, className }: { slug: string; className?: string }) {
  const scene = scenes[slug];
  if (!scene) return null;
  const g = `art-grad-${slug}`;
  return (
    <svg viewBox="0 0 360 260" className={`${s.art} ${className ?? ""}`} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7c3aed" />
          <stop offset="1" stopColor="#c026d3" />
        </linearGradient>
      </defs>
      {grid}
      {scene(g)}
    </svg>
  );
}
