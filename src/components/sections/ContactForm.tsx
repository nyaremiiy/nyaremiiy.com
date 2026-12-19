"use client";

import { useCallback, useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import type { Dictionary } from "@/src/i18n";
import type { FormOptions } from "@/src/data/services";
import { normalize, validateContact, type ContactErrors, type ContactField } from "@/src/lib/contact";
import { Icon } from "../Icon";
import { Toast, type ToastData } from "../Toast";
import s from "./Contact.module.css";

type Props = {
  f: Dictionary["home"]["contact"]["form"];
  options: FormOptions;
  /** Category pre-selected on a service page. */
  defaultCategory?: string;
  defaultService?: string;
};

const order: ContactField[] = ["name", "contact", "category", "service", "format", "location", "message"];
const OTHER = "Інше / не знаю";

/**
 * Any link with data-prefill-category (and optionally data-prefill-service), e.g. the
 * "Обговорити" buttons, fills these fields when clicked; its href="#contact" then scrolls here.
 */
export function ContactForm({ f, options, defaultCategory = "", defaultService = "" }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState<ToastData | null>(null);
  const [category, setCategory] = useState(defaultCategory);
  const [service, setService] = useState(defaultService);
  const [format, setFormat] = useState("");
  const [flash, setFlash] = useState(false);
  const closeToast = useCallback(() => setToast(null), []);

  const current = options.categories.find((c) => c.slug === category);
  const formats = current ? options.formats.filter((x) => current.formats.includes(x.id)) : options.formats;

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.<HTMLElement>("[data-prefill-category]");
      if (!link) return;
      const cat = link.dataset.prefillCategory ?? "";
      setCategory(cat);
      setService(link.dataset.prefillService ?? "");
      setFormat((prev) => {
        const allowed = options.categories.find((c) => c.slug === cat)?.formats;
        return allowed && !allowed.includes(prev as never) ? "" : prev;
      });
      setFlash(true);
      window.setTimeout(() => setFlash(false), 1600);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [options.categories]);

  const read = (form: HTMLFormElement) => normalize(Object.fromEntries(new FormData(form)));

  // once a field has been flagged, re-validate as the user fixes it
  const revalidate = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
    // slugs / ids are sent as-is; the server stores readable titles
    const payload = { ...data, source: window.location.pathname };

    setSending(true);
    setToast(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.status === 422) {
        const json = await res.json().catch(() => ({}));
        if (json.errors) setErrors(json.errors);
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      formRef.current?.reset();
      setCategory(defaultCategory);
      setService(defaultService);
      setFormat("");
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

  // a pre-filled service that is not in the list (e.g. from a landing page) is still selectable
  const serviceItems = current ? current.items : [];
  const extraService = service && service !== OTHER && !serviceItems.includes(service) ? [service] : [];

  return (
    <>
      <form
        ref={formRef}
        className={`glass ${s.form} ${flash ? s.flash : ""}`}
        onSubmit={onSubmit}
        noValidate
        aria-busy={sending}
        aria-labelledby="cf-title"
      >
        <h3 id="cf-title" className={s.formTitle}>
          {f.title}
        </h3>
        <div className={s.row}>
          <label className={s.label} htmlFor="cf-name">
            <span>
              {f.name}
              {required}
            </span>
            <input
              {...field("name")}
              onChange={revalidate}
              type="text"
              autoComplete="name"
              placeholder={f.namePlaceholder}
              required
              aria-required="true"
            />
            {err("name")}
          </label>
          <label className={s.label} htmlFor="cf-contact">
            <span>
              {f.contact}
              {required}
            </span>
            <input
              {...field("contact")}
              onChange={revalidate}
              type="text"
              inputMode="text"
              autoComplete="tel"
              placeholder={f.contactPlaceholder}
              required
              aria-required="true"
            />
            {err("contact")}
          </label>
        </div>

        <div className={s.row}>
          <label className={s.label} htmlFor="cf-category">
            {f.category}
            <select
              {...field("category")}
              className={`${s.input} ${s.select}`}
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setService("");
                revalidate(e);
              }}
            >
              <option value="">{f.categoryAny}</option>
              {options.categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.title}
                </option>
              ))}
            </select>
            {err("category")}
          </label>
          <label className={s.label} htmlFor="cf-service">
            {f.service}
            <select
              {...field("service")}
              className={`${s.input} ${s.select}`}
              value={service}
              disabled={!current}
              onChange={(e) => {
                setService(e.target.value);
                revalidate(e);
              }}
            >
              <option value="">{current ? f.serviceAny : f.serviceFirst}</option>
              {[...extraService, ...serviceItems].map((it) => (
                <option key={it} value={it}>
                  {it}
                </option>
              ))}
              {current && <option value={OTHER}>{OTHER}</option>}
            </select>
            {err("service")}
          </label>
        </div>

        <div className={s.row}>
          <label className={s.label} htmlFor="cf-format">
            {f.format}
            <select
              {...field("format")}
              className={`${s.input} ${s.select}`}
              value={format}
              onChange={(e) => {
                setFormat(e.target.value);
                revalidate(e);
              }}
            >
              <option value="">{f.formatAny}</option>
              {formats.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.title}
                </option>
              ))}
            </select>
            {err("format")}
          </label>
          {format === "onsite" && (
            <label className={s.label} htmlFor="cf-location">
              <span>
                {f.location}
                {required}
              </span>
              <input
                {...field("location")}
                onChange={revalidate}
                type="text"
                list="cf-localities"
                autoComplete="address-level2"
                placeholder={f.locationPlaceholder}
                aria-required="true"
              />
              <datalist id="cf-localities">
                {options.localities.map((l) => (
                  <option key={l} value={l} />
                ))}
              </datalist>
              {err("location")}
            </label>
          )}
        </div>

        <label className={s.label} htmlFor="cf-message">
          {f.message}
          <textarea
            {...field("message")}
            onChange={revalidate}
            className={`${s.input} ${s.textarea}`}
            rows={4}
            placeholder={f.messagePlaceholder}
          />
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
