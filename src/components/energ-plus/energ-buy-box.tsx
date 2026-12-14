"use client";

import { useId, useState } from "react";
import { Arrow, energBtnDark, energFocus } from "./energ-parts";

type Variant = { id: string; label: string; swatch: string };

/**
 * Colour and size pickers beside the price on a product page. The choice travels to the order
 * form as `?product=&colour=&size=#order-form`, so the buyer never picks twice. Choosing a size is
 * optional here: "Not sure" sends the order form's "please advise" value.
 */
export function EnergBuyBox({
  productId,
  variants,
  sizes,
  orderBase,
  labels,
}: {
  productId: string;
  variants: Variant[];
  sizes: readonly string[];
  /** The localized order page path, without query. */
  orderBase: string;
  labels: {
    colour: string;
    size: string;
    notSure: string;
    /** The order form's value for "not sure". */
    notSureValue: string;
    order: string;
    noPayment: string;
    sizeGuide: string;
    sizeGuideHref: string;
  };
}) {
  const uid = useId();
  const [colour, setColour] = useState(variants[0]?.id ?? "");
  const [size, setSize] = useState("");

  const params = new URLSearchParams({ product: productId, colour });
  if (size) params.set("size", size);
  const href = `${orderBase}?${params.toString()}#order-form`;

  const chip = (selected: boolean) =>
    `inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border px-4 text-[0.92rem] font-medium transition-colors ${
      selected
        ? "border-[var(--e-ink)] bg-[var(--e-ink)] text-white"
        : "border-[var(--e-line)] bg-white text-[var(--e-ink)] hover:border-[var(--e-ink)]/50"
    } ${energFocus}`;

  return (
    <div className="space-y-5">
      <fieldset>
        <legend className="text-[0.9rem] font-medium text-[var(--e-muted)]">{labels.colour}</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {variants.map((v) => (
            <label key={v.id} className={`${chip(colour === v.id)} cursor-pointer`}>
              <input
                type="radio"
                name={`${uid}-colour`}
                value={v.id}
                checked={colour === v.id}
                onChange={() => setColour(v.id)}
                className="sr-only"
              />
              <span aria-hidden className="h-3.5 w-3.5 rounded-full border border-black/15" style={{ background: v.swatch }} />
              {v.label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <div className="flex items-baseline justify-between gap-3">
          <legend className="text-[0.9rem] font-medium text-[var(--e-muted)]">{labels.size}</legend>
          <a
            href={labels.sizeGuideHref}
            className={`text-[0.85rem] text-[var(--e-celadon-deep)] underline underline-offset-4 ${energFocus}`}
          >
            {labels.sizeGuide}
          </a>
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {[...sizes, labels.notSureValue].map((s) => (
            <label key={s} className={`${chip(size === s)} cursor-pointer`}>
              <input
                type="radio"
                name={`${uid}-size`}
                value={s}
                checked={size === s}
                onChange={() => setSize(s)}
                className="sr-only"
              />
              {s === labels.notSureValue ? labels.notSure : s}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <a href={href} className={energBtnDark}>
          {labels.order} <Arrow />
        </a>
        <p className="mt-3 max-w-[44ch] text-[0.88rem] leading-relaxed text-[var(--e-muted)]">{labels.noPayment}</p>
      </div>
    </div>
  );
}
