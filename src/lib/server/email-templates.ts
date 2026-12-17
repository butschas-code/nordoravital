/**
 * Branded, email-client-safe HTML (tables + inline styles only).
 * Two layouts: the team notification sent to the inbox, and the confirmation
 * sent to the person who filled in the form.
 */
import { escapeHtml } from "./send-email";

const SITE = "https://www.nordoravital.com";
const LOGO = `${SITE}/images/brand/nordora-logo-192.png`;

const C = {
  page: "#f3f5f5",
  card: "#ffffff",
  ink: "#121314",
  body: "#3c4442",
  muted: "#77807d",
  line: "#e4e9e8",
  soft: "#f1f6f3",
  accent: "#2f7d6b",
  forest: "#46624f",
};

const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Helvetica,Arial,sans-serif";

const e = escapeHtml;
const nl2br = (s: string) => e(s).replace(/\n/g, "<br>");

export type Brand = "nordora" | "energ";

function header(brand: Brand) {
  const logo = `<a href="${SITE}" style="text-decoration:none"><img src="${LOGO}" width="44" height="40" alt="Nordora Vital" style="display:block;border:0;width:44px;height:40px"></a>`;
  if (brand === "nordora") return logo;
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
  <td valign="middle">${logo}</td>
  <td valign="middle" style="padding:0 14px"><div style="width:1px;height:28px;background:${C.line}"></div></td>
  <td valign="middle" style="font-family:${FONT};font-size:22px;font-weight:700;letter-spacing:-.01em;color:${C.ink}"><a href="${SITE}/en/energ-plus" style="color:${C.ink};text-decoration:none">enerG<span style="color:${C.accent}">+</span></a></td>
</tr></table>`;
}

function shell(preheader: string, inner: string, footer: string, lang = "en", brand: Brand = "nordora") {
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>Nordora Vital</title>
</head>
<body style="margin:0;padding:0;background:${C.page};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.page}">${e(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.page}">
<tr><td align="center" style="padding:32px 16px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px">
    <tr><td style="padding:0 4px 20px">
      ${header(brand)}
    </td></tr>
    <tr><td style="background:${C.card};border-radius:20px;border:1px solid ${C.line};overflow:hidden">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
        <tr><td style="height:4px;line-height:4px;font-size:0;background:${C.accent};background-image:linear-gradient(90deg,${C.forest},${C.accent},#8fbfae)">&nbsp;</td></tr>
        <tr><td style="padding:36px 36px 32px;font-family:${FONT};color:${C.body};font-size:15px;line-height:1.6">${inner}</td></tr>
      </table>
    </td></tr>
    <tr><td style="padding:22px 8px 0;font-family:${FONT};font-size:12px;line-height:1.6;color:${C.muted};text-align:center">${footer}</td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;
}

function eyebrow(text: string) {
  return `<p style="margin:0 0 10px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:${C.accent}">${e(text)}</p>`;
}

function heading(text: string) {
  return `<h1 style="margin:0 0 14px;font-size:26px;line-height:1.25;font-weight:700;color:${C.ink};letter-spacing:-.01em">${e(text)}</h1>`;
}

function para(html: string, extra = "") {
  return `<p style="margin:0 0 16px;${extra}">${html}</p>`;
}

function button(href: string, label: string, primary = true) {
  const bg = primary ? C.ink : C.card;
  const fg = primary ? "#ffffff" : C.ink;
  const border = primary ? C.ink : C.line;
  return `<a href="${e(href)}" style="display:inline-block;padding:12px 22px;margin:0 8px 8px 0;border-radius:999px;background:${bg};color:${fg};border:1px solid ${border};font-weight:600;font-size:14px;text-decoration:none">${e(label)}</a>`;
}

function rowsTable(rows: [string, string][]) {
  const body = rows
    .map(
      ([k, v], i) => `<tr>
  <td valign="top" style="padding:12px 16px 12px 0;width:38%;font-size:13px;color:${C.muted};${i ? `border-top:1px solid ${C.line};` : ""}">${e(k)}</td>
  <td valign="top" style="padding:12px 0;font-size:14px;color:${C.ink};${i ? `border-top:1px solid ${C.line};` : ""}">${nl2br(v)}</td>
</tr>`,
    )
    .join("");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 4px">${body}</table>`;
}

