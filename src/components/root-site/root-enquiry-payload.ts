import type { RootEnquiryTopic } from "@/components/root-site/root-enquiry-link";

/** English labels for the internal notification email (the team reads English). */
const TOPIC_FOR_EMAIL: Record<RootEnquiryTopic, string> = {
  energ: "enerG+ products",
  pro: "sanza Professional",
  home: "sanza Home",
  other: "Other",
};

/** The contact API accepts de/en/lv; Russian visitors are answered in English unless they ask otherwise. */
function replyLanguages(locale: string): ("de" | "en" | "lv")[] {
  if (locale === "de" || locale === "lv") return [locale];
  return ["en"];
}

/** Body for POST /api/contact (validated there by `contactSchema`). */
export function buildRootEnquiryPayload(input: {
  locale: string;
  topic: RootEnquiryTopic;
  product?: string;
  name: string;
  email: string;
  message: string;
}) {
  const category = [
    "Umbrella site",
    TOPIC_FOR_EMAIL[input.topic],
    input.topic === "energ" && input.product ? input.product : null,
    input.locale === "ru" ? "Russian page" : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return {
    name: input.name.trim(),
    professionalCategory: category,
    email: input.email.trim(),
    preferredContactMethod: "email" as const,
    message: input.message.trim(),
    languages: replyLanguages(input.locale),
    consentContact: true as const,
    source: "contact" as const,
  };
}
