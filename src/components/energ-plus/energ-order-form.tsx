"use client";

import { captureEvent } from "@/components/posthog-analytics";
import { isValidEmail } from "@/lib/email-check";
import { trackPixel } from "@/lib/meta-pixel";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState, type ComponentProps, type FormEvent } from "react";
import {
  ENERG_PACKAGE,
  ENERG_PRODUCT_IDS,
  ENERG_PRODUCTS,
  type EnergPackageShirtColours,
  type EnergPackageSockColour,
  type EnergColourId,
  type EnergProductId,
} from "@/lib/energ-plus/catalog";
import type { OrderFormCopy } from "@/lib/energ-plus/copy/types";
import { formatEur, formatMyr, myrToEur, type MyrEurRate } from "@/lib/energ-plus/currency";
import { energFocus } from "./energ-parts";
import { addressErrorText, addressErrors, addressPayload, EnergAddressFields, emptyAddress } from "./energ-address-fields";
import { ADDRESS_FIELD_ORDER, type AddressField } from "@/lib/energ-plus/address";

type Item = { key: number; product: EnergProductId | ""; variant: string; size: string; quantity: number; bundle: boolean };
type MemberStatus = "none" | "member" | "join";
type Field = "firstName" | "lastName" | "email" | AddressField | "consent" | "items" | "package";
type Package = {
  quantity: number;
  shirtColours: EnergPackageShirtColours;
  shirtSize: string;
  pantsSize: string;
  socksSize: string;
  socksColour: EnergPackageSockColour;
};
const newPackage = (): Package => ({
  quantity: 1,
  shirtColours: "mixed",
  shirtSize: "",
  pantsSize: "",
  socksSize: "",
  socksColour: "black",
});

export const inputClass = `mt-1.5 block w-full rounded-[12px] border border-[var(--e-line)] bg-white px-3.5 py-3 text-base text-[var(--e-ink)] transition-[border-color,box-shadow] placeholder:text-[var(--e-muted)]/70 focus:border-[var(--e-celadon-deep)] focus:outline-none focus:ring-[3px] focus:ring-[var(--e-celadon)]/35 aria-[invalid=true]:border-[#9b3d3d]`;
export const labelClass = "block text-[0.9rem] font-medium text-[var(--e-ink)]";
export const errorClass = "mt-1.5 text-[0.85rem] text-[#9b3d3d]";

// Keys for added rows only. The first row always has key 0, so server and browser render the same ids.
let nextKey = 1;
const emptyItem = (product: EnergProductId | "" = "", variant = "", size = "", key = nextKey++): Item => ({
  key,
  product,
  variant: product ? variant || ENERG_PRODUCTS[product].variants[0].id : "",
  size: product ? size : "",
  quantity: 1,
  bundle: false,
});

/** Fields in on-screen order, so a failed submit can take the buyer to the first one to fix. */
const FIELD_ORDER: Field[] = ["package", "items", "firstName", "lastName", "email", ...ADDRESS_FIELD_ORDER, "consent"];

