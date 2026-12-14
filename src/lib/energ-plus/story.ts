/**
 * Emotional storytelling copy for the enerG+ overview (hero, manifesto, fabric story, day,
 * closing). Product facts and claims stay in `copy/*.ts`; this file only carries the voice.
 * Rule: sensation and fabric only. No health outcomes, no "improves circulation" and the like.
 */

export type EnergStory = {
  hero: {
    /** Each line animates in on its own. */
    titleLines: string[];
    lead: string;
    primaryCta: string;
    fromLabel: string;
    pieces: string;
    /** Second hero button, to the range. */
    secondaryCta: string;
    /** Reassurance line under the hero buttons. Placeholder: , e.g. "From approx. €35". */
    note: string;
  };
  manifesto: { lines: string[]; body: string };
  fabric: { title: string; lead: string };
  day: { title: string; lead: string };
  closing: { title: string; body: string; reassurance: string };
  /** One emotional line per page, set over a full-bleed parallax photograph. */
  bands: Record<"hub" | "hubAfter" | "product" | "technology" | "howToWear" | "journal" | "sizes" | "faq" | "order", string>;
};

const en: EnergStory = {
  hero: {
    titleLines: ["Feel good in your skin,", "all day."],
    lead: "Wellness wear with graphene in the yarn and terahertz patches built in. Socks, leggings and a tee that keep you warm, light and full of energy, from your morning walk to a good night's sleep.",
    primaryCta: "Find your piece",
    fromLabel: "From",
    pieces: "Three pieces",
    secondaryCta: "See the three pieces",
    note: "Personal reply within one working day · No payment until you confirm",
  },
  manifesto: {
    lines: ["Warm. Light.", "Full of life."],
    body: "That first warm step of the morning. A long day that still feels easy in the evening. A quiet hour on the sofa where everything just feels good. enerG+ is clothing you forget you're wearing, until you notice how good you feel.",
  },
  fabric: {
    title: "Clothing that does more than cover you.",
    lead: "In enerG+, graphene is built into the yarn and thin terahertz patches are bonded into each garment, so your clothes take part in how your day feels: energised, relaxed, light and fresh.",
  },
  day: {
    title: "A day that feels light.",
    lead: "From your first coffee to the last page at night: energised, relaxed and fresh. Worn every day, not saved for later.",
  },
  closing: {
    title: "Ready when you are.",
    body: "Tell us what you'd like. We reply personally, help with sizes, confirm the price in euro and take care of the rest.",
    reassurance: "No payment until you confirm. Replies in English, German, Latvian and Turkish.",
  },
  bands: {
    hub: "Step outside. Stay a little longer.",
    hubAfter: "Lighter steps. Looser shoulders. Better nights.",
    product: "Put it on. Step out. Keep going.",
    technology: "Science you never have to think about.",
    howToWear: "Wear it daily. Make it yours.",
    journal: "Read slowly. Then go outside.",
    sizes: "The right fit feels like nothing at all.",
    faq: "Straight answers, so you can get back to your day.",
    order: "A few details, a personal reply, and you're on your way.",
  },
};

