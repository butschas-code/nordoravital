"use client";

import type { ReactNode } from "react";

export type RootEnquiryTopic = "energ" | "pro" | "home" | "other";

export type RootEnquiryDetail = { topic: RootEnquiryTopic; product?: string };

/** Fired on window when a CTA should prefill the homepage enquiry form. */
export const ROOT_ENQUIRY_EVENT = "nordora:root-enquiry";

/**
 * A link to the homepage enquiry form that also preselects its topic (and product).
 * Without JavaScript it is a plain anchor link to the form.
 */
export function RootEnquiryLink({
  href,
  topic,
  product,
  className,
  children,
}: {
  href: string;
  topic: RootEnquiryTopic;
  product?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={className}
      onClick={() => {
        window.dispatchEvent(
          new CustomEvent<RootEnquiryDetail>(ROOT_ENQUIRY_EVENT, { detail: { topic, product } }),
        );
      }}
    >
      {children}
    </a>
  );
}
