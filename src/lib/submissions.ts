import "server-only";
import { randomUUID } from "node:crypto";
import { appendFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import type { ContactPayload, LeadMeta } from "./contact";

/** A stored request. Select values are stored as readable titles. */
export type Submission = ContactPayload & {
  id: string;
  /** ISO date-time (server clock). */
  createdAt: string;
  /** Page the form was sent from (path + query). */
  source?: string;
  meta?: LeadMeta;
  /** Saved photo files, relative to UPLOADS_DIR. */
  photos?: string[];
  userAgent?: string;
};

/**
 * Where submissions are stored: one JSON object per line (JSON Lines).
 * Override with SUBMISSIONS_FILE. The default folder `data/` is git-ignored and is
 * never served to the web (it is outside /public).
 */
export const SUBMISSIONS_FILE = process.env.SUBMISSIONS_FILE ?? path.join(/* turbopackIgnore: true */ process.cwd(), "data", "submissions.jsonl");
export const UPLOADS_DIR = process.env.UPLOADS_DIR ?? path.join(path.dirname(SUBMISSIONS_FILE), "uploads");

export type Photo = { bytes: Uint8Array; ext: string; mime: string };

export function newSubmissionId() {
  return randomUUID();
}

/** Saves photos as <uploads>/<submission id>/<n>.<ext>; names never come from the client. */
export async function savePhotos(id: string, photos: Photo[]): Promise<string[]> {
  if (photos.length === 0) return [];
  const dir = path.join(UPLOADS_DIR, id);
  await mkdir(dir, { recursive: true });
  const names: string[] = [];
  for (const [i, p] of photos.entries()) {
    const name = `${i + 1}.${p.ext}`;
    await writeFile(path.join(/* turbopackIgnore: true */ dir, name), p.bytes, { mode: 0o640 });
    names.push(`${id}/${name}`);
  }
  return names;
}

export async function saveSubmission(input: Omit<Submission, "createdAt">): Promise<Submission> {
  const submission: Submission = { ...input, createdAt: new Date().toISOString() };
  await mkdir(path.dirname(SUBMISSIONS_FILE), { recursive: true });
  await appendFile(SUBMISSIONS_FILE, JSON.stringify(submission) + "\n", "utf8");
  return submission;
}

/**
 * Optional: forward the request to your own Telegram chat (free Bot API).
 * Enabled only when TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID are set; otherwise does nothing.
 * Never throws: the request is already saved to the file.
 */
export async function notifyTelegram(s: Submission, photos: Photo[]) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return;
  const api = (method: string) => `https://api.telegram.org/bot${token}/${method}`;
  const utm = Object.entries(s.meta?.utm ?? {})
    .map(([k, v]) => `${k.replace("utm_", "")}=${v}`)
    .join(", ");
  const lines = [
    "🆕 Нова заявка",
    `Ім'я: ${s.name}`,
    `Контакт: ${s.contact}`,
    s.contactMethod && `Зв'язок: ${s.contactMethod}`,
    s.contactTime && `Час: ${s.contactTime}`,
    s.category && `Напрямок: ${s.category}`,
    s.service && `Послуга: ${s.service}`,
    s.format && `Формат: ${s.format}`,
    s.location && `Населений пункт: ${s.location}`,
    s.message && `\n${s.message}\n`,
    s.photos?.length ? `Фото: ${s.photos.length}` : "",
    `Сторінка: ${s.source ?? "—"}`,
    s.meta?.referrer && `Джерело: ${s.meta.referrer}`,
    utm && `UTM: ${utm}`,
    `Час заявки: ${new Date(s.createdAt).toLocaleString("uk-UA", { timeZone: "Europe/Kyiv" })}`,
  ].filter(Boolean);
  try {
    await fetch(api("sendMessage"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chat, text: lines.join("\n").slice(0, 4000), disable_web_page_preview: true }),
    });
    for (const p of photos) {
      const fd = new FormData();
      fd.append("chat_id", chat);
      fd.append("document", new Blob([p.bytes as BlobPart], { type: p.mime }), `photo.${p.ext}`);
      await fetch(api("sendDocument"), { method: "POST", body: fd });
    }
  } catch (err) {
    console.error("[contact] telegram notification failed", err);
  }
}