export function EnergOrderForm({
  copy,
  productNames,
  colours,
  locale,
  rate,
  privacyHref,
  sizeGuideHref,
  initialProduct,
  initialVariant,
  initialSize,
  initialPackage,
}: {
  /** Starts with the Performance Wear Package chosen, from `?package=1`. */
  initialPackage?: boolean;
  /** Pre-selected product, colour and size, from `?product=&colour=&size=` on links from product pages. */
  initialProduct?: EnergProductId;
  initialVariant?: string;
  initialSize?: string;
  sizeGuideHref: string;
  copy: OrderFormCopy;
  productNames: Record<EnergProductId, string>;
  colours: Record<EnergColourId, string>;
  locale: string;
  rate: MyrEurRate;
  privacyHref: string;
}) {
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;
  const [items, setItems] = useState<Item[]>(() => [emptyItem(initialProduct ?? "", initialVariant, initialSize, 0)]);
  const [pkg, setPkg] = useState<Package | null>(() => (initialPackage ? newPackage() : null));
  const [memberStatus, setMemberStatus] = useState<MemberStatus>("none");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    memberId: "",
    message: "",
  });
  const [address, setAddress] = useState(emptyAddress);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [website, setWebsite] = useState("");
  const successRef = useRef<HTMLParagraphElement>(null);

  // The form collapses into a short message: bring it into view and announce it.
  useEffect(() => {
    if (status !== "success" || !successRef.current) return;
    successRef.current.scrollIntoView({ block: "center", behavior: "smooth" });
    successRef.current.focus({ preventScroll: true });
  }, [status]);

  /** Scrolls to and focuses the first field with an error. */
  function showFirstError(found: Partial<Record<Field, string>>) {
    const first = FIELD_ORDER.find((f) => found[f]);
    if (!first) return;
    const target = document.getElementById(first === "items" ? id("items") : first === "package" ? id("package") : id(first));
    target?.scrollIntoView({ block: "center", behavior: "smooth" });
    (target?.querySelector<HTMLElement>("select, input") ?? target)?.focus({ preventScroll: true });
  }

  const totalMyr = useMemo(
    () =>
      items.reduce((sum, item) => {
        if (!item.product || !item.variant) return sum;
        const v = ENERG_PRODUCTS[item.product].variants.find((x) => x.id === item.variant);
        if (!v) return sum;
        return sum + v.retailMyr * item.quantity;
      }, 0),
    [items],
  ) + (pkg ? ENERG_PACKAGE.priceMyr * pkg.quantity : 0);
  const totalEur = totalMyr ? formatEur(myrToEur(totalMyr, rate), locale) : "";

  const update = (key: number, patch: Partial<Item>) =>
    setItems((list) => list.map((it) => (it.key === key ? { ...it, ...patch } : it)));

  function validate() {
    const next: Partial<Record<Field, string>> = {};
    if (!form.firstName.trim()) next.firstName = copy.errors.firstName;
    if (!form.lastName.trim()) next.lastName = copy.errors.lastName;
    if (!isValidEmail(form.email)) next.email = copy.errors.email;
    Object.assign(next, addressErrors(address, copy.errors));
    if (!consent) next.consent = copy.errors.consent;
    if (pkg && (!pkg.shirtSize || !pkg.pantsSize || !pkg.socksSize)) next.package = copy.package.error;
    // With the package chosen, rows left empty are simply ignored.
    const rows = pkg ? items.filter((i) => i.product) : items;
    if ((!pkg && rows.length === 0) || rows.some((i) => !i.product || !i.variant || !i.size)) next.items = copy.errors.items;
    setErrors(next);
    showFirstError(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (website) return; // honeypot
    if (!validate()) return;
    setStatus("sending");
    const payload = {
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || undefined,
      ...addressPayload(address),
      memberStatus,
      memberId: form.memberId.trim() || undefined,
      package: pkg ?? undefined,
      items: items.filter((i) => i.product).map((i) => ({
        product: i.product,
        variant: i.variant,
        size: i.size,
        quantity: i.quantity,
        bundle: i.bundle || undefined,
      })),
      estimateEur: totalEur || undefined,
      message: form.message.trim() || undefined,
      locale,
      consent: true,
    };
    try {
      const response = await fetch("/api/energ-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (response.ok) {
        const value = totalMyr ? Math.round(myrToEur(totalMyr, rate) * 100) / 100 : undefined;
        trackPixel("Lead", {
          content_category: "enerG+",
          content_ids: [...(pkg ? [ENERG_PACKAGE.id] : []), ...items.filter((i) => i.product).map((i) => i.product)],
          ...(value ? { value, currency: "EUR" } : {}),
        });
        captureEvent("energ_order_submitted", {
          products: items.filter((i) => i.product).map((i) => i.product),
          package_quantity: pkg?.quantity ?? 0,
          item_count: items.filter((i) => i.product).reduce((n, i) => n + i.quantity, 0),
          size_unsure: items.some((i) => i.size === copy.sizeUnsureValue),
          member_status: memberStatus,
          value_eur: value,
          locale,
        });
        setStatus("success");
        return;
      }
      // The server names the fields it rejected (never their values): show them where they are.
      const body: { fields?: string[] } = await response.json().catch(() => ({}));
      const server: Partial<Record<Field, string>> = {};
      for (const f of body.fields ?? []) {
        if (f === "items") server.items = copy.errors.items;
        else if (f === "package") server.package = copy.package.error;
        else if ((ADDRESS_FIELD_ORDER as readonly string[]).includes(f))
          server[f as AddressField] = addressErrorText(f as AddressField, address.country, copy.errors);
        else if (f in copy.errors && f !== "items") server[f as Exclude<Field, "items">] = copy.errors[f as keyof typeof copy.errors];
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

  const field = (name: keyof typeof form, label: string, opts: { required?: boolean; type?: string; autoComplete?: string; placeholder?: string; error?: string } = {}) => (
    <div>
      <label htmlFor={id(name)} className={labelClass}>
        {label}
        {opts.required ? <span className="text-[var(--e-muted)]"> *</span> : null}
      </label>
      <input
        id={id(name)}
        name={name}
        type={opts.type ?? "text"}
        autoComplete={opts.autoComplete}
        placeholder={opts.placeholder}
        value={form[name]}
        onChange={(e) => setForm((f) => ({ ...f, [name]: e.target.value }))}
        aria-invalid={opts.error ? true : undefined}
        aria-describedby={opts.error ? id(`${name}-error`) : undefined}
        required={opts.required}
        className={inputClass}
      />
      {opts.error ? (
        <p id={id(`${name}-error`)} className={errorClass}>
          {opts.error}
        </p>
      ) : null}
    </div>
  );

  const sizeOptions = (product: EnergProductId): [string, string][] => [
    ...ENERG_PRODUCTS[product].sizes.map((sz) => [sz, sz] as [string, string]),
    [copy.sizeUnsureValue, copy.sizeUnsure],
  ];

  const pkgSelect = (name: keyof Omit<Package, "quantity">, label: string, options: [string, string][], chooseFirst = false) => (
    <div className={name === "shirtColours" ? "sm:col-span-2" : undefined}>
      <label htmlFor={id(`pkg-${name}`)} className={labelClass}>
        {label}
      </label>
      <select
        id={id(`pkg-${name}`)}
        value={pkg?.[name] ?? ""}
        onChange={(e) => setPkg((p) => (p ? { ...p, [name]: e.target.value } : p))}
        aria-invalid={errors.package && chooseFirst && !pkg?.[name] ? true : undefined}
        className={inputClass}
      >
        {chooseFirst ? <option value="">{copy.choose}</option> : null}
        {options.map(([value, text]) => (
          <option key={value} value={value}>
            {text}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby={id("title")} className="space-y-10">
      <h2 id={id("title")} className="sr-only">
        {copy.title}
      </h2>

      <fieldset id={id("items")} className="scroll-mt-24">
        <legend className="font-heading text-[1.25rem] font-bold text-[var(--e-ink)]">{copy.itemsTitle}</legend>
        {pkg ? (
          <div id={id("package")} className="mt-4 scroll-mt-24 rounded-[16px] border-2 border-[var(--e-celadon-deep)] bg-[var(--e-celadon-wash)] p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-heading text-[1.05rem] font-bold text-[var(--e-ink)]">enerG+ {copy.package.title}</p>
              <p className="text-[1rem] font-semibold text-[var(--e-ink)]">
                {formatEur(myrToEur(ENERG_PACKAGE.priceMyr, rate), locale)}{" "}
                <span className="text-[0.8rem] font-normal text-[var(--e-muted)]">({formatMyr(ENERG_PACKAGE.priceMyr, locale)})</span>
              </p>
            </div>
            <p className="mt-1 text-[0.88rem] text-[var(--e-muted)]">{copy.package.summary}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {pkgSelect("shirtColours", copy.package.shirtColours, [
                ["mixed", `1 × ${colours["graphite-black"]}, 1 × ${colours["celadon-green"]}`],
                ["graphite-black", `2 × ${colours["graphite-black"]}`],
                ["celadon-green", `2 × ${colours["celadon-green"]}`],
              ])}
              {pkgSelect("shirtSize", copy.package.shirtSize, sizeOptions("power-shirt"), true)}
              {pkgSelect("pantsSize", copy.package.pantsSize, sizeOptions("power-pants"), true)}
              {pkgSelect("socksSize", copy.package.socksSize, sizeOptions("power-socks-plus"), true)}
              {pkgSelect(
                "socksColour",
                copy.package.socksColour,
                ENERG_PACKAGE.sockColours.map((c) => [c, colours[c]] as [string, string]),
              )}
              <div>
                <label htmlFor={id("pkg-qty")} className={labelClass}>
                  {copy.quantity}
                </label>
                <input
                  id={id("pkg-qty")}
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={5}
                  value={pkg.quantity}
                  onChange={(e) => setPkg({ ...pkg, quantity: Math.min(5, Math.max(1, Number(e.target.value) || 1)) })}
                  className={inputClass}
                />
              </div>
            </div>
            {errors.package ? (
              <p role="alert" className={errorClass}>
                {errors.package}
              </p>
            ) : null}
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={() => setPkg(null)}
                className={`min-h-11 rounded-full px-3 text-[0.88rem] text-[var(--e-muted)] underline underline-offset-4 hover:text-[var(--e-ink)] ${energFocus}`}
              >
                {copy.package.remove}
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setPkg(newPackage())}
            className={`mt-4 flex min-h-14 w-full flex-wrap items-center justify-between gap-2 rounded-[16px] border-2 border-dashed border-[var(--e-celadon-deep)] bg-[var(--e-celadon-wash)] px-4 py-3 text-left hover:border-solid ${energFocus}`}
          >
            <span>
              <span className="block font-semibold text-[var(--e-ink)]">+ {copy.package.add}</span>
              <span className="block text-[0.85rem] text-[var(--e-muted)]">{copy.package.summary}</span>
            </span>
            <span className="font-semibold text-[var(--e-ink)]">
              {formatEur(myrToEur(ENERG_PACKAGE.priceMyr, rate), locale)}{" "}
              <span className="text-[0.8rem] font-normal text-[var(--e-muted)]">({formatMyr(ENERG_PACKAGE.priceMyr, locale)})</span>
            </span>
          </button>
        )}
        <ol className="mt-4 space-y-3">
          {items.map((item, index) => {
            const product = item.product ? ENERG_PRODUCTS[item.product] : null;
            const variant = product?.variants.find((v) => v.id === item.variant);
            return (
              <li key={item.key} className="rounded-[16px] border border-[var(--e-line)] p-4">
                <div className="grid gap-3 sm:grid-cols-[2fr_1.4fr_1fr_0.8fr]">
                  <div>
                    <label htmlFor={id(`p${item.key}`)} className={labelClass}>
                      {copy.product}
                    </label>
                    <select
                      id={id(`p${item.key}`)}
                      value={item.product}
                      onChange={(e) => {
                        const p = e.target.value as EnergProductId | "";
                        update(item.key, {
                          product: p,
                          variant: p ? ENERG_PRODUCTS[p].variants[0].id : "",
                          size: "",
                          bundle: false,
                        });
                      }}
                      className={inputClass}
                    >
                      <option value="">{copy.choose}</option>
                      {ENERG_PRODUCT_IDS.map((p) => (
                        <option key={p} value={p}>
                          enerG+ {productNames[p]}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor={id(`c${item.key}`)} className={labelClass}>
                      {copy.colour}
                    </label>
                    <select
                      id={id(`c${item.key}`)}
                      value={item.variant}
                      disabled={!product}
                      onChange={(e) => update(item.key, { variant: e.target.value, bundle: false })}
                      className={inputClass}
                    >
                      {!product ? <option value="">{copy.choose}</option> : null}
                      {product?.variants.map((v) => (
                        <option key={v.id} value={v.id}>
                          {colours[v.colour]}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <label htmlFor={id(`s${item.key}`)} className={labelClass}>
                        {copy.size}
                      </label>
                      <a
                        href={sizeGuideHref}
                        target="_blank"
                        rel="noopener"
                        className={`text-[0.82rem] text-[var(--e-celadon-deep)] underline underline-offset-4 ${energFocus}`}
                      >
                        {copy.sizeGuide}
                      </a>
                    </div>
                    <select
                      id={id(`s${item.key}`)}
                      value={item.size}
                      disabled={!product}
                      onChange={(e) => update(item.key, { size: e.target.value })}
                      aria-invalid={errors.items && product && !item.size ? true : undefined}
                      className={inputClass}
                    >
                      <option value="">{copy.choose}</option>
                      {product?.sizes.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                      {product ? <option value={copy.sizeUnsureValue}>{copy.sizeUnsure}</option> : null}
                    </select>
                  </div>
                  <div>
                    <label htmlFor={id(`q${item.key}`)} className={labelClass}>
                      {copy.quantity}
                    </label>
                    <input
                      id={id(`q${item.key}`)}
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={20}
                      value={item.quantity}
                      onChange={(e) =>
                        update(item.key, { quantity: Math.min(20, Math.max(1, Number(e.target.value) || 1)) })
                      }
                      className={inputClass}
                    />
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <span />
                  {items.length > 1 ? (
                    <button
                      type="button"
                      onClick={() => setItems((list) => list.filter((it) => it.key !== item.key))}
                      className={`min-h-11 rounded-full px-3 text-[0.88rem] text-[var(--e-muted)] underline underline-offset-4 hover:text-[var(--e-ink)] ${energFocus}`}
                    >
                      {copy.removeItem} {index + 1}
                    </button>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
        {errors.items ? (
          <p role="alert" className={errorClass}>
            {errors.items}
          </p>
        ) : null}
        <button
          type="button"
          onClick={() => setItems((list) => [...list, emptyItem()])}
          className={`mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--e-line)] px-4 text-[0.92rem] font-medium text-[var(--e-ink)] hover:border-[var(--e-ink)] ${energFocus}`}
        >
          + {copy.addItem}
        </button>
      </fieldset>

      <div aria-live="polite" className="rounded-[16px] bg-[var(--e-soft)] p-5">
        <p className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="font-heading text-[1.05rem] font-semibold text-[var(--e-ink)]">{copy.summary}</span>
          <span className="font-heading text-[1.6rem] font-bold text-[var(--e-ink)]">
            {totalMyr ? `≈ ${totalEur}` : "—"}
          </span>
        </p>
        {totalMyr ? (
          <p className="mt-1 text-[0.85rem] text-[var(--e-muted)]">
            ({formatMyr(totalMyr, locale)}) · {copy.estimate}
          </p>
        ) : null}
      </div>

      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-2 font-heading text-[1.25rem] font-bold text-[var(--e-ink)]">{copy.title}</legend>
        {field("firstName", copy.firstName, { required: true, autoComplete: "given-name", error: errors.firstName })}
        {field("lastName", copy.lastName, { required: true, autoComplete: "family-name", error: errors.lastName })}
        {field("email", copy.email, { required: true, type: "email", autoComplete: "email", error: errors.email })}
        {field("phone", copy.phone, { type: "tel", autoComplete: "tel" })}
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
          section="shipping"
        />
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
      </fieldset>

      <details
        open={memberStatus !== "none"}
        className="group rounded-[16px] border border-[var(--e-line)] px-4 py-3 [&_summary::-webkit-details-marker]:hidden"
      >
        <summary className={`flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-[0.95rem] text-[var(--e-ink)] ${energFocus}`}>
          {copy.memberToggle}
          <span aria-hidden className="text-[var(--e-muted)] transition-transform group-open:rotate-45">+</span>
        </summary>
        <fieldset className="pb-2 pt-3">
          <legend className="sr-only">{copy.memberStatus}</legend>
          <div className="grid gap-2">
            {(["none", "member", "join"] as const).map((value) => (
              <label
                key={value}
                className="flex min-h-12 cursor-pointer items-center gap-3 rounded-[12px] border border-[var(--e-line)] px-4 py-3 text-[0.98rem] text-[var(--e-ink)] has-[:checked]:border-[var(--e-celadon-deep)] has-[:checked]:bg-[var(--e-celadon-wash)]"
              >
                <input
                  type="radio"
                  name="memberStatus"
                  value={value}
                  checked={memberStatus === value}
                  onChange={() => setMemberStatus(value)}
                  className="h-5 w-5 accent-[var(--e-celadon-deep)]"
                />
                {copy.memberOptions[value]}
              </label>
            ))}
          </div>
          {memberStatus === "member" ? <div className="mt-4 max-w-sm">{field("memberId", copy.memberId)}</div> : null}
        </fieldset>
      </details>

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
            aria-describedby={errors.consent ? id("consent-error") : undefined}
            className="mt-1 h-5 w-5 shrink-0 accent-[var(--e-celadon-deep)]"
          />
          <span>
            {copy.consent}{" "}
            <a href={privacyHref} className={`underline underline-offset-4 ${energFocus}`}>
              {copy.privacyLink}
            </a>
          </span>
        </label>
        {errors.consent ? (
          <p id={id("consent-error")} className={errorClass}>
            {errors.consent}
          </p>
        ) : null}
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

/**
 * Reads `?product=&colour=&size=` and pre-selects them, ignoring values the catalog doesn't have.
 * Render inside <Suspense> with a plain form as fallback.
 */
export function EnergOrderFormFromQuery(
  props: Omit<ComponentProps<typeof EnergOrderForm>, "initialProduct" | "initialVariant" | "initialSize" | "initialPackage">,
) {
  const params = useSearchParams();
  const requested = params.get("product");
  const initialProduct =
    requested && (ENERG_PRODUCT_IDS as readonly string[]).includes(requested) ? (requested as EnergProductId) : undefined;
  const product = initialProduct ? ENERG_PRODUCTS[initialProduct] : undefined;
  const colour = params.get("colour") ?? "";
  const size = params.get("size") ?? "";
  const initialVariant = product?.variants.some((v) => v.id === colour) ? colour : undefined;
  const initialSize =
    product && ((product.sizes as readonly string[]).includes(size) || size === props.copy.sizeUnsureValue) ? size : undefined;
  const initialPackage = params.get("package") === "1";
  return (
    <EnergOrderForm
      key={`${initialProduct ?? "none"}-${initialVariant ?? ""}-${initialSize ?? ""}-${initialPackage}`}
      {...props}
      initialProduct={initialProduct}
      initialVariant={initialVariant}
      initialSize={initialSize}
      initialPackage={initialPackage}
    />
  );
}
