import { NextResponse } from "next/server";
import {
  PHOTOS_MAX,
  PHOTO_MAX_BYTES,
  contactMethods,
  contactTimes,
  normalize,
  normalizeMeta,
  validateContact,
  type ContactErrors,
} from "@/src/lib/contact";
import { newSubmissionId, notifyTelegram, savePhotos, saveSubmission, type Photo } from "@/src/lib/submissions";
import { formCategoryTitle, workFormats, type FormatId } from "@/src/data/services";

export const runtime = "nodejs"; // needs the file system
export const dynamic = "force-dynamic";

/* Very small in-memory rate limit: 5 submissions per IP per 10 minutes. */
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  return recent.length > LIMIT;
}

/** Whole request: up to 5 photos × 8 MB plus the text fields. */
const BODY_MAX = PHOTOS_MAX * PHOTO_MAX_BYTES + 256 * 1024;
/** A person needs at least this long to fill the form. */
const MIN_FILL_MS = 2500;

/** Detects the image type from the file's first bytes (the browser's MIME type is not trusted). */
function sniffImage(b: Uint8Array): { ext: string; mime: string } | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { ext: "jpg", mime: "image/jpeg" };
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return { ext: "png", mime: "image/png" };
  const ascii = (from: number, to: number) => String.fromCharCode(...b.slice(from, to));
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return { ext: "webp", mime: "image/webp" };
  if (ascii(4, 8) === "ftyp" && /^(heic|heix|hevc|heim|heis|mif1|msf1)$/.test(ascii(8, 12))) return { ext: "heic", mime: "image/heic" };
  return null;
}

const ok = () => NextResponse.json({ ok: true });

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "local";
  if (rateLimited(ip)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > BODY_MAX) return NextResponse.json({ ok: false, error: "too_large" }, { status: 413 });

  // multipart (form with photos) or JSON (older clients)
  let fields: Record<string, unknown> = {};
  let files: File[] = [];
  try {
    if ((request.headers.get("content-type") ?? "").includes("multipart/form-data")) {
      const fd = await request.formData();
      for (const [k, v] of fd.entries()) if (typeof v === "string") fields[k] = v;
      files = fd.getAll("photos").filter((v): v is File => typeof v !== "string" && v.size > 0);
    } else {
      fields = (await request.json()) ?? {};
    }
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_body" }, { status: 400 });
  }

  // spam traps: hidden field filled, or sent faster than a person could. Pretend success.
  const elapsed = Number(fields.elapsed);
  if (fields.website || (Number.isFinite(elapsed) && elapsed < MIN_FILL_MS)) return ok();

  const payload = normalize(fields);
  const errors: ContactErrors = validateContact(payload);
  // lots of links in the message is a typical spam pattern
  if ((payload.message.match(/https?:\/\//g) ?? []).length > 3) return ok();

  const photos: Photo[] = [];
  if (files.length > PHOTOS_MAX) errors.photos = "photosTooMany";
  else
    for (const f of files) {
      if (f.size > PHOTO_MAX_BYTES) {
        errors.photos = "photoTooLarge";
        break;
      }
      const bytes = new Uint8Array(await f.arrayBuffer());
      const kind = sniffImage(bytes);
      if (!kind) {
        errors.photos = "photoInvalid";
        break;
      }
      photos.push({ bytes, ...kind });
    }

  if (Object.keys(errors).length > 0) return NextResponse.json({ ok: false, errors }, { status: 422 });

  let meta = normalizeMeta({});
  try {
    meta = normalizeMeta(typeof fields.meta === "string" ? JSON.parse(fields.meta) : fields.meta);
  } catch {
    /* bad meta is not a reason to lose the request */
  }

  const id = newSubmissionId();
  try {
    const saved = await saveSubmission({
      ...payload,
      id,
      // store readable titles instead of the slugs / ids the form sends
      category: formCategoryTitle(payload.category),
      format: workFormats[payload.format as FormatId]?.title ?? payload.format,
      contactMethod: contactMethods.find((m) => m.id === payload.contactMethod)?.title ?? "",
      contactTime: contactTimes.find((m) => m.id === payload.contactTime)?.title ?? "",
      source: meta.page || (typeof fields.source === "string" ? fields.source.slice(0, 300) : undefined),
      meta,
      photos: await savePhotos(id, photos),
      userAgent: request.headers.get("user-agent")?.slice(0, 300) ?? undefined,
    });
    await notifyTelegram(saved, photos);
  } catch (err) {
    console.error("[contact] failed to save submission", err);
    return NextResponse.json({ ok: false, error: "save_failed" }, { status: 500 });
  }

  return ok();
}
