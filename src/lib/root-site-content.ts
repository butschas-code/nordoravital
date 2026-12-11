import { homeLocale } from "@/lib/home-copy";
import { mergeRussianContent } from "@/lib/russian-content";

/**
 * Copy for the Nordora Vital umbrella homepage (nordoravital.com).
 *
 * enerG+ product facts (composition, colours, sizes) are taken from the product pages that
 * ECentra publishes for its members (ecentra.com.my, checked December 2026). ECentra lists
 * Malaysian member prices only, so no European price is shown: every product says
 * "Check availability" until Nordora Vital has a verified price.
 *
 * Russian follows the project's existing strategy: English base + `RUSSIAN_PAGE_CONTENT["root/home"]`.
 */

export type RootProductId = "power-pants" | "power-shirt" | "power-socks-plus";

export type RootProduct = {
  id: RootProductId;
  name: string;
  description: string;
  composition: string;
  colours: string | null;
  sizes: string;
  imageAlt: string;
};

export type RootHomeCopy = {
  metaTitle: string;
  metaDescription: string;
  orgDescription: string;
  nav: {
    homeLabel: string;
    mainLabel: string;
    solutions: string;
    sanzaPro: string;
    sanzaProNote: string;
    sanzaHome: string;
    sanzaHomeNote: string;
    energPlus: string;
    energPlusNote: string;
    guides: string;
    about: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    menuTitle: string;
  };
  hero: {
    title: string;
    body: string;
    ctaEnerg: string;
    ctaSanza: string;
    energCaption: string;
    sanzaCaption: string;
    sanzaImageAlt: string;
  };
  pathways: {
    title: string;
    intro: string;
    energ: { label: string; title: string; body: string; detail: string; cta: string };
    pro: { label: string; title: string; body: string; cta: string; imageAlt: string };
    home: { label: string; title: string; body: string; cta: string; imageAlt: string };
  };
  range: {
    title: string;
    intro: string;
    compositionLabel: string;
    coloursLabel: string;
    sizesLabel: string;
    priceLabel: string;
    priceValue: string;
    cta: string;
    sizeGuideSummary: string;
    sizeGuideSizeHeader: string;
    sizeGuideHipHeader: string;
    sourceNote: string;
    products: RootProduct[];
  };
  about: {
    title: string;
    body: string;
    points: { title: string; body: string }[];
    disclosureTitle: string;
    disclosure: string;
  };
  guides: {
    title: string;
    intro: string;
    status: string;
    cta: string;
    items: { title: string; body: string }[];
  };
  contact: {
    title: string;
    body: string;
    directTitle: string;
    emailLabel: string;
    phoneLabel: string;
    addressLabel: string;
    address: string;
    form: {
      title: string;
      topicLabel: string;
      topics: { energ: string; pro: string; home: string; other: string };
      name: string;
      email: string;
      message: string;
      messagePlaceholder: string;
      consent: string;
      privacyLink: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
      errors: { name: string; email: string; message: string; consent: string };
      productPrefill: string;
    };
  };
  footer: {
    tagline: string;
    sanzaPro: string;
    sanzaProLinks: { site: string; howItWorks: string; offers: string; contact: string };
    sanzaHome: string;
    sanzaHomeLinks: { site: string; programs: string; faq: string };
    energ: string;
    energLinks: { range: string; guides: string; availability: string };
    company: string;
    companyLinks: { about: string; contact: string };
    legal: string;
    legalLinks: { imprint: string; privacy: string; terms: string; cookies: string; cookieSettings: string };
    language: string;
    rights: string;
  };
};