const lv: EnergStory = {
  hero: {
    titleLines: ["Labi jūtieties savā ādā,", "visu dienu."],
    lead: "Labsajūtas apģērbs ar grafēnu dzijā un iestrādātiem terahercu ielāpiem. Zeķes, legingi un krekls, kas jūs uztur siltu, vieglu un enerģijas pilnu – no rīta pastaigas līdz labam miegam.",
    primaryCta: "Atrodiet savu",
    fromLabel: "Cenas no",
    pieces: "Trīs apģērbi",
    secondaryCta: "Apskatīt trīs apģērbus",
    note: "Personīga atbilde vienas darba dienas laikā · Nekādu maksājumu, kamēr neapstiprināt",
  },
  manifesto: {
    lines: ["Silti. Viegli.", "Dzīvesprieka pilni."],
    body: "Pirmais siltais rīta solis. Gara diena, kas vakarā joprojām šķiet viegla. Mierīga stunda uz dīvāna, kad viss vienkārši ir labi. enerG+ ir apģērbs, ko aizmirstat valkājam, līdz pamanāt, cik labi jūtaties.",
  },
  fabric: {
    title: "Apģērbs, kas dara vairāk nekā tikai apsedz.",
    lead: "enerG+ grafēns ir iestrādāts dzijā, un plāni terahercu ielāpi ir iestrādāti katrā apģērbā, tāpēc jūsu drēbes piedalās tajā, kā jūtas jūsu diena: enerģiski, atslābināti, viegli un svaigi.",
  },
  day: {
    title: "Diena, kas šķiet viegla.",
    lead: "No pirmās kafijas līdz pēdējai lappusei vakarā: enerģiski, atslābināti un svaigi. Valkāšanai katru dienu, nevis glabāšanai.",
  },
  closing: {
    title: "Gatavi, kad esat jūs.",
    body: "Pastāstiet, ko vēlaties. Mēs atbildam personīgi, palīdzam ar izmēriem, apstiprinām cenu eiro un parūpējamies par pārējo.",
    reassurance: "Nekādu maksājumu, kamēr neapstiprināt. Atbildam latviski, angliski, vāciski un turciski.",
  },
  bands: {
    hub: "Izejiet ārā. Palieciet mazliet ilgāk.",
    hubAfter: "Vieglāki soļi. Brīvāki pleci. Labākas naktis.",
    product: "Uzvelciet. Izejiet. Turpiniet.",
    technology: "Zinātne, par kuru jums nekad nav jādomā.",
    howToWear: "Valkājiet katru dienu. Padariet to par savu.",
    journal: "Lasiet lēnām. Tad dodieties ārā.",
    sizes: "Pareizais izmērs gandrīz nav jūtams.",
    faq: "Skaidras atbildes, lai varat turpināt savu dienu.",
    order: "Dažas ziņas, personīga atbilde, un varat doties.",
  },
};

const de: EnergStory = {
  hero: {
    titleLines: ["Wohlfühlen in der eigenen Haut,", "den ganzen Tag."],
    lead: "Wellness-Kleidung mit Graphen im Garn und eingearbeiteten Terahertz-Patches. Socken, Leggings und ein Shirt, die Sie warm, leicht und voller Energie halten, vom Morgenspaziergang bis zum guten Schlaf.",
    primaryCta: "Ihr Teil finden",
    fromLabel: "Preise ab",
    pieces: "Drei Teile",
    secondaryCta: "Die drei Teile ansehen",
    note: "Persönliche Antwort innerhalb eines Werktags · Keine Zahlung, bevor Sie bestätigen",
  },
  manifesto: {
    lines: ["Warm. Leicht.", "Voller Leben."],
    body: "Der erste warme Schritt am Morgen. Ein langer Tag, der sich am Abend noch leicht anfühlt. Eine ruhige Stunde auf dem Sofa, in der sich einfach alles gut anfühlt. enerG+ ist Kleidung, die Sie vergessen, bis Sie merken, wie gut Sie sich fühlen.",
  },
  fabric: {
    title: "Kleidung, die mehr kann als bedecken.",
    lead: "Bei enerG+ steckt Graphen im Garn, und dünne Terahertz-Patches sind in jedes Teil eingearbeitet. So spielt Ihre Kleidung mit, wie sich Ihr Tag anfühlt: energiegeladen, entspannt, leicht und frisch.",
  },
  day: {
    title: "Ein Tag, der sich leicht anfühlt.",
    lead: "Vom ersten Kaffee bis zur letzten Seite am Abend: energiegeladen, entspannt und frisch. Zum Tragen jeden Tag, nicht zum Aufheben.",
  },
  closing: {
    title: "Bereit, wenn Sie es sind.",
    body: "Sagen Sie uns, was Sie möchten. Wir antworten persönlich, helfen bei den Größen, bestätigen den Preis in Euro und kümmern uns um den Rest.",
    reassurance: "Keine Zahlung, bevor Sie bestätigen. Antworten auf Deutsch, Englisch, Lettisch und Türkisch.",
  },
  bands: {
    hub: "Raus an die Luft. Ein bisschen länger bleiben.",
    hubAfter: "Leichtere Schritte. Lockere Schultern. Bessere Nächte.",
    product: "Anziehen. Rausgehen. Weitermachen.",
    technology: "Wissenschaft, über die Sie nie nachdenken müssen.",
    howToWear: "Jeden Tag tragen. Zu Ihrem machen.",
    journal: "In Ruhe lesen. Dann raus ins Freie.",
    sizes: "Die richtige Passform spürt man kaum.",
    faq: "Klare Antworten, damit Ihr Tag weitergehen kann.",
    order: "Ein paar Angaben, eine persönliche Antwort, und los geht's.",
  },
};

