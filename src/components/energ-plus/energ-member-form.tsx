"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { captureEvent } from "@/components/posthog-analytics";
import { isValidEmail } from "@/lib/email-check";
import { trackPixel } from "@/lib/meta-pixel";
import type { MemberFormCopy } from "@/lib/energ-plus/copy/types";
import { energFocus } from "./energ-parts";
import { errorClass, inputClass, labelClass } from "./energ-order-form";
import { addressErrorText, addressErrors, addressPayload, EnergAddressFields, emptyAddress } from "./energ-address-fields";
import { ADDRESS_FIELD_ORDER, type AddressField } from "@/lib/energ-plus/address";

type Interest = "prices" | "business" | "unsure";
type Field = "firstName" | "lastName" | "email" | "phone" | AddressField | "consent";
const FIELD_ORDER: Field[] = ["firstName", "lastName", "email", "phone", ...ADDRESS_FIELD_ORDER, "consent"];
const LANGS = ["en", "lv", "de", "tr"] as const;
const LANG_NAMES: Record<(typeof LANGS)[number], string> = {
  en: "English",
  lv: "Latviešu",
  de: "Deutsch",
  tr: "Türkçe",
};

export function EnergMemberForm({
  copy,
  locale,
  privacyHref,
}: {
  copy: MemberFormCopy;
  locale: string;
  privacyHref: string;
}) {
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;
  const [interest, setInterest] = useState<Interest>("prices");
  const [language, setLanguage] = useState<(typeof LANGS)[number]>(
    (LANGS as readonly string[]).includes(locale) ? (locale as (typeof LANGS)[number]) : "en",
  );
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    birthYear: "",
    message: "",
  });
  const [address, setAddress] = useState(emptyAddress);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [website, setWebsite] = useState("");
  const successRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (status !== "success" || !successRef.current) return;
    successRef.current.scrollIntoView({ block: "center", behavior: "smooth" });
    successRef.current.focus({ preventScroll: true });
  }, [status]);

  function showFirstError(found: Partial<Record<Field, string>>) {
    const first = FIELD_ORDER.find((f) => found[f]);
    const target = first ? document.getElementById(id(first)) : null;
    target?.scrollIntoView({ block: "center", behavior: "smooth" });
    target?.focus({ preventScroll: true });
  }

  function validate() {
    const next: Partial<Record<Field, string>> = {};
    if (!form.firstName.trim()) next.firstName = copy.errors.firstName;
    if (!form.lastName.trim()) next.lastName = copy.errors.lastName;
    if (!isValidEmail(form.email)) next.email = copy.errors.email;
    if (form.phone.trim().length < 5) next.phone = copy.required;
    Object.assign(next, addressErrors(address, copy.errors));
    if (!consent) next.consent = copy.errors.consent;
    setErrors(next);
    showFirstError(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (website) return;
    if (!validate()) return;
    setStatus("sending");
    const birthYear = /^(19|20)\d{2}$/.test(form.birthYear.trim()) ? form.birthYear.trim() : undefined;
    try {
      const response = await fetch("/api/energ-member", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          ...addressPayload(address),
          birthYear,
          interest,
          language,
          message: form.message.trim() || undefined,
          locale,
          consent: true,
        }),
      });
      if (response.ok) {
        trackPixel("Lead", { content_category: "enerG+ partner" });
        captureEvent("energ_member_submitted", { interest, call_language: language, locale });
        setStatus("success");
        return;
      }
      const body: { fields?: string[] } = await response.json().catch(() => ({}));
      const server: Partial<Record<Field, string>> = {};
      for (const f of body.fields ?? []) {
        if (f === "phone") server.phone = copy.required;
        else if ((ADDRESS_FIELD_ORDER as readonly string[]).includes(f))
          server[f as AddressField] = addressErrorText(f as AddressField, address.country, copy.errors);
        else if (f in copy.errors && f !== "items") server[f as Field] = copy.errors[f as keyof typeof copy.errors];
      }
      if (Object.keys(server).length > 0) {
        setErrors(server);
        setStatus("idle");
        showFirstError(server);
        return;
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-[20px] border border-[var(--e-line)] bg-[var(--e-celadon-wash)] p-8">
        <p ref={successRef} tabIndex={-1} className="font-heading text-[1.4rem] font-bold text-[var(--e-ink)] focus:outline-none">
          {copy.successTitle}
        </p>
        <p className="mt-3 max-w-[60ch] text-[1rem] leading-relaxed text-[var(--e-muted)]">{copy.successBody}</p>
      </div>
    );
  }

  const field = (
    name: keyof typeof form,
    label: string,
    opts: { required?: boolean; type?: string; autoComplete?: string; placeholder?: string; help?: string; error?: string; inputMode?: "numeric" } = {},
  ) => {
    const describedBy = [opts.help ? id(`${name}-help`) : "", opts.error ? id(`${name}-error`) : ""].filter(Boolean).join(" ");
    return (
      <div>
        <label htmlFor={id(name)} className={labelClass}>
          {label}
          {opts.required ? <span className="text-[var(--e-muted)]"> *</span> : null}
        </label>
        <input
          id={id(name)}
          name={name}
          type={opts.type ?? "text"}
          inputMode={opts.inputMode}
          autoComplete={opts.autoComplete}
          placeholder={opts.placeholder}
          value={form[name]}
          onChange={(e) => setForm((f) => ({ ...f, [name]: e.target.value }))}
          aria-invalid={opts.error ? true : undefined}
          aria-describedby={describedBy || undefined}
          required={opts.required}
          className={inputClass}
        />
        {opts.help ? (
          <p id={id(`${name}-help`)} className="mt-1.5 text-[0.84rem] text-[var(--e-muted)]">
            {opts.help}
          </p>
        ) : null}
        {opts.error ? (
          <p id={id(`${name}-error`)} className={errorClass}>
            {opts.error}
          </p>
        ) : null}
      </div>
    );
  };

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby={id("title")} className="space-y-8">
      <h2 id={id("title")} className="font-heading text-[1.4rem] font-bold text-[var(--e-ink)]">
        {copy.title}
      </h2>

      <fieldset>
        <legend className="font-heading text-[1.05rem] font-semibold text-[var(--e-ink)]">{copy.interest}</legend>
        <div className="mt-3 grid gap-2">
          {(["prices", "business", "unsure"] as const).map((value) => (
            <label
              key={value}
              className="flex min-h-12 cursor-pointer items-center gap-3 rounded-[12px] border border-[var(--e-line)] px-4 py-3 text-[0.98rem] text-[var(--e-ink)] has-[:checked]:border-[var(--e-celadon-deep)] has-[:checked]:bg-[var(--e-celadon-wash)]"
            >
              <input
                type="radio"
                name="interest"
                value={value}
                checked={interest === value}
                onChange={() => setInterest(value)}
                className="h-5 w-5 accent-[var(--e-celadon-deep)]"
              />
              {copy.interestOptions[value]}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        {field("firstName", copy.firstName, { required: true, autoComplete: "given-name", error: errors.firstName })}
        {field("lastName", copy.lastName, { required: true, autoComplete: "family-name", error: errors.lastName })}
        {field("email", copy.email, { required: true, type: "email", autoComplete: "email", error: errors.email })}
        {field("phone", copy.phone, { required: true, type: "tel", autoComplete: "tel", error: errors.phone })}
        <EnergAddressFields
          value={address}
          onChange={setAddress}
          errors={errors}
          copy={copy.addressFields}
          countryLabel={copy.country}
          legend={copy.address}
          help={copy.addressHelp}
          locale={locale}
          id={id}
        />
        {field("birthYear", copy.birthYear, { inputMode: "numeric", help: copy.birthYearHelp })}
        <div>
          <label htmlFor={id("language")} className={labelClass}>
            {copy.languagesLabel}
          </label>
          <select
            id={id("language")}
            value={language}
            onChange={(e) => setLanguage(e.target.value as (typeof LANGS)[number])}
            className={inputClass}
          >
            {LANGS.map((l) => (
              <option key={l} value={l}>
                {LANG_NAMES[l]}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={id("message")} className={labelClass}>
            {copy.message}
          </label>
          <textarea
            id={id("message")}
            rows={3}
            placeholder={copy.messagePlaceholder}
            value={form.message}
            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            className={inputClass}
          />
        </div>
      </div>

      <p className="rounded-[12px] bg-[var(--e-soft)] p-4 text-[0.9rem] leading-relaxed text-[var(--e-muted)]">
        {copy.sponsorNote}
      </p>

      <div className="hidden" aria-hidden>
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>

      <div>
        <label className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-[var(--e-ink)]">
          <input
            id={id("consent")}
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            aria-invalid={errors.consent ? true : undefined}
            className="mt-1 h-5 w-5 shrink-0 accent-[var(--e-celadon-deep)]"
          />
          <span>
            {copy.consent}{" "}
            <a href={privacyHref} className={`underline underline-offset-4 ${energFocus}`}>
              {copy.privacyLink}
            </a>
          </span>
        </label>
        {errors.consent ? <p className={errorClass}>{errors.consent}</p> : null}
      </div>

      {status === "error" ? (
        <p role="alert" className="rounded-[12px] bg-[#f8ecec] p-4 text-[0.95rem] text-[#7a2f2f]">
          {copy.errorBody}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "sending"}
        className={`inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--e-ink)] px-8 text-[1rem] font-semibold text-white transition-colors hover:bg-[var(--e-graphite)] disabled:opacity-60 sm:w-auto ${energFocus}`}
      >
        {status === "sending" ? copy.sending : copy.submit}
      </button>
    </form>
  );
}