const en: RootHomeCopy = {
  metaTitle: "Nordora Vital | Sanza and enerG+ in Latvia and Europe",
  metaDescription:
    "Sanza wellness systems for professional spaces and homes, and enerG+ wearables for everyday movement and comfort. Information and enquiries in Latvia and Europe.",
  orgDescription:
    "Nordora Vital SIA introduces wellness technologies for professional and private use: sanza systems for practices and homes, and enerG+ product information as an independent ECentra member.",
  nav: {
    homeLabel: "Nordora Vital, home",
    mainLabel: "Main",
    solutions: "Solutions",
    sanzaPro: "sanza for professionals",
    sanzaProNote: "Clinics, practices, spas and recovery spaces",
    sanzaHome: "sanza for home",
    sanzaHomeNote: "Programs and equipment for personal use",
    energPlus: "enerG+ products",
    energPlusNote: "Wearables and personal care for everyday use",
    guides: "Guides",
    about: "About",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menuTitle: "Menu",
  },
  hero: {
    title: "Wellness technology for professional spaces and everyday life.",
    body: "Nordora Vital brings selected wellness systems and products to Latvia and Europe—from sanza technology for professional and home environments to enerG+ wearable products for everyday movement and comfort.",
    ctaEnerg: "Explore enerG+",
    ctaSanza: "Explore sanza",
    energCaption: "enerG+ Power Socks Plus",
    sanzaCaption: "sanza at home",
    sanzaImageAlt: "A calm living room with a sanza mat and generator prepared on a daybed",
  },
  pathways: {
    title: "Three paths, each with its own focus.",
    intro:
      "sanza and enerG+ are separate product families for different needs. Start with the one that fits you.",
    energ: {
      label: "Everyday products",
      title: "enerG+",
      body: "Wearable products and personal-care products for everyday use.",
      detail: "Power Pants, Power Shirt and Power Socks Plus.",
      cta: "Explore enerG+",
    },
    pro: {
      label: "For professionals",
      title: "sanza Professional",
      body: "Technology and implementation for clinics, practices, spas and recovery spaces.",
      cta: "Visit professional site",
      imageAlt: "A therapist prepares a sanza session for a client in a bright treatment room",
    },
    home: {
      label: "For personal use",
      title: "sanza Home",
      body: "sanza programs and equipment for private use.",
      cta: "Explore home use",
      imageAlt: "A woman rests on a sofa at home, with a sanza mat and generator beside her",
    },
  },
  range: {
    title: "The enerG+ range",
    intro:
      "Wearable products from the enerG+ range, with the product details that ECentra publishes. Ask us about sizes and availability in Latvia and Europe.",
    compositionLabel: "Fabric",
    coloursLabel: "Colours",
    sizesLabel: "Sizes",
    priceLabel: "Price",
    priceValue: "Check availability",
    cta: "Ask about availability",
    sizeGuideSummary: "Size guide",
    sizeGuideSizeHeader: "Size",
    sizeGuideHipHeader: "Hip (cm)",
    sourceNote:
      "Product details as published by ECentra, the owner of the enerG+ brand. We confirm current composition, sizing and availability before any order.",
    products: [
      {
        id: "power-pants",
        name: "Power Pants",
        description:
          "Stretch pants in a nylon and elastane fabric infused with graphene. Sizes follow your hip measurement.",
        composition: "75% nylon, 25% elastane, infused with graphene",
        colours: null,
        sizes: "M to 5XL",
        imageAlt: "enerG+ Power Pants in their black retail box",
      },
      {
        id: "power-shirt",
        name: "Power Shirt",
        description:
          "A short-sleeved shirt in a nylon and elastane fabric infused with graphene, made for everyday wear.",
        composition: "87% nylon, 13% elastane, infused with graphene",
        colours: "Graphite Black, Celadon Green",
        sizes: "S to 3XL",
        imageAlt: "enerG+ Power Shirt in Graphite Black, with the Celadon Green version behind it",
      },
      {
        id: "power-socks-plus",
        name: "Power Socks Plus",
        description: "Socks knitted from a nylon and LYCRA® fibre blend infused with graphene.",
        composition: "80% nylon, 20% LYCRA® fibre, infused with graphene",
        colours: "Black, Grey",
        sizes: "M, L, XL",
        imageAlt: "enerG+ Power Socks Plus in their black resealable pack",
      },
    ],
  },
  about: {
    title: "Why Nordora Vital",
    body: "Nordora Vital SIA selects and introduces wellness technologies for professional and private use. We are a sanza partner for the Baltics and an independent ECentra member providing enerG+ product information and availability.",
    points: [
      {
        title: "sanza partner for the Baltics",
        body: "We introduce sanza to practices and private users, with demonstrations and guidance in Latvian, English and German.",
      },
      {
        title: "Independent ECentra member",
        body: "We share enerG+ product information and help you check sizes and availability before you decide.",
      },
      {
        title: "Based in Latvia",
        body: "Nordora Vital SIA is registered in Ādaži. You speak with the people who answer your enquiry.",
      },
    ],
    disclosureTitle: "About enerG+ on this site",
    disclosure:
      "Nordora Vital SIA is an independent ECentra member. ECentra owns the enerG+ brand. This is not an official ECentra corporate or regional website.",
  },
  guides: {
    title: "Guides in preparation",
    intro:
      "We are writing practical guides for choosing and using enerG+ products. Until they are published, send us your question and we will answer it personally.",
    status: "In preparation",
    cta: "Ask your question",
    items: [
      {
        title: "enerG+ for everyday comfort",
        body: "How the range fits into ordinary days: work, errands and long hours on your feet.",
      },
      {
        title: "enerG+ for travel",
        body: "What to pack and wear for flights, long drives and days away from home.",
      },
      {
        title: "How to choose your enerG+ size",
        body: "Using your hip measurement and shoe size to choose Power Pants and Power Socks Plus.",
      },
    ],
  },
  contact: {
    title: "Tell us what you are looking for.",
    body: "Ask about enerG+ sizes and availability, a sanza demonstration for your practice, or sanza for your home. We reply personally by email.",
    directTitle: "Or contact us directly",
    emailLabel: "Email",
    phoneLabel: "Phone",
    addressLabel: "Address",
    address: "Vēja iela 4-2, Ādaži, LV-2164, Latvia",
    form: {
      title: "Send an enquiry",
      topicLabel: "Your enquiry is about",
      topics: {
        energ: "enerG+ products",
        pro: "sanza for my practice",
        home: "sanza for my home",
        other: "Something else",
      },
      name: "Name",
      email: "Email",
      message: "Message",
      messagePlaceholder:
        "For example: which size of Power Pants would fit me, and can I get them in Latvia?",
      consent: "I agree that Nordora Vital may contact me about this enquiry.",
      privacyLink: "Privacy policy",
      submit: "Send enquiry",
      sending: "Sending…",
      success: "Thank you. We have received your enquiry and will reply by email.",
      error: "Your enquiry could not be sent. Please try again, or email us at info@nordoravital.com.",
      errors: {
        name: "Please enter your name.",
        email: "Please enter a valid email address.",
        message: "Please write a short message (at least 10 characters).",
        consent: "Please confirm that we may contact you about this enquiry.",
      },
      productPrefill: "I would like to check sizes and availability for enerG+ {product}.",
    },
  },
  footer: {
    tagline: "Wellness technology for professional spaces and everyday life.",
    sanzaPro: "sanza Professional",
    sanzaProLinks: {
      site: "Professional site",
      howItWorks: "How sanza works",
      offers: "Offers for practices",
      contact: "Book a demonstration",
    },
    sanzaHome: "sanza Home",
    sanzaHomeLinks: { site: "Home-use site", programs: "Programs", faq: "FAQ" },
    energ: "enerG+",
    energLinks: { range: "The enerG+ range", guides: "Guides", availability: "Ask about availability" },
    company: "Nordora Vital",
    companyLinks: { about: "About us", contact: "Contact" },
    legal: "Legal",
    legalLinks: {
      imprint: "Imprint",
      privacy: "Privacy policy",
      terms: "Terms",
      cookies: "Cookie policy",
      cookieSettings: "Cookie settings",
    },
    language: "Language",
    rights: "© {year} Nordora Vital SIA. All rights reserved.",
  },
};

