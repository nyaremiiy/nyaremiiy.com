"use client";

import { useCallback, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import type { Dictionary } from "@/src/i18n";
import { normalize, validateContact, type ContactErrors, type ContactField } from "@/src/lib/contact";
import { Icon } from "../Icon";
import { Toast, type ToastData } from "../Toast";
import s from "./Contact.module.css";

type Props = { f: Dictionary["home"]["contact"]["form"] };

const order: ContactField[] = ["name", "contact", "message"];

export function ContactForm({ f }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState<ToastData | null>(null);
  const closeToast = useCallback(() => setToast(null), []);

  const read = (form: HTMLFormElement) => normalize(Object.fromEntries(new FormData(form)));

  // once a field has been flagged, re-validate as the user fixes it
  const revalidate = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (Object.keys(errors).length === 0 || !e.currentTarget.form) return;
    const next = validateContact(read(e.currentTarget.form));
    setErrors((prev) => {
      const kept: ContactErrors = {};
      for (const k of order) if (prev[k] && next[k]) kept[k] = next[k];
      return kept;
    });
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const data = read(e.currentTarget);
    const found = validateContact(data);
    setErrors(found);
    const first = order.find((k) => found[k]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setSending(true);
    setToast(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source: window.location.pathname }),
      });
      if (res.status === 422) {
        const json = await res.json().catch(() => ({}));
        if (json.errors) setErrors(json.errors);
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      formRef.current?.reset();
      setErrors({});
      setToast({ kind: "success", title: f.toast.successTitle, text: f.toast.successText });
    } catch {
      setToast({ kind: "error", title: f.toast.errorTitle, text: f.toast.errorText });
    } finally {
      setSending(false);
    }
  };

  const field = (name: ContactField) => ({
    name,
    id: `cf-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `cf-${name}-err` : undefined,
    onChange: revalidate,
    className: s.input,
  });

  const err = (name: ContactField) => {
    const code = errors[name];
    if (!code) return null;
    return (
      <span id={`cf-${name}-err`} className={s.error}>
        {f.errors[code]}
      </span>
    );
  };

  const required = (
    <>
      <span className={s.req} aria-hidden="true">
        {" "}
        *
      </span>
      <span className="sr-only"> ({f.required})</span>
    </>
  );

  return (
    <>
      <form ref={formRef} className={`glass ${s.form}`} onSubmit={onSubmit} noValidate aria-busy={sending} aria-labelledby="cf-title">
        <h3 id="cf-title" className={s.formTitle}>
          {f.title}
        </h3>
        <label className={s.label} htmlFor="cf-name">
          <span>
            {f.name}
            {required}
          </span>
          <input {...field("name")} type="text" autoComplete="name" placeholder={f.namePlaceholder} required aria-required="true" />
          {err("name")}
        </label>
        <label className={s.label} htmlFor="cf-contact">
          <span>
            {f.contact}
            {required}
          </span>
          <input
            {...field("contact")}
            type="text"
            inputMode="text"
            autoComplete="tel"
            placeholder={f.contactPlaceholder}
            required
            aria-required="true"
          />
          {err("contact")}
        </label>
        <label className={s.label} htmlFor="cf-message">
          {f.message}
          <textarea {...field("message")} className={`${s.input} ${s.textarea}`} rows={4} placeholder={f.messagePlaceholder} />
          {err("message")}
        </label>

        <div className={s.formFoot}>
          <button type="submit" className={s.submit} disabled={sending}>
            {sending ? f.sending : f.submit}
            {sending ? <span className={s.spinner} aria-hidden="true" /> : <Icon name="send" size={18} />}
          </button>
          <p className={s.consent}>{f.consent}</p>
        </div>
      </form>
      <Toast toast={toast} onClose={closeToast} closeLabel={f.toast.close} />
    </>
  );
}
