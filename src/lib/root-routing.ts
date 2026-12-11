/**
 * Copy for the umbrella homepage's routing hero: two doors, enerG+ and sanza.
 * Kept separate from `root-site-content.ts` so the homepage can route without product detail.
 */

export type RootRoutingCopy = {
  titleLines: string[];
  lead: string;
  energ: { tagline: string; cta: string; fromLabel: string };
  sanza: { tagline: string; pro: string; proNote: string; home: string; homeNote: string };
  promises: { title: string; body: string }[];
};

const en: RootRoutingCopy = {
  titleLines: ["Feel good in the life", "you already live."],
  lead: "Nordora Vital brings two things to Latvia and Europe: wellness wear for every day, and sanza technology for practices and homes. Choose where you'd like to begin.",
  energ: {
    tagline: "Wellness wear with graphene. Feel light, warm and full of energy, all day.",
    cta: "Discover enerG+",
    fromLabel: "from",
  },
  sanza: {
    tagline: "Calm and comfort, for the rooms where people take care of themselves.",
    pro: "For practices",
    proNote: "Clinics, therapists, spas",
    home: "For your home",
    homeNote: "Programs and equipment",
  },
  promises: [
    { title: "A real person replies", body: "Every enquiry is answered personally, usually within one working day." },
    { title: "Four languages", body: "English, Latvian, German and Russian." },
    { title: "Honest by design", body: "We say what our products do, and what we can't promise." },
  ],
};

const lv: RootRoutingCopy = {
  titleLines: ["Labi justies dzīvē,", "ko jau dzīvojat."],
  lead: "Nordora Vital piedāvā Latvijā un Eiropā divas lietas: labsajūtas apģērbu ikdienai un sanza tehnoloģiju praksēm un mājām. Izvēlieties, ar ko sākt.",
  energ: {
    tagline: "Labsajūtas apģērbs ar grafēnu. Vieglums, siltums un enerģija visu dienu.",
    cta: "Iepazīt enerG+",
    fromLabel: "no",
  },
  sanza: {
    tagline: "Miers un komforts telpās, kur cilvēki rūpējas par sevi.",
    pro: "Praksēm",
    proNote: "Klīnikas, terapeiti, spa",
    home: "Mājām",
    homeNote: "Programmas un aprīkojums",
  },
  promises: [
    { title: "Atbild īsts cilvēks", body: "Uz katru jautājumu atbildam personīgi, parasti vienas darba dienas laikā." },
    { title: "Četras valodas", body: "Latviešu, angļu, vācu un krievu." },
    { title: "Godīgi", body: "Sakām, ko mūsu produkti dara un ko nevaram solīt." },
  ],
};

const de: RootRoutingCopy = {
  titleLines: ["Sich wohlfühlen im Leben,", "das Sie schon führen."],
  lead: "Nordora Vital bringt zwei Dinge nach Lettland und Europa: Wellness-Kleidung für jeden Tag und sanza-Technologie für Praxen und Zuhause. Wählen Sie, wo Sie beginnen möchten.",
  energ: {
    tagline: "Wellness-Kleidung mit Graphen. Leicht, warm und voller Energie, den ganzen Tag.",
    cta: "enerG+ entdecken",
    fromLabel: "ab",
  },
  sanza: {
    tagline: "Ruhe und Komfort für die Räume, in denen Menschen auf sich achten.",
    pro: "Für Praxen",
    proNote: "Kliniken, Therapeuten, Spas",
    home: "Für Zuhause",
    homeNote: "Programme und Geräte",
  },
  promises: [
    { title: "Ein Mensch antwortet", body: "Jede Anfrage beantworten wir persönlich, meist innerhalb eines Werktags." },
    { title: "Vier Sprachen", body: "Deutsch, Englisch, Lettisch und Russisch." },
    { title: "Ehrlich", body: "Wir sagen, was unsere Produkte tun und was wir nicht versprechen können." },
  ],
};

const ru: RootRoutingCopy = {
  titleLines: ["Хорошо в той жизни,", "которой вы уже живёте."],
  lead: "Nordora Vital предлагает в Латвии и Европе две вещи: одежду для хорошего самочувствия на каждый день и технологию sanza для практик и дома. Выберите, с чего начать.",
  energ: {
    tagline: "Одежда с графеном. Лёгкость, тепло и энергия весь день.",
    cta: "Открыть enerG+",
    fromLabel: "от",
  },
  sanza: {
    tagline: "Спокойствие и комфорт там, где люди заботятся о себе.",
    pro: "Для практик",
    proNote: "Клиники, терапевты, спа",
    home: "Для дома",
    homeNote: "Программы и оборудование",
  },
  promises: [
    { title: "Отвечает человек", body: "На каждый запрос мы отвечаем лично, обычно в течение рабочего дня." },
    { title: "Четыре языка", body: "Русский, латышский, английский и немецкий." },
    { title: "Честно", body: "Говорим, что делают наши продукты и чего мы обещать не можем." },
  ],
};

const COPY: Record<string, RootRoutingCopy> = { en, lv, de, ru };

export function getRootRoutingCopy(locale: string): RootRoutingCopy {
  return COPY[locale] ?? en;
}
