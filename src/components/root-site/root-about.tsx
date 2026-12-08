import { ROOT_ANCHORS } from "@/lib/root-site";
import type { RootHomeCopy } from "@/lib/root-site-content";

/** Who Nordora Vital is, plus the enerG+ brand-ownership disclosure. */
export function RootAbout({ copy }: { copy: RootHomeCopy["about"] }) {
  return (
    <section
      id={ROOT_ANCHORS.about}
      aria-labelledby="root-about-title"
      className="bg-[var(--brand-deep)] px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <h2
            id="root-about-title"
            className="font-heading text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.08]"
          >
            {copy.title}
          </h2>
          <p className="mt-6 max-w-[54ch] text-[1.08rem] leading-[1.75] text-white/86">{copy.body}</p>
        </div>

        <div>
          <ul className="divide-y divide-white/15 border-y border-white/15">
            {copy.points.map((point) => (
              <li key={point.title} className="py-6">
                <h3 className="font-heading text-[1.2rem] font-semibold">{point.title}</h3>
                <p className="mt-2 max-w-[52ch] text-[1rem] leading-[1.65] text-white/78">{point.body}</p>
              </li>
            ))}
          </ul>

          <aside
            aria-labelledby="root-disclosure-title"
            className="mt-8 rounded-[16px] border border-white/20 bg-white/[0.06] p-6"
          >
            <h3 id="root-disclosure-title" className="font-heading text-[1rem] font-semibold text-white">
              {copy.disclosureTitle}
            </h3>
            <p className="mt-3 text-[0.98rem] leading-[1.65] text-white/90">{copy.disclosure}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
