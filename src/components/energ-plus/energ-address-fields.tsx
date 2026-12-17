"use client";

import { useMemo } from "react";
import {
  addressProblems,
  countryOptions,
  postcodeRequired,
  splitStreet,
  US_STATES,
  type AddressField,
  type AddressValue,
} from "@/lib/energ-plus/address";
import type { AddressFieldsCopy, FormCommonCopy } from "@/lib/energ-plus/copy/types";
import { errorClass, inputClass, labelClass } from "./energ-order-form";

export const emptyAddress = (): Required<AddressValue> => ({
  country: "",
  street: "",
  houseNumber: "",
  addressLine2: "",
  postalCode: "",
  city: "",
  state: "",
});

/** Error messages for the address fields that need fixing. */
export function addressErrors(a: AddressValue, errors: FormCommonCopy["errors"]): Partial<Record<AddressField, string>> {
  const out: Partial<Record<AddressField, string>> = {};
  for (const f of addressProblems(a)) out[f] = addressErrorText(f, a.country, errors);
  return out;
}

export function addressErrorText(f: AddressField, country: string, errors: FormCommonCopy["errors"]) {
  return f === "postalCode" && country === "US" ? errors.zip : errors[f];
}

/** The address as the API takes it: trimmed, optional parts left out when empty. */
export function addressPayload(a: Required<AddressValue>) {
  return {
    country: a.country,
    street: a.street.trim(),
    houseNumber: a.houseNumber.trim(),
    addressLine2: a.addressLine2.trim() || undefined,
    postalCode: a.postalCode.trim() || undefined,
    city: a.city.trim(),
    state: a.country === "US" ? a.state : undefined,
  };
}

/**
 * Country, street, house number, address line 2, postcode (ZIP in the US), city, and the
 * state for US addresses. Field ids come from `id(name)`, so the form can focus the first error.
 */
export function EnergAddressFields({
  value,
  onChange,
  errors,
  copy,
  countryLabel,
  legend,
  help,
  locale,
  id,
  section,
}: {
  value: Required<AddressValue>;
  onChange: (next: Required<AddressValue>) => void;
  errors: Partial<Record<AddressField, string>>;
  copy: AddressFieldsCopy;
  countryLabel: string;
  legend: string;
  help?: string;
  locale: string;
  id: (name: string) => string;
  /** Autofill section, e.g. "shipping". */
  section?: string;
}) {
  const options = useMemo(() => countryOptions(locale), [locale]);
  const us = value.country === "US";
  const ac = (token: string) => (section ? `${section} ${token}` : token);
  const set = (patch: Partial<AddressValue>) => onChange({ ...value, ...patch });

  const describedBy = (name: string, extra?: string) =>
    [extra, errors[name as AddressField] ? id(`${name}-error`) : ""].filter(Boolean).join(" ") || undefined;
  const err = (name: AddressField) =>
    errors[name] ? (
      <p id={id(`${name}-error`)} className={errorClass}>
        {errors[name]}
      </p>
    ) : null;
  const req = <span className="text-[var(--e-muted)]"> *</span>;

  const input = (
    name: "street" | "houseNumber" | "addressLine2" | "postalCode" | "city",
    label: string,
    opts: { required?: boolean; autoComplete?: string; inputMode?: "numeric"; onBlur?: () => void } = {},
  ) => (
    <>
      <label htmlFor={id(name)} className={labelClass}>
        {label}
        {opts.required ? req : null}
      </label>
      <input
        id={id(name)}
        name={name}
        type="text"
        autoComplete={opts.autoComplete}
        inputMode={opts.inputMode}
        value={value[name]}
        onChange={(e) => set({ [name]: e.target.value })}
        onBlur={opts.onBlur}
        aria-invalid={errors[name as AddressField] ? true : undefined}
        aria-describedby={describedBy(name)}
        required={opts.required}
        className={inputClass}
      />
      {name !== "addressLine2" ? err(name) : null}
    </>
  );

  return (
    <fieldset className="grid gap-4 sm:col-span-2 sm:grid-cols-6" aria-describedby={help ? id("address-help") : undefined}>
      <legend className="mb-1 text-[1rem] font-semibold text-[var(--e-ink)]">{legend}</legend>
      {help ? (
        <p id={id("address-help")} className="-mt-2 text-[0.84rem] text-[var(--e-muted)] sm:col-span-6">
          {help}
        </p>
      ) : null}

      <div className="sm:col-span-3">
        <label htmlFor={id("country")} className={labelClass}>
          {countryLabel}
          {req}
        </label>
        <select
          id={id("country")}
          name="country"
          autoComplete={ac("country")}
          value={value.country}
          onChange={(e) => {
            const country = e.target.value;
            onChange({ ...value, country, state: country === "US" ? value.state : "" });
          }}
          aria-invalid={errors.country ? true : undefined}
          aria-describedby={describedBy("country")}
          required
          className={inputClass}
        >
          <option value="">{copy.choose}</option>
          {options.pinned.map(([code, name]) => (
            <option key={code} value={code} suppressHydrationWarning>
              {name}
            </option>
          ))}
          <option disabled>──────────</option>
          {options.rest.map(([code, name]) => (
            <option key={code} value={code} suppressHydrationWarning>
              {name}
            </option>
          ))}
        </select>
        {err("country")}
      </div>
      <div className="hidden sm:col-span-3 sm:block" />

      <div className="sm:col-span-4">
        {input("street", copy.street, {
          required: true,
          autoComplete: ac("address-line1"),
          // Autofill often puts "Main Street 12" here: move the number to its own field.
          onBlur: () => {
            if (value.houseNumber.trim()) return;
            const split = splitStreet(value.country, value.street);
            if (split) set(split);
          },
        })}
      </div>
      <div className="sm:col-span-2">{input("houseNumber", copy.houseNumber, { required: true })}</div>

      <div className="sm:col-span-6">{input("addressLine2", copy.line2, { autoComplete: ac("address-line2") })}</div>

      <div className="sm:col-span-2">
        {input(
          "postalCode",
          `${us ? copy.zip : copy.postalCode}${!value.country || postcodeRequired(value.country) ? "" : ` ${copy.optional}`}`,
          {
            required: !value.country || postcodeRequired(value.country),
            autoComplete: ac("postal-code"),
            inputMode: us ? "numeric" : undefined,
          },
        )}
      </div>
      <div className="sm:col-span-4">{input("city", copy.city, { required: true, autoComplete: ac("address-level2") })}</div>

      {us ? (
        <div className="sm:col-span-3">
          <label htmlFor={id("state")} className={labelClass}>
            {copy.state}
            {req}
          </label>
          <select
            id={id("state")}
            name="state"
            autoComplete={ac("address-level1")}
            value={value.state}
            onChange={(e) => set({ state: e.target.value })}
            aria-invalid={errors.state ? true : undefined}
            aria-describedby={describedBy("state")}
            required
            className={inputClass}
          >
            <option value="">{copy.choose}</option>
            {US_STATES.map(([code, name]) => (
              <option key={code} value={code}>
                {name}
              </option>
            ))}
          </select>
          {err("state")}
        </div>
      ) : null}
    </fieldset>
  );
}
