"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import {
  ROOT_ENQUIRY_EVENT,
  type RootEnquiryDetail,
  type RootEnquiryTopic,
} from "@/components/root-site/root-enquiry-link";
import { buildRootEnquiryPayload } from "@/components/root-site/root-enquiry-payload";
import type { RootHomeCopy } from "@/lib/root-site-content";

type FormCopy = RootHomeCopy["contact"]["form"];
type Field = "name" | "email" | "message" | "consent";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
  "mt-1.5 block w-full rounded-[10px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-base text-[var(--text)] transition-[border-color,box-shadow] duration-[var(--duration-ui)] placeholder:text-[var(--muted)]/80 focus:border-[var(--brand)] focus:outline-none focus:ring-[3px] focus:ring-[var(--brand)]/25 aria-[invalid=true]:border-[#9b3d3d]";

export function RootEnquiryForm({
  copy,
  locale,
  privacyHref,
}: {
  copy: FormCopy;
  locale: string;
  privacyHref: string;
}) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const [topic, setTopic] = useState<RootEnquiryTopic>("energ");
  const [product, setProduct] = useState<string | undefined>();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const lastPrefill = useRef("");
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onEnquiry = (event: Event) => {
      const detail = (event as CustomEvent<RootEnquiryDetail>).detail;
      if (!detail) return;
      setTopic(detail.topic);
      setProduct(detail.product);
      setStatus("idle");
      if (detail.product) {
        const prefill = copy.productPrefill.replace("{product}", detail.product);
        // Only replace text the visitor has not written themselves.
        setMessage((current) =>
          current.trim() === "" || current === lastPrefill.current ? prefill : current,
        );
        lastPrefill.current = prefill;
      }
      // Focusing during the anchor's smooth scroll cancels it in Chromium, so wait for it to end.
      let focused = false;
      const focusName = () => {
        if (focused) return;
        focused = true;
        window.removeEventListener("scrollend", focusName);
        nameRef.current?.focus({ preventScroll: true });
      };
      window.addEventListener("scrollend", focusName, { once: true });
      window.setTimeout(focusName, 1200);
    };
    window.addEventListener(ROOT_ENQUIRY_EVENT, onEnquiry);
    return () => window.removeEventListener(ROOT_ENQUIRY_EVENT, onEnquiry);
  }, [copy.productPrefill]);

  function validate() {
    const next: Partial<Record<Field, string>> = {};
    if (name.trim().length < 2) next.name = copy.errors.name;
    if (!EMAIL_PATTERN.test(email.trim())) next.email = copy.errors.email;
    if (message.trim().length < 10) next.message = copy.errors.message;
    if (!consent) next.consent = copy.errors.consent;
    return next;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    const first = (["name", "email", "message", "consent"] as Field[]).find((field) => found[field]);
    if (first) {
      ({ name: nameRef, email: emailRef, message: messageRef, consent: consentRef })[first].current?.focus();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildRootEnquiryPayload({ locale, topic, product, name, email, message })),
      });
      if (!response.ok) {
        setStatus("error");
        return;
      }
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
      setConsent(false);
      setProduct(undefined);
      lastPrefill.current = "";
    } catch {
      setStatus("error");
    }
  }

  const errorText = (field: Field) =>
    errors[field] ? (
      <p id={id(`${field}-error`)} className="mt-1.5 text-sm text-[#8a3434]">
        {errors[field]}
      </p>
    ) : null;

  const fieldProps = (field: Field) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? id(`${field}-error`) : undefined,
  });

  const labelClass = "block text-[0.95rem] font-medium text-[var(--text)]";

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-labelledby={id("title")}
      className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-card)] sm:p-8"
    >
      <h3 id={id("title")} className="font-heading text-[1.35rem] font-bold text-[var(--text)]">
        {copy.title}
      </h3>

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor={id("topic")} className={labelClass}>
            {copy.topicLabel}
          </label>
          <select
            id={id("topic")}
            value={topic}
            onChange={(event) => setTopic(event.target.value as RootEnquiryTopic)}
            className={`${inputClass} min-h-11`}
          >
            {(Object.keys(copy.topics) as RootEnquiryTopic[]).map((value) => (
              <option key={value} value={value}>
                {copy.topics[value]}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={id("name")} className={labelClass}>
              {copy.name}
            </label>
            <input
              ref={nameRef}
              id={id("name")}
              name="name"
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className={`${inputClass} min-h-11`}
              {...fieldProps("name")}
            />
            {errorText("name")}
          </div>
          <div>
            <label htmlFor={id("email")} className={labelClass}>
              {copy.email}
            </label>
            <input
              ref={emailRef}
              id={id("email")}
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={`${inputClass} min-h-11`}
              {...fieldProps("email")}
            />
            {errorText("email")}
          </div>
        </div>

        <div>
          <label htmlFor={id("message")} className={labelClass}>
            {copy.message}
          </label>
          <textarea
            ref={messageRef}
            id={id("message")}
            name="message"
            rows={4}
            value={message}
            placeholder={copy.messagePlaceholder}
            onChange={(event) => setMessage(event.target.value)}
            className={`${inputClass} resize-y`}
            {...fieldProps("message")}
          />
          {errorText("message")}
        </div>

        <div>
          <div className="flex items-start gap-3">
            <input
              ref={consentRef}
              id={id("consent")}
              type="checkbox"
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
              className="mt-0.5 size-5 shrink-0 accent-[var(--brand-strong)]"
              {...fieldProps("consent")}
            />
            <label htmlFor={id("consent")} className="text-[0.95rem] leading-relaxed text-[var(--text)]">
              {copy.consent}{" "}
              <a href={privacyHref} className="font-medium text-[var(--brand-strong)] underline underline-offset-2">
                {copy.privacyLink}
              </a>
            </label>
          </div>
          {errorText("consent")}
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" className="btn-primary min-h-11 px-7 text-base" disabled={status === "sending"}>
          {status === "sending" ? copy.sending : copy.submit}
        </button>
        <p role="status" aria-live="polite" className="text-[0.95rem] leading-relaxed">
          {status === "success" ? <span className="text-[var(--brand-strong)]">{copy.success}</span> : null}
          {status === "error" ? <span className="text-[#8a3434]">{copy.error}</span> : null}
        </p>
      </div>
    </form>
  );
}
