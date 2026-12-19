/** Contact-form validation shared by the client form and /api/contact. */

export type ContactPayload = {
  name: string;
  contact: string;
  message: string;
  /** Optional service details (empty string when not chosen). */
  category: string;
  service: string;
  format: string;
  location: string;
};
export type ContactField = keyof ContactPayload;
export type ContactErrorCode =
  | "nameRequired"
  | "contactRequired"
  | "contactInvalid"
  | "messageTooLong"
  | "locationRequired"
  | "fieldTooLong";
export type ContactErrors = Partial<Record<ContactField, ContactErrorCode>>;

export const MESSAGE_MAX = 5000;
const SHORT_MAX = 150;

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
 * Rules:
 * - name is required;
 * - "phone or Telegram" is required and must look like one of them;
 * - category / service / format are optional;
 * - the locality is required only for an on-site visit;
 * - "describe the task" is optional.
 */
export function validateContact(p: ContactPayload): ContactErrors {
  const errors: ContactErrors = {};
  if (p.name.length < 2 || p.name.length > 100) errors.name = "nameRequired";
  if (!p.contact) errors.contact = "contactRequired";
  else if (!isPhoneOrTelegram(p.contact)) errors.contact = "contactInvalid";
  for (const k of ["category", "service", "format"] as const) if (p[k].length > SHORT_MAX) errors[k] = "fieldTooLong";
  if (p.format === "onsite" && !p.location) errors.location = "locationRequired";
  else if (p.location.length > SHORT_MAX) errors.location = "fieldTooLong";
  if (p.message.length > MESSAGE_MAX) errors.message = "messageTooLong";
  return errors;
}