const lv: RootHomeCopy = {
  metaTitle: "Nordora Vital | Sanza un enerG+ Latvijā un Eiropā",
  metaDescription:
    "Sanza labsajūtas sistēmas profesionālām telpām un mājām un enerG+ grafēna apģērbs ikdienas labsajūtai. Informācija un pieprasījumi Latvijā un Eiropā.",
  orgDescription:
    "Nordora Vital SIA atlasa un piedāvā labsajūtas tehnoloģijas profesionālai un privātai lietošanai: sanza sistēmas praksēm un mājām, kā arī enerG+ produktu informāciju kā neatkarīgs ECentra biedrs.",
  nav: {
    homeLabel: "Nordora Vital, sākums",
    mainLabel: "Galvenā navigācija",
    solutions: "Risinājumi",
    sanzaPro: "sanza profesionāļiem",
    sanzaProNote: "Klīnikām, praksēm, spa un atjaunošanās telpām",
    sanzaHome: "sanza mājām",
    sanzaHomeNote: "Programmas un aprīkojums personīgai lietošanai",
    energPlus: "enerG+ produkti",
    energPlusNote: "Valkājami un personīgās kopšanas produkti ikdienai",
    guides: "Ceļveži",
    about: "Par mums",
    contact: "Kontakti",
    openMenu: "Atvērt izvēlni",
    closeMenu: "Aizvērt izvēlni",
    menuTitle: "Izvēlne",
  },
  hero: {
    title: "Labsajūtas tehnoloģijas profesionālām telpām un ikdienai.",
    body: "Nordora Vital piedāvā atlasītas labsajūtas sistēmas un produktus Latvijā un Eiropā – no sanza tehnoloģijām profesionālām un mājas vidēm līdz enerG+ valkājamiem produktiem ikdienas kustībai un komfortam.",
    ctaEnerg: "Iepazīt enerG+",
    ctaSanza: "Iepazīt sanza",
    energCaption: "enerG+ Power Socks Plus",
    sanzaCaption: "sanza mājās",
    sanzaImageAlt: "Mierīga dzīvojamā istaba ar sanza paklāju un ģeneratoru, kas sagatavoti uz dīvāna",
  },
  pathways: {
    title: "Trīs ceļi, katram savs mērķis.",
    intro:
      "sanza un enerG+ ir atsevišķas produktu saimes dažādām vajadzībām. Sāciet ar to, kas atbilst jums.",
    energ: {
      label: "Ikdienas produkti",
      title: "enerG+",
      body: "Valkājami produkti un personīgās kopšanas produkti ikdienas lietošanai.",
      detail: "Power Pants, Power Shirt un Power Socks Plus.",
      cta: "Iepazīt enerG+",
    },
    pro: {
      label: "Profesionāļiem",
      title: "sanza Professional",
      body: "Tehnoloģijas un ieviešana klīnikām, praksēm, spa un atjaunošanās telpām.",
      cta: "Atvērt profesionāļu vietni",
      imageAlt: "Terapeite gaišā procedūru telpā sagatavo sanza sesiju klientei",
    },
    home: {
      label: "Personīgai lietošanai",
      title: "sanza Home",
      body: "sanza programmas un aprīkojums privātai lietošanai.",
      cta: "Iepazīt lietošanu mājās",
      imageAlt: "Sieviete atpūšas uz dīvāna mājās, blakus sanza paklājs un ģenerators",
    },
  },
  range: {
    title: "enerG+ produkti",
    intro:
      "Valkājami enerG+ produkti ar informāciju, ko publicē ECentra. Jautājiet mums par izmēriem un pieejamību Latvijā un Eiropā.",
    compositionLabel: "Materiāls",
    coloursLabel: "Krāsas",
    sizesLabel: "Izmēri",
    priceLabel: "Cena",
    priceValue: "Pārbaudiet pieejamību",
    cta: "Jautāt par pieejamību",
    sizeGuideSummary: "Izmēru tabula",
    sizeGuideSizeHeader: "Izmērs",
    sizeGuideHipHeader: "Gurni (cm)",
    sourceNote:
      "Produktu informācija, kā to publicē ECentra – enerG+ zīmola īpašnieks. Pirms jebkura pasūtījuma mēs apstiprinām aktuālo sastāvu, izmērus un pieejamību.",
    products: [
      {
        id: "power-pants",
        name: "Power Pants",
        description:
          "Elastīgas bikses no neilona un elastāna auduma ar grafēna piedevu. Izmēru izvēlas pēc gurnu apkārtmēra.",
        composition: "75% neilons, 25% elastāns, ar grafēna piedevu",
        colours: null,
        sizes: "No M līdz 5XL",
        imageAlt: "enerG+ Power Pants melnā iepakojuma kastē",
      },
      {
        id: "power-shirt",
        name: "Power Shirt",
        description:
          "Krekls ar īsām piedurknēm no neilona un elastāna auduma ar grafēna piedevu, paredzēts ikdienas valkāšanai.",
        composition: "87% neilons, 13% elastāns, ar grafēna piedevu",
        colours: "Graphite Black, Celadon Green",
        sizes: "No S līdz 3XL",
        imageAlt: "enerG+ Power Shirt krāsā Graphite Black, aiz tā Celadon Green variants",
      },
      {
        id: "power-socks-plus",
        name: "Power Socks Plus",
        description: "Zeķes, adītas no neilona un LYCRA® šķiedras maisījuma ar grafēna piedevu.",
        composition: "80% neilons, 20% LYCRA® šķiedra, ar grafēna piedevu",
        colours: "Melna, pelēka",
        sizes: "M, L, XL",
        imageAlt: "enerG+ Power Socks Plus melnā, atkārtoti aizveramā iepakojumā",
      },
    ],
  },
  about: {
    title: "Kāpēc Nordora Vital",
    body: "Nordora Vital SIA atlasa un piedāvā labsajūtas tehnoloģijas profesionālai un privātai lietošanai. Mēs esam sanza partneris Baltijā un neatkarīgs ECentra biedrs, kas sniedz informāciju par enerG+ produktiem un to pieejamību.",
    points: [
      {
        title: "sanza partneris Baltijā",
        body: "Mēs iepazīstinām ar sanza praksēm un privātiem lietotājiem, piedāvājot demonstrācijas un konsultācijas latviešu, angļu un vācu valodā.",
      },
      {
        title: "Neatkarīgs ECentra biedrs",
        body: "Mēs sniedzam informāciju par enerG+ produktiem un palīdzam pārbaudīt izmērus un pieejamību, pirms jūs pieņemat lēmumu.",
      },
      {
        title: "Uzņēmums Latvijā",
        body: "Nordora Vital SIA ir reģistrēts Ādažos. Uz jūsu jautājumu atbild cilvēki, ar kuriem runājat.",
      },
    ],
    disclosureTitle: "Par enerG+ šajā vietnē",
    disclosure:
      "Nordora Vital SIA ir neatkarīgs ECentra biedrs. enerG+ zīmols pieder ECentra. Šī nav oficiāla ECentra korporatīvā vai reģionālā vietne.",
  },
  guides: {
    title: "Ceļveži top",
    intro:
      "Mēs gatavojam praktiskus ceļvežus enerG+ produktu izvēlei un lietošanai. Kamēr tie nav publicēti, uzdodiet savu jautājumu – mēs atbildēsim personīgi.",
    status: "Top",
    cta: "Uzdot jautājumu",
    items: [
      {
        title: "enerG+ ikdienas komfortam",
        body: "Kā produkti iederas parastā dienā: darbā, ikdienas gaitās un garās stundās kājās.",
      },
      {
        title: "enerG+ ceļojumos",
        body: "Ko ņemt līdzi un vilkt lidojumos, garos braucienos un dienās prom no mājām.",
      },
      {
        title: "Kā izvēlēties savu enerG+ izmēru",
        body: "Kā pēc gurnu apkārtmēra un apavu izmēra izvēlēties Power Pants un Power Socks Plus.",
      },
    ],
  },
  contact: {
    title: "Pastāstiet, ko meklējat.",
    body: "Jautājiet par enerG+ izmēriem un pieejamību, sanza demonstrāciju jūsu praksē vai sanza lietošanu mājās. Mēs atbildam personīgi pa e-pastu.",
    directTitle: "Vai sazinieties ar mums tieši",
    emailLabel: "E-pasts",
    phoneLabel: "Tālrunis",
    addressLabel: "Adrese",
    address: "Vēja iela 4-2, Ādaži, LV-2164, Latvija",
    form: {
      title: "Nosūtīt pieprasījumu",
      topicLabel: "Jūsu jautājums ir par",
      topics: {
        energ: "enerG+ produktiem",
        pro: "sanza manai praksei",
        home: "sanza manām mājām",
        other: "Ko citu",
      },
      name: "Vārds",
      email: "E-pasts",
      message: "Ziņa",
      messagePlaceholder:
        "Piemēram: kurš Power Pants izmērs man būtu piemērots un vai tās var iegādāties Latvijā?",
      consent: "Piekrītu, ka Nordora Vital var sazināties ar mani par šo pieprasījumu.",
      privacyLink: "Privātuma politika",
      submit: "Nosūtīt pieprasījumu",
      sending: "Sūta…",
      success: "Paldies! Esam saņēmuši jūsu pieprasījumu un atbildēsim pa e-pastu.",
      error: "Pieprasījumu neizdevās nosūtīt. Lūdzu, mēģiniet vēlreiz vai rakstiet uz info@nordoravital.com.",
      errors: {
        name: "Lūdzu, ievadiet savu vārdu.",
        email: "Lūdzu, ievadiet derīgu e-pasta adresi.",
        message: "Lūdzu, uzrakstiet īsu ziņu (vismaz 10 rakstzīmes).",
        consent: "Lūdzu, apstipriniet, ka varam ar jums sazināties par šo pieprasījumu.",
      },
      productPrefill: "Vēlos uzzināt par enerG+ {product} izmēriem un pieejamību.",
    },
  },
  footer: {
    tagline: "Labsajūtas tehnoloģijas profesionālām telpām un ikdienai.",
    sanzaPro: "sanza Professional",
    sanzaProLinks: {
      site: "Profesionāļu vietne",
      howItWorks: "Kā darbojas sanza",
      offers: "Piedāvājumi praksēm",
      contact: "Pieteikt demonstrāciju",
    },
    sanzaHome: "sanza Home",
    sanzaHomeLinks: { site: "Vietne lietošanai mājās", programs: "Programmas", faq: "Biežākie jautājumi" },
    energ: "enerG+",
    energLinks: { range: "enerG+ produkti", guides: "Ceļveži", availability: "Jautāt par pieejamību" },
    company: "Nordora Vital",
    companyLinks: { about: "Par mums", contact: "Kontakti" },
    legal: "Juridiskā informācija",
    legalLinks: {
      imprint: "Rekvizīti",
      privacy: "Privātuma politika",
      terms: "Noteikumi",
      cookies: "Sīkdatņu politika",
      cookieSettings: "Sīkdatņu iestatījumi",
    },
    language: "Valoda",
    rights: "© {year} Nordora Vital SIA. Visas tiesības aizsargātas.",
  },
};

