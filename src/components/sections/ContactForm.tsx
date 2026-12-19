"use client";

import { useCallback, useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import type { Dictionary } from "@/src/i18n";
import type { FormOptions } from "@/src/data/services";
import {
  PHOTOS_MAX,
  PHOTO_ACCEPT,
  contactMethods,
  contactTimes,
  normalize,
  validateContact,
  validatePhotos,
  type ContactErrors,
  type ContactField,
  type LeadMeta,
} from "@/src/lib/contact";
import { track } from "@/src/lib/track";
import { Icon } from "../Icon";
import { Toast, type ToastData } from "../Toast";
import s from "./Contact.module.css";

type Props = {
  f: Dictionary["home"]["contact"]["form"];
  options: FormOptions;
  /** Category pre-selected on a service page. */
  defaultCategory?: string;
  defaultService?: string;
  /** Local pages: on-site visit with the town filled in. */
  defaultFormat?: string;
  defaultLocation?: string;
};

const order: ContactField[] = ["name", "contact", "contactMethod", "contactTime", "category", "service", "format", "location", "message", "photos"];
const OTHER = "Інше / не знаю";

/** First-touch attribution saved by the Tracking script (no personal data). */
function readMeta(): LeadMeta {
  let saved: Partial<LeadMeta> = {};
  try {
    saved = JSON.parse(sessionStorage.getItem("nyr-attr") ?? "{}");
  } catch {
    /* storage may be blocked */
  }
  return {
    page: location.pathname + location.search,
    landing: saved.landing ?? location.pathname,
    referrer: saved.referrer ?? "",
    utm: saved.utm ?? {},
  };
}

/**
 * Any link with data-prefill-category (and optionally data-prefill-service), e.g. the
 * "Обговорити" buttons, fills these fields when clicked; its href="#contact" then scrolls here.
 * Only name and contact are required; everything else helps but is optional.
 */
export function ContactForm({ f, options, defaultCategory = "", defaultService = "", defaultFormat = "", defaultLocation }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const startedAt = useRef(0);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState<ToastData | null>(null);
  const [category, setCategory] = useState(defaultCategory);
  const [service, setService] = useState(defaultService);
  const [format, setFormat] = useState(defaultFormat);
  const [photos, setPhotos] = useState<{ file: File; url: string }[]>([]);
  const [flash, setFlash] = useState(false);
  const closeToast = useCallback(() => setToast(null), []);

  const current = options.categories.find((c) => c.slug === category);
  const formats = current ? options.formats.filter((x) => current.formats.includes(x.id)) : options.formats;

  useEffect(() => {
    startedAt.current = Date.now();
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

  // free preview URLs that are no longer shown
  const urls = useRef<string[]>([]);
  useEffect(() => {
    const now = photos.map((p) => p.url);
    urls.current.filter((u) => !now.includes(u)).forEach((u) => URL.revokeObjectURL(u));
    urls.current = now;
  }, [photos]);

  const read = (form: HTMLFormElement) => normalize(Object.fromEntries(new FormData(form)));

  // once a field has been flagged, re-validate as the user fixes it
  const revalidate = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    if (Object.keys(errors).length === 0 || !e.currentTarget.form) return;
    const next = validateContact(read(e.currentTarget.form));
    setErrors((prev) => {
      const kept: ContactErrors = {};
      for (const k of order) {
        if (k === "photos") kept.photos = prev.photos;
        else if (prev[k] && next[k]) kept[k] = next[k];
      }
      return kept;
    });
  };

  const addPhotos = (e: ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files ?? []);
    e.target.value = ""; // allow picking the same file again after removing it
    const problem = validatePhotos([...photos.map((p) => p.file), ...picked]);
    setErrors((prev) => ({ ...prev, photos: problem }));
    if (problem) return;
    setPhotos((prev) => [...prev, ...picked.map((file) => ({ file, url: URL.createObjectURL(file) }))]);
  };

  const removePhoto = (i: number) => {
    setPhotos((prev) => prev.filter((_, j) => j !== i));
    setErrors((prev) => ({ ...prev, photos: undefined }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const data = read(form);
    const found: ContactErrors = { ...validateContact(data) };
    const photoProblem = validatePhotos(photos.map((p) => p.file));
    if (photoProblem) found.photos = photoProblem;
    setErrors(found);
    const first = order.find((k) => found[k]);
    if (first) {
      form.querySelector<HTMLElement>(first === "photos" ? "#cf-photos" : `[name="${first}"]`)?.focus();
      return;
    }

    // multipart: text fields + photos + attribution; ids are sent, the server stores titles
    const body = new FormData(form);
    for (const p of photos) body.append("photos", p.file, p.file.name);
    body.set("elapsed", String(Date.now() - startedAt.current));
    body.set("meta", JSON.stringify(readMeta()));

    setSending(true);
    setToast(null);
    try {
      const res = await fetch("/api/contact", { method: "POST", body });
      if (res.status === 422) {
        const json = await res.json().catch(() => ({}));
        if (json.errors) setErrors(json.errors);
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      // analytics: what was asked for, never who asked
      track("lead_submit", {
        category: data.category || "none",
        service: data.service || "none",
        format: data.format || "none",
        photos: photos.length,
      });
      form.reset();
      setCategory(defaultCategory);
      setService(defaultService);
      setFormat(defaultFormat);
      setPhotos([]);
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
        <div className={s.formHead}>
          <h3 id="cf-title" className={s.formTitle}>
            {f.title}
          </h3>
          <p className={s.formHint}>{f.hint}</p>
        </div>

        {/* spam trap: invisible to people, bots tend to fill it */}
        <div className={s.trap} aria-hidden="true">
          <label>
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <div className={s.row}>
          <label className={s.label} htmlFor="cf-name">
            <span>
              {f.name}
              {required}
            </span>
            <input {...field("name")} onChange={revalidate} type="text" autoComplete="name" placeholder={f.namePlaceholder} required aria-required="true" />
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
          <label className={s.label} htmlFor="cf-contactMethod">
            {f.contactMethod}
            <select {...field("contactMethod")} className={`${s.input} ${s.select}`} defaultValue="" onChange={revalidate}>
              <option value="">{f.contactMethodAny}</option>
              {contactMethods.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.title}
                </option>
              ))}
            </select>
            {err("contactMethod")}
          </label>
          <label className={s.label} htmlFor="cf-contactTime">
            {f.contactTime}
            <select {...field("contactTime")} className={`${s.input} ${s.select}`} defaultValue="" onChange={revalidate}>
              <option value="">{f.contactTimeAny}</option>
              {contactTimes.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.title}
                </option>
              ))}
            </select>
            {err("contactTime")}
          </label>
        </div>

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

        {current && current.items.length > 0 && (
          <fieldset className={s.fieldset} aria-describedby={errors.service ? "cf-service-err" : undefined}>
            <legend className={s.legend}>{f.service}</legend>
            <div className={s.chips}>
              {[...current.items, OTHER].map((it) => (
                <label key={it} className={s.chip}>
                  <input
                    type="radio"
                    name="service"
                    value={it}
                    checked={service === it}
                    onChange={() => setService(it)}
                    onClick={() => service === it && setService("")}
                    className={s.chipInput}
                  />
                  <span className={s.chipText}>{it}</span>
                </label>
              ))}
            </div>
            {err("service")}
          </fieldset>
        )}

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
          <label className={s.label} htmlFor="cf-location">
            <span>
              {f.location}
              {format === "onsite" ? required : <span className={s.optional}> ({f.optional})</span>}
            </span>
            <input
              {...field("location")}
              onChange={revalidate}
              type="text"
              list="cf-localities"
              defaultValue={defaultLocation}
              autoComplete="address-level2"
              placeholder={f.locationPlaceholder}
              aria-required={format === "onsite" ? "true" : undefined}
            />
            <datalist id="cf-localities">
              {options.localities.map((l) => (
                <option key={l} value={l} />
              ))}
            </datalist>
            {err("location")}
          </label>
        </div>

        <label className={s.label} htmlFor="cf-message">
          {f.message}
          <textarea {...field("message")} onChange={revalidate} className={`${s.input} ${s.textarea}`} rows={4} placeholder={f.messagePlaceholder} />
          {err("message")}
        </label>

        <div className={s.photos}>
          <span className={s.legend}>{f.photos}</span>
          <div className={s.photoRow}>
            {photos.map((p, i) => (
              <div key={p.url} className={s.thumb}>
                {/* eslint-disable-next-line @next/next/no-img-element -- local preview (blob URL) */}
                <img src={p.url} alt={`${f.photo} ${i + 1}`} />
                <button type="button" className={s.thumbRemove} onClick={() => removePhoto(i)} aria-label={`${f.photoRemove} ${i + 1}`}>
                  <Icon name="close" size={14} strokeWidth={3} />
                </button>
              </div>
            ))}
            {photos.length < PHOTOS_MAX && (
              <label className={s.addPhoto} htmlFor="cf-photos">
                <Icon name="plus" size={20} />
                <span>{f.photoAdd}</span>
                <input
                  id="cf-photos"
                  type="file"
                  accept={PHOTO_ACCEPT}
                  multiple
                  className="sr-only"
                  onChange={addPhotos}
                  aria-describedby={errors.photos ? "cf-photos-err cf-photos-hint" : "cf-photos-hint"}
                />
              </label>
            )}
          </div>
          <span id="cf-photos-hint" className={s.photoHint}>
            {f.photosHint}
          </span>
          {err("photos")}
        </div>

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
