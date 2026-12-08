/** Contact-form validation shared by the client form and /api/contact. */

export type ContactPayload = { name: string; contact: string; message: string };
export type ContactField = keyof ContactPayload;
export type ContactErrorCode = "nameRequired" | "contactRequired" | "contactInvalid" | "messageTooLong";
export type ContactErrors = Partial<Record<ContactField, ContactErrorCode>>;

export const MESSAGE_MAX = 5000;

const TELEGRAM = /^(@|https?:\/\/t\.me\/|t\.me\/)?[a-zA-Z][a-zA-Z0-9_]{4,31}$/;
const PHONE_CHARS = /^\+?[\d\s()-]+$/;

export function normalize(input: Partial<Record<string, unknown>>): ContactPayload {
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  return { name: str(input.name), contact: str(input.contact), message: str(input.message) };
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
 * - "what needs to be done" is optional.
 */
export function validateContact(p: ContactPayload): ContactErrors {
  const errors: ContactErrors = {};
  if (p.name.length < 2 || p.name.length > 100) errors.name = "nameRequired";
  if (!p.contact) errors.contact = "contactRequired";
  else if (!isPhoneOrTelegram(p.contact)) errors.contact = "contactInvalid";
  if (p.message.length > MESSAGE_MAX) errors.message = "messageTooLong";
  return errors;
}