const de: RootHomeCopy = {
  metaTitle: "Nordora Vital | Sanza und enerG+ in Lettland und Europa",
  metaDescription:
    "Sanza Wellness-Systeme für Praxis und Zuhause und enerG+ Graphen-Kleidung für mehr Wohlgefühl im Alltag. Information und Anfragen für Lettland und Europa.",
  orgDescription:
    "Nordora Vital SIA wählt Wellness-Technologien für die professionelle und private Nutzung aus: sanza Systeme für Praxen und das Zuhause sowie enerG+ Produktinformationen als unabhängiges ECentra-Mitglied.",
  nav: {
    homeLabel: "Nordora Vital, Startseite",
    mainLabel: "Hauptnavigation",
    solutions: "Lösungen",
    sanzaPro: "sanza für Professionals",
    sanzaProNote: "Kliniken, Praxen, Spas und Recovery-Räume",
    sanzaHome: "sanza für zu Hause",
    sanzaHomeNote: "Programme und Ausstattung für die private Nutzung",
    energPlus: "enerG+ Produkte",
    energPlusNote: "Tragbare Produkte und Körperpflege für den Alltag",
    guides: "Ratgeber",
    about: "Über uns",
    contact: "Kontakt",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    menuTitle: "Menü",
  },
  hero: {
    title: "Wellness-Technologie für professionelle Räume und den Alltag.",
    body: "Nordora Vital bringt ausgewählte Wellness-Systeme und Produkte nach Lettland und Europa – von sanza Technologie für professionelle Umgebungen und das Zuhause bis zu tragbaren enerG+ Produkten für Bewegung und Komfort im Alltag.",
    ctaEnerg: "enerG+ entdecken",
    ctaSanza: "sanza entdecken",
    energCaption: "enerG+ Power Socks Plus",
    sanzaCaption: "sanza zu Hause",
    sanzaImageAlt: "Ein ruhiges Wohnzimmer mit sanza Matte und Generator, vorbereitet auf einer Liege",
  },
  pathways: {
    title: "Drei Wege, jeder mit eigenem Schwerpunkt.",
    intro:
      "sanza und enerG+ sind getrennte Produktfamilien für unterschiedliche Bedürfnisse. Beginnen Sie mit der, die zu Ihnen passt.",
    energ: {
      label: "Produkte für den Alltag",
      title: "enerG+",
      body: "Tragbare Produkte und Körperpflegeprodukte für den täglichen Gebrauch.",
      detail: "Power Pants, Power Shirt und Power Socks Plus.",
      cta: "enerG+ entdecken",
    },
    pro: {
      label: "Für Professionals",
      title: "sanza Professional",
      body: "Technologie und Umsetzung für Kliniken, Praxen, Spas und Recovery-Räume.",
      cta: "Zur Website für Professionals",
      imageAlt: "Eine Therapeutin bereitet in einem hellen Behandlungsraum eine sanza Sitzung für eine Klientin vor",
    },
    home: {
      label: "Für die private Nutzung",
      title: "sanza Home",
      body: "sanza Programme und Ausstattung für die private Nutzung.",
      cta: "sanza für zu Hause entdecken",
      imageAlt: "Eine Frau ruht zu Hause auf dem Sofa, neben ihr sanza Matte und Generator",
    },
  },
  range: {
    title: "Das enerG+ Sortiment",
    intro:
      "Tragbare Produkte aus dem enerG+ Sortiment mit den Produktangaben, die ECentra veröffentlicht. Fragen Sie uns nach Größen und Verfügbarkeit in Lettland und Europa.",
    compositionLabel: "Material",
    coloursLabel: "Farben",
    sizesLabel: "Größen",
    priceLabel: "Preis",
    priceValue: "Verfügbarkeit anfragen",
    cta: "Verfügbarkeit anfragen",
    sizeGuideSummary: "Größentabelle",
    sizeGuideSizeHeader: "Größe",
    sizeGuideHipHeader: "Hüfte (cm)",
    sourceNote:
      "Produktangaben wie von ECentra veröffentlicht, der Inhaberin der Marke enerG+. Vor jeder Bestellung bestätigen wir aktuelle Zusammensetzung, Größen und Verfügbarkeit.",
    products: [
      {
        id: "power-pants",
        name: "Power Pants",
        description:
          "Stretchhose aus einem Nylon-Elasthan-Gewebe mit Graphen. Die Größe richtet sich nach dem Hüftumfang.",
        composition: "75 % Nylon, 25 % Elasthan, mit Graphen",
        colours: null,
        sizes: "M bis 5XL",
        imageAlt: "enerG+ Power Pants in der schwarzen Verkaufsverpackung",
      },
      {
        id: "power-shirt",
        name: "Power Shirt",
        description:
          "Kurzarmshirt aus einem Nylon-Elasthan-Gewebe mit Graphen, gemacht für den Alltag.",
        composition: "87 % Nylon, 13 % Elasthan, mit Graphen",
        colours: "Graphite Black, Celadon Green",
        sizes: "S bis 3XL",
        imageAlt: "enerG+ Power Shirt in Graphite Black, dahinter die Variante in Celadon Green",
      },
      {
        id: "power-socks-plus",
        name: "Power Socks Plus",
        description: "Socken aus einer Mischung von Nylon und LYCRA®-Faser mit Graphen.",
        composition: "80 % Nylon, 20 % LYCRA®-Faser, mit Graphen",
        colours: "Schwarz, Grau",
        sizes: "M, L, XL",
        imageAlt: "enerG+ Power Socks Plus in der schwarzen, wiederverschließbaren Verpackung",
      },
    ],
  },
  about: {
    title: "Warum Nordora Vital",
    body: "Nordora Vital SIA wählt Wellness-Technologien für die professionelle und private Nutzung aus und stellt sie vor. Wir sind sanza Partner für das Baltikum und unabhängiges ECentra-Mitglied, das Informationen zu enerG+ Produkten und deren Verfügbarkeit bereitstellt.",
    points: [
      {
        title: "sanza Partner für das Baltikum",
        body: "Wir stellen sanza Praxen und Privatpersonen vor, mit Vorführungen und Beratung auf Lettisch, Englisch und Deutsch.",
      },
      {
        title: "Unabhängiges ECentra-Mitglied",
        body: "Wir informieren über enerG+ Produkte und helfen Ihnen, Größen und Verfügbarkeit zu klären, bevor Sie sich entscheiden.",
      },
      {
        title: "Mit Sitz in Lettland",
        body: "Nordora Vital SIA ist in Ādaži eingetragen. Ihre Anfrage beantworten die Menschen, mit denen Sie sprechen.",
      },
    ],
    disclosureTitle: "Zu enerG+ auf dieser Website",
    disclosure:
      "Nordora Vital SIA ist ein unabhängiges ECentra-Mitglied. Die Marke enerG+ gehört ECentra. Dies ist keine offizielle Unternehmens- oder Regionalwebsite von ECentra.",
  },
  guides: {
    title: "Ratgeber in Vorbereitung",
    intro:
      "Wir schreiben praktische Ratgeber zur Auswahl und Nutzung von enerG+ Produkten. Bis sie erscheinen, senden Sie uns Ihre Frage – wir beantworten sie persönlich.",
    status: "In Vorbereitung",
    cta: "Frage stellen",
    items: [
      {
        title: "enerG+ für mehr Komfort im Alltag",
        body: "Wie das Sortiment in gewöhnliche Tage passt: Arbeit, Besorgungen und lange Stunden auf den Beinen.",
      },
      {
        title: "enerG+ auf Reisen",
        body: "Was Sie für Flüge, lange Autofahrten und Tage unterwegs einpacken und tragen können.",
      },
      {
        title: "So wählen Sie Ihre enerG+ Größe",
        body: "Mit Hüftumfang und Schuhgröße die passenden Power Pants und Power Socks Plus finden.",
      },
    ],
  },
  contact: {
    title: "Sagen Sie uns, wonach Sie suchen.",
    body: "Fragen Sie nach Größen und Verfügbarkeit von enerG+, nach einer sanza Vorführung für Ihre Praxis oder nach sanza für Ihr Zuhause. Wir antworten persönlich per E-Mail.",
    directTitle: "Oder direkt Kontakt aufnehmen",
    emailLabel: "E-Mail",
    phoneLabel: "Telefon",
    addressLabel: "Adresse",
    address: "Vēja iela 4-2, Ādaži, LV-2164, Lettland",
    form: {
      title: "Anfrage senden",
      topicLabel: "Ihre Anfrage betrifft",
      topics: {
        energ: "enerG+ Produkte",
        pro: "sanza für meine Praxis",
        home: "sanza für mein Zuhause",
        other: "Etwas anderes",
      },
      name: "Name",
      email: "E-Mail",
      message: "Nachricht",
      messagePlaceholder:
        "Zum Beispiel: Welche Größe der Power Pants passt zu mir, und sind sie in Lettland erhältlich?",
      consent: "Ich bin einverstanden, dass Nordora Vital mich zu dieser Anfrage kontaktiert.",
      privacyLink: "Datenschutzerklärung",
      submit: "Anfrage senden",
      sending: "Wird gesendet…",
      success: "Vielen Dank. Wir haben Ihre Anfrage erhalten und antworten per E-Mail.",
      error: "Ihre Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an info@nordoravital.com.",
      errors: {
        name: "Bitte geben Sie Ihren Namen ein.",
        email: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
        message: "Bitte schreiben Sie eine kurze Nachricht (mindestens 10 Zeichen).",
        consent: "Bitte bestätigen Sie, dass wir Sie zu dieser Anfrage kontaktieren dürfen.",
      },
      productPrefill: "Ich möchte Größen und Verfügbarkeit für enerG+ {product} anfragen.",
    },
  },
  footer: {
    tagline: "Wellness-Technologie für professionelle Räume und den Alltag.",
    sanzaPro: "sanza Professional",
    sanzaProLinks: {
      site: "Website für Professionals",
      howItWorks: "So funktioniert sanza",
      offers: "Angebote für Praxen",
      contact: "Vorführung anfragen",
    },
    sanzaHome: "sanza Home",
    sanzaHomeLinks: { site: "Website für zu Hause", programs: "Programme", faq: "FAQ" },
    energ: "enerG+",
    energLinks: { range: "Das enerG+ Sortiment", guides: "Ratgeber", availability: "Verfügbarkeit anfragen" },
    company: "Nordora Vital",
    companyLinks: { about: "Über uns", contact: "Kontakt" },
    legal: "Rechtliches",
    legalLinks: {
      imprint: "Impressum",
      privacy: "Datenschutz",
      terms: "Nutzungsbedingungen",
      cookies: "Cookie-Richtlinie",
      cookieSettings: "Cookie-Einstellungen",
    },
    language: "Sprache",
    rights: "© {year} Nordora Vital SIA. Alle Rechte vorbehalten.",
  },
};

