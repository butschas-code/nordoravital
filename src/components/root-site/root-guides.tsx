import { RootEnquiryLink } from "@/components/root-site/root-enquiry-link";
import { ROOT_ANCHORS } from "@/lib/root-site";
import type { RootHomeCopy } from "@/lib/root-site-content";

/**
 * Preview of the planned enerG+ guides. There are no guide pages yet, so nothing here links to
 * a guide URL; the only action is a question through the enquiry form.
 */
export function RootGuides({ copy }: { copy: RootHomeCopy["guides"] }) {
  return (
    <section
      id={ROOT_ANCHORS.guides}
      aria-labelledby="root-guides-title"
      className="bg-[var(--bg)] px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <h2
            id="root-guides-title"
            className="font-heading text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.08] text-[var(--text)]"
          >
            {copy.title}
          </h2>
          <p className="mt-5 max-w-[46ch] text-[1.05rem] leading-[1.7] text-[var(--muted)]">{copy.intro}</p>
          <RootEnquiryLink
            href={`#${ROOT_ANCHORS.contact}`}
            topic="energ"
            className="btn-primary mt-8 min-h-11 px-6 text-base"
          >
            {copy.cta}
          </RootEnquiryLink>
        </div>

        <ol className="border-t border-[var(--border)]">
          {copy.items.map((item, index) => (
            <li
              key={item.title}
              className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-[var(--border)] py-7 sm:grid-cols-[3rem_1fr_auto] sm:items-baseline"
            >
              <span aria-hidden className="font-heading text-[1.1rem] font-semibold tabular-nums text-[var(--brand-strong)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-heading text-[1.25rem] font-semibold leading-snug text-[var(--text)]">{item.title}</h3>
                <p className="mt-2 max-w-[52ch] text-[1rem] leading-[1.65] text-[var(--muted)]">{item.body}</p>
              </div>
              <p className="col-start-2 mt-3 text-[0.85rem] font-medium text-[var(--muted)] sm:col-start-3 sm:mt-0">
                {copy.status}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