const tr: EnergStory = {
  hero: {
    titleLines: ["Gün boyu kendinizi", "iyi hissedin."],
    lead: "İpliğinde grafen ve içine yerleştirilmiş terahertz yamaları olan wellness giyim. Sabah yürüyüşünüzden güzel bir uykuya kadar sizi sıcak, hafif ve enerji dolu tutan çorap, tayt ve tişört.",
    primaryCta: "Size uygun parçayı bulun",
    fromLabel: "Başlangıç fiyatı",
    pieces: "Üç parça",
    secondaryCta: "Üç parçayı görün",
    note: "Bir iş günü içinde kişisel yanıt · Onaylayana kadar ödeme yok",
  },
  manifesto: {
    lines: ["Sıcacık. Hafif.", "Hayat dolu."],
    body: "Sabahın ilk sıcak adımı. Akşam olduğunda hâlâ hafif hissettiren uzun bir gün. Her şeyin sadece iyi hissettirdiği, kanepede sakin bir saat. enerG+, ne kadar iyi hissettiğinizi fark edene kadar giydiğinizi unuttuğunuz bir giysidir.",
  },
  fabric: {
    title: "Sizi örtmekten fazlasını yapan giysiler.",
    lead: "enerG+'da grafen ipliğin içine işlenmiştir ve her giysiye ince terahertz yamaları yerleştirilmiştir; böylece giysileriniz gününüzün nasıl hissettirdiğine katılır: enerjik, rahat, hafif ve ferah.",
  },
  day: {
    title: "Hafif hissettiren bir gün.",
    lead: "İlk kahveden gecenin son sayfasına kadar: enerjik, rahat ve ferah. Saklamak için değil, her gün giymek için.",
  },
  closing: {
    title: "Hazır olduğunuzda buradayız.",
    body: "Ne istediğinizi bize anlatın. Size kişisel olarak yanıt verir, beden seçiminde yardımcı olur, fiyatı euro olarak onaylar ve gerisini biz hallederiz.",
    reassurance: "Siz onaylamadan hiçbir ödeme alınmaz. Türkçe, İngilizce, Almanca ve Letonca yanıt veriyoruz.",
  },
  bands: {
    hub: "Dışarı çıkın. Biraz daha kalın.",
    hubAfter: "Daha hafif adımlar. Gevşek omuzlar. Daha güzel geceler.",
    product: "Giyin. Çıkın. Devam edin.",
    technology: "Hiç düşünmeniz gerekmeyen bir bilim.",
    howToWear: "Her gün giyin. Sizin olsun.",
    journal: "Yavaşça okuyun. Sonra dışarı çıkın.",
    sizes: "Doğru beden neredeyse hissedilmez.",
    faq: "Gününüze dönebilmeniz için net yanıtlar.",
    order: "Birkaç bilgi, kişisel bir yanıt ve yola çıkıyorsunuz.",
  },
};

const STORY: Record<string, EnergStory> = { en, lv, de, tr };

export function getEnergStory(locale: string): EnergStory {
  return STORY[locale] ?? en;
}