const ROOT_HOME_COPY = { en, lv, de } as const;

/**
 * Turkish exists only for the enerG+ section, so only the header, footer and organisation text
 * that frame those pages are translated; the umbrella homepage itself is not published in Turkish.
 */
const trChrome: RootHomeCopy = {
  ...en,
  orgDescription:
    "Nordora Vital SIA, profesyonel ve kişisel kullanım için sağlıklı yaşam teknolojileri sunar: uygulama alanları ve evler için sanza sistemleri ile bağımsız bir ECentra üyesi olarak enerG+ ürün bilgileri.",
  nav: {
    homeLabel: "Nordora Vital, ana sayfa",
    mainLabel: "Ana menü",
    solutions: "Çözümler",
    sanzaPro: "Profesyoneller için sanza",
    sanzaProNote: "Klinikler, uygulamalar, spa ve toparlanma alanları",
    sanzaHome: "Ev için sanza",
    sanzaHomeNote: "Kişisel kullanım için programlar ve ekipman",
    energPlus: "enerG+ ürünleri",
    energPlusNote: "Günlük kullanım için giyilebilir ürünler ve kişisel bakım",
    guides: "Rehberler",
    about: "Hakkımızda",
    contact: "İletişim",
    openMenu: "Menüyü aç",
    closeMenu: "Menüyü kapat",
    menuTitle: "Menü",
  },
  footer: {
    tagline: "Profesyonel alanlar ve günlük yaşam için sağlıklı yaşam teknolojisi.",
    sanzaPro: "sanza Professional",
    sanzaProLinks: {
      site: "Profesyonel site",
      howItWorks: "sanza nasıl çalışır",
      offers: "Uygulamalar için teklifler",
      contact: "Tanıtım randevusu alın",
    },
    sanzaHome: "sanza Home",
    sanzaHomeLinks: { site: "Evde kullanım sitesi", programs: "Programlar", faq: "SSS" },
    energ: "enerG+",
    energLinks: { range: "enerG+ ürün yelpazesi", guides: "Rehberler", availability: "Stok durumunu sorun" },
    company: "Nordora Vital",
    companyLinks: { about: "Hakkımızda", contact: "İletişim" },
    legal: "Yasal",
    legalLinks: {
      imprint: "Künye",
      privacy: "Gizlilik politikası",
      terms: "Kullanım koşulları",
      cookies: "Çerez politikası",
      cookieSettings: "Çerez ayarları",
    },
    language: "Dil",
    rights: "© {year} Nordora Vital SIA. Tüm hakları saklıdır.",
  },
};

export function getRootHomeCopy(locale: string): RootHomeCopy {
  if (locale === "tr") return trChrome;
  return mergeRussianContent(locale, "root/home", ROOT_HOME_COPY[homeLocale(locale)]);
}

/** Power Pants hip measurements, as published by ECentra. */
export const POWER_PANTS_SIZE_GUIDE = [
  ["M", "88–95"],
  ["L", "96–103"],
  ["XL", "104–112"],
  ["2XL", "113–121"],
  ["3XL", "122–130"],
  ["4XL", "131–140"],
  ["5XL", "141–150"],
] as const;
