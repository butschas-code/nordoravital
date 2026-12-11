import { Aurora } from "@/components/motion/ambient";
import { RootEnquiryForm } from "@/components/root-site/root-enquiry-form";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  ROOT_ANCHORS,
} from "@/lib/root-site";
import type { RootHomeCopy } from "@/lib/root-site-content";

/** Closing section: one specific invitation, direct contact details and the enquiry form. */
export function RootContact({
  copy,
  locale,
  privacyHref,
}: {
  copy: RootHomeCopy["contact"];
  locale: string;
  privacyHref: string;
}) {
  const linkClass =
    "inline-flex min-h-11 items-center font-medium text-[var(--brand-strong)] underline decoration-[var(--brand)]/50 underline-offset-4 hover:decoration-[var(--brand-strong)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-strong)]";

  return (
    <section
      id={ROOT_ANCHORS.contact}
      aria-labelledby="root-contact-title"
      className="band-mint relative isolate overflow-hidden px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <Aurora tone="sky" />
      <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <h2
            id="root-contact-title"
            className="max-w-[16ch] font-heading text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.08] text-[var(--text)]"
          >
            {copy.title}
          </h2>
          <p className="mt-6 max-w-[48ch] text-[1.06rem] leading-[1.7] text-[var(--muted)]">{copy.body}</p>

          <h3 className="mt-10 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
            {copy.directTitle}
          </h3>
          <dl className="mt-3 space-y-3 text-[1rem]">
            <div>
              <dt className="text-[0.9rem] text-[var(--muted)]">{copy.emailLabel}</dt>
              <dd>
                <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                  {CONTACT_EMAIL}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[0.9rem] text-[var(--muted)]">{copy.phoneLabel}</dt>
              <dd>
                <a href={`tel:${CONTACT_PHONE_TEL}`} className={linkClass}>
                  {CONTACT_PHONE_DISPLAY}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[0.9rem] text-[var(--muted)]">{copy.addressLabel}</dt>
              <dd className="text-[var(--text)]">{copy.address}</dd>
            </div>
          </dl>
        </div>

        <RootEnquiryForm copy={copy.form} locale={locale} privacyHref={privacyHref} />
      </div>
    </section>
  );
}