function softBox(inner: string) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:6px 0 22px"><tr><td style="background:${C.soft};border-radius:14px;padding:18px 20px;font-size:14px;color:${C.ink};line-height:1.6">${inner}</td></tr></table>`;
}

function steps(items: string[]) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 20px">${items
    .map(
      (t, i) => `<tr>
  <td valign="top" style="width:34px;padding:0 0 12px"><div style="width:24px;height:24px;border-radius:12px;background:${C.accent};color:#fff;font-size:12px;font-weight:700;line-height:24px;text-align:center">${i + 1}</div></td>
  <td valign="top" style="padding:2px 0 12px;font-size:14px;color:${C.body}">${e(t)}</td>
</tr>`,
    )
    .join("")}</table>`;
}

/* ------------------------------------------------------------------ */
/* Team notification                                                   */
/* ------------------------------------------------------------------ */

export type TeamEmail = {
  label: string; // e.g. "New enerG+ order request"
  name: string;
  email: string;
  phone?: string;
  summary?: string; // short highlight shown in a soft box (items, interest…)
  rows: [string, string][];
  brand?: Brand;
};

export function teamEmailHtml(t: TeamEmail) {
  const tel = t.phone ? t.phone.replace(/[^\d+]/g, "") : "";
  const wa = tel ? tel.replace(/^\+/, "") : "";
  const inner = [
    eyebrow(t.label),
    heading(t.name),
    para(`<a href="mailto:${e(t.email)}" style="color:${C.accent};text-decoration:none">${e(t.email)}</a>${t.phone ? ` &nbsp;·&nbsp; ${e(t.phone)}` : ""}`, `color:${C.muted};font-size:14px`),
    t.summary ? softBox(nl2br(t.summary)) : "",
    `<div style="margin:0 0 18px">${button(`mailto:${t.email}`, `Reply to ${t.name.split(" ")[0]}`)}${tel ? button(`tel:${tel}`, "Call", false) : ""}${wa ? button(`https://wa.me/${wa}`, "WhatsApp", false) : ""}</div>`,
    rowsTable(t.rows),
  ].join("");
  const footer = `Sent from the form on <a href="${SITE}" style="color:${C.muted}">nordoravital.com</a>. Hitting reply answers ${e(t.email)} directly.`;
  return shell(`${t.label}: ${t.name}`, inner, footer, "en", t.brand);
}

/* ------------------------------------------------------------------ */
/* Confirmation to the sender                                          */
/* ------------------------------------------------------------------ */

export type Lang = "en" | "de" | "lv" | "tr";

type ConfirmCopy = {
  subject: string;
  preheader: string;
  eyebrow: string;
  hello: (first: string) => string;
  intro: string;
  summaryLabel?: string;
  nextLabel: string;
  next: string[];
  outro: string;
  cta?: { label: string; href: string };
};

const SIGN: Record<Lang, { team: string; questions: string; note: string }> = {
  en: { team: "Warm regards,<br>the Nordora Vital team", questions: "Questions? Just reply to this email.", note: "You are receiving this because you sent us a request on nordoravital.com." },
  de: { team: "Herzliche Grüße<br>Ihr Nordora Vital Team", questions: "Fragen? Antworten Sie einfach auf diese E-Mail.", note: "Sie erhalten diese E-Mail, weil Sie uns über nordoravital.com eine Anfrage gesendet haben." },
  lv: { team: "Ar siltiem sveicieniem,<br>Nordora Vital komanda", questions: "Jautājumi? Vienkārši atbildiet uz šo e-pastu.", note: "Jūs saņemat šo e-pastu, jo nosūtījāt mums pieprasījumu vietnē nordoravital.com." },
  tr: { team: "Sevgiyle,<br>Nordora Vital ekibi", questions: "Sorunuz mu var? Bu e-postayı yanıtlamanız yeterli.", note: "Bu e-postayı nordoravital.com üzerinden bize talep gönderdiğiniz için alıyorsunuz." },
};

const ECENTRA_NOTE: Record<Lang, string> = {
  en: "Nordora Vital SIA is an independent ECentra member. enerG+ is a trademark of ECentra.",
  de: "Nordora Vital SIA ist unabhängiges ECentra-Mitglied. enerG+ ist eine Marke von ECentra.",
  lv: "Nordora Vital SIA ir neatkarīgs ECentra biedrs. enerG+ ir ECentra preču zīme.",
  tr: "Nordora Vital SIA bağımsız bir ECentra üyesidir. enerG+, ECentra'nın ticari markasıdır.",
};

export const ORDER_CONFIRM: Record<Lang, ConfirmCopy> = {
  en: {
    subject: "We've received your enerG+ order request",
    preheader: "Nothing has been charged. We'll be in touch to arrange a short call and order together.",
    eyebrow: "Order request received",
    hello: (f) => `Thank you, ${f}.`,
    intro: "Your enerG+ order request has reached us. Nothing has been charged yet.",
    summaryLabel: "Your request",
    nextLabel: "What happens next",
    next: [
      "We get in touch, usually within one working day, to arrange a short online call at a time that suits you.",
      "In the call we check your sizes, the final euro price and delivery, and place your order with ECentra together.",
      "Your enerG+ is on its way to you.",
    ],
    outro: "We're happy you're here, and we can't wait for you to feel the difference.",
    cta: { label: "How to wear enerG+", href: `${SITE}/en/energ-plus/how-to-wear` },
  },
  de: {
    subject: "Wir haben Ihre enerG+ Bestellanfrage erhalten",
    preheader: "Es wurde nichts berechnet. Wir melden uns für ein kurzes Gespräch und bestellen gemeinsam.",
    eyebrow: "Bestellanfrage erhalten",
    hello: (f) => `Vielen Dank, ${f}.`,
    intro: "Ihre enerG+ Bestellanfrage ist bei uns angekommen. Es wurde noch nichts berechnet.",
    summaryLabel: "Ihre Anfrage",
    nextLabel: "So geht es weiter",
    next: [
      "Wir melden uns, meist innerhalb eines Werktags, und vereinbaren ein kurzes Online-Gespräch zu einer Zeit, die Ihnen passt.",
      "Im Gespräch prüfen wir Ihre Größen, den Endpreis in Euro und die Lieferung und geben Ihre Bestellung gemeinsam bei ECentra auf.",
      "Ihr enerG+ ist auf dem Weg zu Ihnen.",
    ],
    outro: "Schön, dass Sie da sind. Wir freuen uns darauf, dass Sie es selbst spüren.",
    cta: { label: "So tragen Sie enerG+", href: `${SITE}/de/energ-plus/how-to-wear` },
  },
  lv: {
    subject: "Esam saņēmuši jūsu enerG+ pasūtījuma pieprasījumu",
    preheader: "Nekas nav iekasēts. Sazināsimies, lai vienotos par īsu sarunu un pasūtītu kopā.",
    eyebrow: "Pieprasījums saņemts",
    hello: (f) => `Paldies, ${f}!`,
    intro: "Jūsu enerG+ pasūtījuma pieprasījums ir saņemts. Pagaidām nekas nav iekasēts.",
    summaryLabel: "Jūsu pieprasījums",
    nextLabel: "Kas notiks tālāk",
    next: [
      "Mēs sazināsimies, parasti vienas darba dienas laikā, un vienosimies par īsu tiešsaistes sarunu jums ērtā laikā.",
      "Sarunā pārbaudīsim izmērus, galīgo cenu eiro un piegādi un kopā noformēsim pasūtījumu ECentra.",
      "Jūsu enerG+ ir ceļā pie jums.",
    ],
    outro: "Priecājamies, ka esat šeit, un nevaram sagaidīt, kad to sajutīsiet paši.",
    cta: { label: "Kā valkāt enerG+", href: `${SITE}/lv/energ-plus/how-to-wear` },
  },
  tr: {
    subject: "enerG+ sipariş talebinizi aldık",
    preheader: "Henüz ücret alınmadı. Kısa bir görüşme için size ulaşacağız ve birlikte sipariş vereceğiz.",
    eyebrow: "Sipariş talebi alındı",
    hello: (f) => `Teşekkürler, ${f}.`,
    intro: "enerG+ sipariş talebiniz bize ulaştı. Henüz hiçbir ücret alınmadı.",
    summaryLabel: "Talebiniz",
    nextLabel: "Bundan sonra ne olacak",
    next: [
      "Genellikle bir iş günü içinde size ulaşır, size uygun bir saatte kısa bir online görüşme ayarlarız.",
      "Görüşmede bedenlerinizi, nihai euro fiyatını ve teslimatı kontrol eder, siparişinizi ECentra'ya birlikte veririz.",
      "enerG+ ürününüz size doğru yola çıkar.",
    ],
    outro: "Aramızda olmanıza çok sevindik. Farkı hissetmenizi sabırsızlıkla bekliyoruz.",
    cta: { label: "enerG+ nasıl giyilir", href: `${SITE}/tr/energ-plus/how-to-wear` },
  },
};

export const PARTNER_CONFIRM: Record<Lang, ConfirmCopy> = {
  en: {
    subject: "Thanks for your interest in sharing enerG+",
    preheader: "We'll be in touch personally to tell you more.",
    eyebrow: "Request received",
    hello: (f) => `Thank you, ${f}.`,
    intro: "It's lovely that you'd like to share the joy of enerG+ with others. We've received your request.",
    nextLabel: "What happens next",
    next: [
      "We'll get in touch personally, in the language you chose.",
      "We'll tell you how sharing enerG+ works and answer all your questions.",
      "You decide in your own time. There's no obligation.",
    ],
    outro: "We look forward to talking with you.",
    cta: { label: "Explore enerG+", href: `${SITE}/en/energ-plus` },
  },
  de: {
    subject: "Danke für Ihr Interesse, enerG+ weiterzuempfehlen",
    preheader: "Wir melden uns persönlich und erzählen Ihnen mehr.",
    eyebrow: "Anfrage erhalten",
    hello: (f) => `Vielen Dank, ${f}.`,
    intro: "Schön, dass Sie die Freude an enerG+ mit anderen teilen möchten. Ihre Anfrage ist bei uns angekommen.",
    nextLabel: "So geht es weiter",
    next: [
      "Wir melden uns persönlich bei Ihnen, in der Sprache Ihrer Wahl.",
      "Wir erklären Ihnen, wie das Weiterempfehlen funktioniert, und beantworten alle Fragen.",
      "Sie entscheiden in Ruhe. Es gibt keinerlei Verpflichtung.",
    ],
    outro: "Wir freuen uns auf das Gespräch mit Ihnen.",
    cta: { label: "enerG+ entdecken", href: `${SITE}/de/energ-plus` },
  },
  lv: {
    subject: "Paldies par interesi dalīties ar enerG+",
    preheader: "Mēs personīgi sazināsimies un pastāstīsim vairāk.",
    eyebrow: "Pieprasījums saņemts",
    hello: (f) => `Paldies, ${f}!`,
    intro: "Ir brīnišķīgi, ka vēlaties dalīties ar enerG+ prieku ar citiem. Jūsu pieprasījums ir saņemts.",
    nextLabel: "Kas notiks tālāk",
    next: [
      "Mēs ar jums personīgi sazināsimies jūsu izvēlētajā valodā.",
      "Pastāstīsim, kā darbojas dalīšanās ar enerG+, un atbildēsim uz visiem jautājumiem.",
      "Jūs izlemjat savā tempā. Nekādu saistību.",
    ],
    outro: "Gaidām sarunu ar jums.",
    cta: { label: "Iepazīt enerG+", href: `${SITE}/lv/energ-plus` },
  },
  tr: {
    subject: "enerG+'yı paylaşmaya gösterdiğiniz ilgi için teşekkürler",
    preheader: "Size daha fazlasını anlatmak için kişisel olarak iletişime geçeceğiz.",
    eyebrow: "Talep alındı",
    hello: (f) => `Teşekkürler, ${f}.`,
    intro: "enerG+ keyfini başkalarıyla paylaşmak istemeniz harika. Talebinizi aldık.",
    nextLabel: "Bundan sonra ne olacak",
    next: [
      "Seçtiğiniz dilde sizinle kişisel olarak iletişime geçeceğiz.",
      "enerG+ paylaşımının nasıl işlediğini anlatıp tüm sorularınızı yanıtlayacağız.",
      "Kararı kendi zamanınızda verirsiniz. Hiçbir yükümlülük yoktur.",
    ],
    outro: "Sizinle konuşmayı dört gözle bekliyoruz.",
    cta: { label: "enerG+'yı keşfedin", href: `${SITE}/tr/energ-plus` },
  },
};

export const ENQUIRY_CONFIRM: Record<"en" | "de" | "lv", ConfirmCopy> = {
  en: {
    subject: "We've received your message",
    preheader: "Thank you. We'll get back to you personally.",
    eyebrow: "Message received",
    hello: (f) => `Thank you, ${f}.`,
    intro: "Your message has reached the Nordora Vital team.",
    nextLabel: "What happens next",
    next: ["We read every message personally.", "We'll get back to you by your preferred way of contact."],
    outro: "We look forward to talking with you.",
  },
  de: {
    subject: "Wir haben Ihre Nachricht erhalten",
    preheader: "Vielen Dank. Wir melden uns persönlich bei Ihnen.",
    eyebrow: "Nachricht erhalten",
    hello: (f) => `Vielen Dank, ${f}.`,
    intro: "Ihre Nachricht ist beim Nordora Vital Team angekommen.",
    nextLabel: "So geht es weiter",
    next: ["Wir lesen jede Nachricht persönlich.", "Wir melden uns auf dem von Ihnen gewünschten Weg bei Ihnen."],
    outro: "Wir freuen uns auf das Gespräch mit Ihnen.",
  },
  lv: {
    subject: "Esam saņēmuši jūsu ziņu",
    preheader: "Paldies! Mēs ar jums personīgi sazināsimies.",
    eyebrow: "Ziņa saņemta",
    hello: (f) => `Paldies, ${f}!`,
    intro: "Jūsu ziņa ir nonākusi pie Nordora Vital komandas.",
    nextLabel: "Kas notiks tālāk",
    next: ["Mēs katru ziņu izlasām personīgi.", "Sazināsimies ar jums jūsu izvēlētajā veidā."],
    outro: "Gaidām sarunu ar jums.",
  },
};

export function confirmationHtml(
  copy: ConfirmCopy,
  lang: Lang,
  firstName: string,
  summary?: string,
  ecentra = false,
) {
  const sign = SIGN[lang];
  const inner = [
    eyebrow(copy.eyebrow),
    heading(copy.hello(firstName)),
    para(e(copy.intro)),
    summary
      ? `<p style="margin:8px 0 6px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:${C.muted}">${e(copy.summaryLabel ?? "")}</p>${softBox(nl2br(summary))}`
      : "",
    `<p style="margin:8px 0 12px;font-size:16px;font-weight:700;color:${C.ink}">${e(copy.nextLabel)}</p>`,
    steps(copy.next),
    para(e(copy.outro)),
    copy.cta ? `<div style="margin:6px 0 22px">${button(copy.cta.href, copy.cta.label)}</div>` : "",
    para(sign.team, `margin:0;color:${C.ink}`),
  ].join("");
  const footer = [
    e(sign.questions),
    `Nordora Vital SIA · Ādaži, Latvia · <a href="mailto:info@nordoravital.com" style="color:${C.muted}">info@nordoravital.com</a> · <a href="${SITE}" style="color:${C.muted}">nordoravital.com</a>`,
    ecentra ? e(ECENTRA_NOTE[lang]) : "",
    e(sign.note),
  ]
    .filter(Boolean)
    .join("<br>");
  return shell(copy.preheader, inner, footer, lang, ecentra ? "energ" : "nordora");
}

export function confirmationText(copy: ConfirmCopy, lang: Lang, firstName: string, summary?: string) {
  const sign = SIGN[lang];
  return [
    copy.hello(firstName),
    "",
    copy.intro,
    ...(summary ? ["", `${copy.summaryLabel ?? ""}:`, summary] : []),
    "",
    `${copy.nextLabel}:`,
    ...copy.next.map((s, i) => `${i + 1}. ${s}`),
    "",
    copy.outro,
    ...(copy.cta ? ["", `${copy.cta.label}: ${copy.cta.href}`] : []),
    "",
    sign.team.replace("<br>", "\n"),
    "",
    sign.questions,
    "Nordora Vital SIA · Ādaži, Latvia · info@nordoravital.com",
  ].join("\n");
}
