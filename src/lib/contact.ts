/** Contact-form validation shared by the client form and /api/contact. */

export type ContactPayload = {
  name: string;
  contact: string;
  message: string;
  /** Optional details (empty string when not chosen). */
  category: string;
  service: string;
  format: string;
  location: string;
  contactMethod: string;
  contactTime: string;
};
export type ContactField = keyof ContactPayload | "photos";
export type ContactErrorCode =
  | "nameRequired"
  | "contactRequired"
  | "contactInvalid"
  | "messageTooLong"
  | "locationRequired"
  | "fieldTooLong"
  | "fieldInvalid"
  | "photosTooMany"
  | "photoTooLarge"
  | "photoInvalid";
export type ContactErrors = Partial<Record<ContactField, ContactErrorCode>>;

export const MESSAGE_MAX = 5000;
const SHORT_MAX = 150;

/** Photo upload limits (checked in the browser and again on the server). */
export const PHOTOS_MAX = 5;
export const PHOTO_MAX_BYTES = 8 * 1024 * 1024;
export const PHOTO_ACCEPT = "image/jpeg,image/png,image/webp,image/heic,image/heif";

/** How to get back to the client. Ids are sent by the form; titles are stored. */
export const contactMethods = [
  { id: "telegram", title: "Telegram" },
  { id: "phone", title: "Дзвінок" },
  { id: "viber", title: "Viber" },
] as const;

/** When it is convenient to be contacted. */
export const contactTimes = [
  { id: "any", title: "Будь-коли" },
  { id: "morning", title: "Зранку (9–12)" },
  { id: "day", title: "Вдень (12–17)" },
  { id: "evening", title: "Ввечері (17–21)" },
  { id: "weekend", title: "У вихідні" },
] as const;

const TELEGRAM = /^(@|https?:\/\/t\.me\/|t\.me\/)?[a-zA-Z][a-zA-Z0-9_]{4,31}$/;
const PHONE_CHARS = /^\+?[\d\s()-]+$/;

export function normalize(input: Partial<Record<string, unknown>>): ContactPayload {
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  return {
    name: str(input.name),
    contact: str(input.contact),
    message: str(input.message),
    category: str(input.category),
    service: str(input.service),
    format: str(input.format),
    location: str(input.location),
    contactMethod: str(input.contactMethod),
    contactTime: str(input.contactTime),
  };
}

/** A phone number (10–15 digits) or a Telegram username / t.me link. */
export function isPhoneOrTelegram(value: string) {
  if (PHONE_CHARS.test(value)) {
    const digits = value.replace(/\D/g, "").length;
    return digits >= 10 && digits <= 15;
  }
  return TELEGRAM.test(value);
}

/**
 * Rules (only two fields are required):
 * - name is required;
 * - "phone or Telegram" is required and must look like one of them;
 * - the locality is required only for an on-site visit;
 * - everything else is optional, but must be one of the offered values / not too long.
 */
export function validateContact(p: ContactPayload): ContactErrors {
  const errors: ContactErrors = {};
  if (p.name.length < 2 || p.name.length > 100) errors.name = "nameRequired";
  if (!p.contact) errors.contact = "contactRequired";
  else if (!isPhoneOrTelegram(p.contact)) errors.contact = "contactInvalid";
  for (const k of ["category", "service", "format"] as const) if (p[k].length > SHORT_MAX) errors[k] = "fieldTooLong";
  if (p.format === "onsite" && !p.location) errors.location = "locationRequired";
  else if (p.location.length > SHORT_MAX) errors.location = "fieldTooLong";
  if (p.contactMethod && !contactMethods.some((m) => m.id === p.contactMethod)) errors.contactMethod = "fieldInvalid";
  if (p.contactTime && !contactTimes.some((m) => m.id === p.contactTime)) errors.contactTime = "fieldInvalid";
  if (p.message.length > MESSAGE_MAX) errors.message = "messageTooLong";
  return errors;
}

/** Browser-side photo check (the server re-checks the actual file bytes). */
export function validatePhotos(files: { size: number; type: string }[]): ContactErrorCode | undefined {
  if (files.length > PHOTOS_MAX) return "photosTooMany";
  if (files.some((f) => f.size > PHOTO_MAX_BYTES)) return "photoTooLarge";
  if (files.some((f) => f.type && !PHOTO_ACCEPT.split(",").includes(f.type))) return "photoInvalid";
  return undefined;
}

/** Attribution sent with a request (no personal data). */
export type LeadMeta = {
  page: string;
  landing: string;
  referrer: string;
  utm: Partial<Record<"utm_source" | "utm_medium" | "utm_campaign" | "utm_term" | "utm_content", string>>;
};

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

/** Keeps only known keys, trimmed to sane lengths (the values come from the browser). */
export function normalizeMeta(input: unknown): LeadMeta {
  const o = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const utmIn = (o.utm && typeof o.utm === "object" ? o.utm : {}) as Record<string, unknown>;
  const utm: LeadMeta["utm"] = {};
  for (const k of UTM_KEYS) {
    const v = str(utmIn[k], 100);
    if (v) utm[k] = v;
  }
  return { page: str(o.page, 300), landing: str(o.landing, 300), referrer: str(o.referrer, 300), utm };
}
