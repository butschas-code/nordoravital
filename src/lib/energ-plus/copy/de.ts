import type { AddressFieldsCopy, EnergCopy, FormCommonCopy } from "./types";

const addressFields: AddressFieldsCopy = {
  street: "Straße",
  houseNumber: "Hausnr.",
  line2: "Adresszusatz (optional)",
  postalCode: "Postleitzahl",
  zip: "ZIP-Code",
  optional: "(optional)",
  city: "Ort",
  state: "Bundesstaat",
  choose: "Bitte wählen…",
};

const addressErrors: Pick<FormCommonCopy["errors"], "country" | "street" | "houseNumber" | "postalCode" | "zip" | "city" | "state"> = {
  country: "Bitte wählen Sie Ihr Land.",
  street: "Bitte geben Sie Ihre Straße ein.",
  houseNumber: "Bitte geben Sie Ihre Hausnummer ein.",
  postalCode: "Bitte geben Sie eine gültige Postleitzahl ein.",
  zip: "Bitte geben Sie einen gültigen ZIP-Code ein.",
  city: "Bitte geben Sie Ihren Ort ein.",
  state: "Bitte wählen Sie Ihren Bundesstaat.",
};

const careList = [
  "Handwäsche oder Schonwaschgang, kalt, mit mildem Waschmittel.",
  "Kein Weichspüler und kein Bleichmittel: Sie legen sich auf die Fasern.",
  "Nicht lange einweichen.",
  "Liegend oder hängend im Schatten trocknen, nicht in direkter Sonne.",
  "Nicht in den Trockner, keine chemische Reinigung, nicht bügeln.",
];

export const de: EnergCopy = {
  brandLine: "Wellness-Kleidung mit Graphen. Gemacht, um mit Ihnen Schritt zu halten.",
  nav: {
    label: "enerG+ Navigation",
    overview: "Überblick",
    products: "Produkte",
    technology: "Technologie",
    howToWear: "Tragen & Pflege",
    sizes: "Größentabelle",
    faq: "FAQ",
    order: "Bestellen",
    membership: "Partner werden",
    journal: "Journal",
  },
  breadcrumbHome: "Nordora Vital",
  colours: {
    black: "Schwarz",
    grey: "Grau",
    "graphite-black": "Graphitschwarz",
    "celadon-green": "Seladongrün",
  },
  ui: {
    explore: "Entdecken",
    viewProduct: "Zum Produkt",
    orderCta: "Bestellung anfragen",
    orderThis: "Jetzt anfragen",
    memberCta: "Partner werden",
    readMore: "Weiterlesen",
    composition: "Material",
    colours: "Farben",
    sizes: "Größen",
    discs: "Terahertz-Patches",
    origin: "Hergestellt in",
    infused: "mit Graphen angereichert",
    madeFor: "Gemacht für",
    builtIn: "Was drinsteckt",
    howItFeels: "So fühlt es sich an",
    wearing: "Im Alltag",
    care: "Pflege",
    sizeGuide: "Größentabelle",
    questions: "Fragen",
    related: "Das passt dazu",
    illustrative: "Die Lifestyle-Bilder dienen der Illustration.",
    onThisPage: "Auf dieser Seite",
    inShort: "Kurz gesagt",
    noPayment: "Jetzt keine Zahlung. Wir melden uns, meist innerhalb eines Werktags, und geben Ihre Bestellung in einem kurzen Online-Gespräch gemeinsam mit Ihnen auf.",
    notSure: "Unsicher",
  },
  price: {
    retail: "Verkaufspreis",
    member: "Mitgliederpreis",
    from: "ab",
    bundle: "{qty}er-Set",
    approx: "ca.",
    converted: "{myr} zum EZB-Kurs vom {date}",
    note: "ECentra legt die Preise in Malaysischen Ringgit (MYR) fest. Die Euro-Beträge sind zum Referenzkurs der Europäischen Zentralbank vom {date} umgerechnet (1 MYR = {rate} EUR) und unverbindlich. Den zu zahlenden Betrag bestätigen wir mit Ihrer Bestellung; je nach Tageskurs kann er leicht abweichen.",
    fallbackNote: "ECentra legt die Preise in Malaysischen Ringgit (MYR) fest. Die Euro-Beträge beruhen auf dem zuletzt verfügbaren Referenzkurs der Europäischen Zentralbank ({date}, 1 MYR = {rate} EUR) und sind unverbindlich. Den zu zahlenden Betrag bestätigen wir mit Ihrer Bestellung.",
    vatNote: "Versandkosten und etwaige Einfuhrabgaben bestätigen wir Ihnen vor der Zahlung.",
  },
  disclaimer:
    "enerG+ ist Wellness-Kleidung: Bekleidung, kein Medizinprodukt. Sie ist nicht dazu bestimmt, Krankheiten zu diagnostizieren, zu behandeln, zu heilen oder ihnen vorzubeugen. Wenn Sie gesundheitliche Beschwerden haben, sprechen Sie mit Ihrer Ärztin oder Ihrem Arzt.",
  /** Alt texts for the wide landscape photographs used in parallax bands. */
  sceneAlts: {
    "coastMorning": "Ein Paar geht im weichen Morgenlicht nebeneinander an einem Ostseestrand",
    "sleep": "Frau wacht auf und streckt sich in einem hellen, weißen Schlafzimmer",
    "airport": "Mann geht entspannt mit seinem Handgepäck durch einen Flughafen",
    "kitchenDance": "Ein Paar tanzt in Socken in einer sonnigen Küche",
    "greenhouse": "Frau lacht zwischen den Pflanzen in einem lichtdurchfluteten Gewächshaus",
    "forestFriends": "Drei Freunde wandern gemeinsam durch einen Herbstwald",
    "lakeStretch": "Frau breitet bei Sonnenaufgang auf einem Steg am See die Arme aus",
    "riverBike": "Mann fährt an einem frischen Morgen mit dem Rad am Rigaer Flussufer entlang"
  },
  hygiene: "Aus hygienischen Gründen sind getragene Kleidungsstücke vom Umtausch ausgeschlossen. Fehlerhafte oder falsche Artikel melden Sie bitte innerhalb von 7 Tagen nach Lieferung.",
  careList,
  hub: {
    launch: { badge: "Neu in Europa und den USA", title: "Gerade aus Asien angekommen. Gehören Sie zu den Ersten.", lead: "enerG+ begeistert bereits viele Menschen in Malaysia, Singapur und Indonesien. Jetzt kommt es zum ersten Mal nach Europa und in die USA, und Nordora Vital ist einer der allerersten Orte, an denen Sie es bekommen.",
      points: [{"title": "Früher Zugang", "body": "Tragen Sie enerG+ als eine der Ersten in Europa und den USA, bevor es überall zu haben ist."}, {"title": "In Asien schnell gewachsen", "body": "In weniger als zwei Jahren hat ECentra Büros in Singapur und Jakarta eröffnet, um der Nachfrage nachzukommen."}, {"title": "Persönlich von Anfang an", "body": "Als einer der ersten Partner außerhalb Asiens bestellen wir persönlich mit Ihnen und helfen Ihnen, Ihre Größe zu finden."}],
      cta: "Jetzt zu den Ersten gehören" },
    meta: {
      title: "enerG+ Graphen-Kleidung: Socken, Leggings & Shirt",
      description:
        "Wellness-Kleidung mit Graphen und Terahertz-Patches von ECentra: energiegeladen, leicht und frisch durch den Tag. Socken, Leggings, Shirt mit Lieferung in die EU.",
    },
    eyebrow: "enerG+ von ECentra · in Europa über Nordora Vital",
    title: "Der Stoff, der mitarbeitet, während Sie aktiv sind.",
    lead: "Wellness-Kleidung mit Graphen im Garn, gemacht, um sich den ganzen Tag gut zu fühlen. Socken, Leggings und ein Shirt, die Ihre eigene Körperwärme halten, atmungsaktiv sind und eingearbeitete Terahertz-Patches tragen – vom ersten Kaffee bis zur letzten Seite am Abend.",
    primaryCta: "Kollektion entdecken",
    secondaryCta: "Bestellung anfragen",
    activeTitle: "Mehr als ein gutes Shirt und ein Paar Socken",
    activeLead:
      "Die meiste Kleidung liegt einfach auf der Haut. enerG+ besteht aus einem aktiven Gewebe: Graphen steckt direkt im Garn, sodass das Textil den ganzen Tag mitbestimmt, wie sich Ihre Kleidung anfühlt.",
    activePoints: [
      {
        "title": "Mit mehr Energie in den Tag",
        "body": "Der Morgenspaziergang fühlt sich leichter an. Die Socken sind weich, federnd und atmungsaktiv, und Sie gehen einfach weiter.",
        "cta": "Power Socks Plus entdecken",
        "product": "power-socks-plus"
      },
      {
        "title": "Schultern, die loslassen",
        "body": "Langer Tag am Schreibtisch? Zwei weiche Terahertz-Patches sitzen genau an den Schultern, unter dem Kragen. Viele sagen, Nacken und Schultern fühlen sich locker und leicht an.",
        "cta": "Power Shirt entdecken",
        "product": "power-shirt"
      },
      {
        "title": "Leichte Beine, auch nach einem langen Flug",
        "body": "Seidige, stützende Leggings mit Graphen-Zonen und zwei Patches am unteren Rücken. Sie steigen aus dem Flugzeug und fühlen sich leicht.",
        "cta": "Power Pants entdecken",
        "product": "power-pants"
      },
      {
        "title": "Darin schlafen. Erfrischt aufwachen.",
        "body": "Weich und nicht einschnürend, gemacht für die ganze Nacht. Wohlige, gleichmäßige Wärme aus Ihrem eigenen Körper und ein frischer Start in den Morgen.",
        "cta": "Ihre Power Socks Plus finden",
        "product": "power-socks-plus"
      },
      {
        "title": "Frisch vom Studio bis zum letzten Zug",
        "body": "Antibakterieller, geruchshemmender Stoff mit seidig-kühlem Griff. Er atmet in Bewegung und bleibt frisch, wenn Sie ruhen.",
        "cta": "Power Shirt entdecken",
        "product": "power-shirt"
      },
      {
        "title": "Terahertz-Patches, genau da, wo es zählt",
        "body": "Kleine, weiche Terahertz-Patches sitzen genau dort, wo Sie sich am besten fühlen möchten: an den Schultern unter dem Kragen, am unteren Rücken der Pants, unter der Sohle der Socken. Terahertz ist das sanfte, unsichtbare Band zwischen Infrarot und Mikrowellen. Zusammen mit dem Graphen-Stoff macht es enerG+ zu mehr als einer warmen Schicht. Die meisten merken einfach, dass sie sich leichter, lockerer und energiegeladener fühlen.",
        "cta": "So funktioniert die Technologie",
        "product": "technology"
      }
    ],
    rangeTitle: "Die Kollektion",
    rangeLead: "Drei Teile, die einzeln überzeugen und zusammen noch besser sind.",
    dayTitle: "Ein Tag in enerG+",
    dayLead: "Zum Tragen gemacht, nicht für besondere Anlässe.",
    day: [
      {
        "time": "07:00",
        "title": "Morgen",
        "body": "Socken an vor dem ersten Kaffee. Ein frischer, leichter Start in den Tag."
      },
      {
        "time": "09:00",
        "title": "Arbeit",
        "body": "Schreibtisch, Meetings, ein Tag auf den Beinen: Die Schultern fühlen sich entspannt an, die Passform bleibt stundenlang bequem."
      },
      {
        "time": "13:00",
        "title": "Reisen",
        "body": "Lange Flüge und Fahrten: Schuhe aus, Socken und Pants an, und die Beine fühlen sich bei der Ankunft leicht an."
      },
      {
        "time": "18:00",
        "title": "Bewegung",
        "body": "Ein Spaziergang am Meer, das Studio, die Yogamatte. Shirt und Pants atmen und bewegen sich mit."
      },
      {
        "time": "22:00",
        "title": "Abend",
        "body": "Weich genug zum Anbehalten. Viele tragen die Socken über Nacht und wachen erholt auf."
      }
    ],
    techTitle: "Was Graphen im Gewebe bewirkt",
    techBody:
      "Gewöhnliche warme Kleidung isoliert nur. Graphen-Garn nimmt Ihre Körperwärme auf und gibt sie als Ferninfrarot an die Haut zurück, dazu kommen weiche Terahertz-Patches an Schultern, unterem Rücken oder Sohle. Hier ist die Wissenschaft, verständlich erklärt und mit Quellen.",
    techCta: "So funktioniert die Technologie",
    trustTitle: "Warum über Nordora Vital kaufen",
    trust: [
      { title: "Persönliche Beratung", body: "Größen, Farben und was man wann trägt: Wir antworten auf Deutsch, Englisch, Lettisch und Türkisch." },
      { title: "Transparente Preise", body: "Die Preise von ECentra, zum EZB-Kurs in Euro umgerechnet, ohne versteckten Aufschlag." },
      { title: "Ehrliche Informationen", body: "Wir sagen Ihnen, was das Gewebe kann und was wir nicht versprechen können. Keine Wunderversprechen." },
    ],
    orderTitle: "So funktioniert die Bestellung",
    orderBody:
      "Wir betreiben keinen Onlineshop. Senden Sie uns eine Bestellanfrage mit Ihren Größen und Farben; wir melden uns für ein kurzes Online-Gespräch und geben die Bestellung gemeinsam mit Ihnen bei ECentra auf.",
    faqTitle: "Kurz beantwortet",
    faq: [
      {
        q: "Was ist enerG+?",
        a: "enerG+ ist eine Wellness-Kleidungslinie des malaysischen Unternehmens ECentra: Socken, Leggings und ein T-Shirt aus mit Graphen angereichertem Garn, ausgestattet mit kleinen Terahertz-Patches. Nordora Vital in Lettland ist unabhängiges ECentra-Mitglied: Wir beraten Sie und geben Ihre Bestellung für Sie bei ECentra auf, überall in der EU.",
      },
      {
        q: "Ist enerG+ ein Medizinprodukt?",
        a: "Nein. enerG+ ist Bekleidung. Sie ist für Komfort, Wärme und einen aktiven Alltag gemacht und nicht dazu bestimmt, Krankheiten zu diagnostizieren, zu behandeln oder ihnen vorzubeugen.",
      },
      {
        q: "Wie bestelle ich?",
        a: "Füllen Sie die Bestellanfrage mit den gewünschten Produkten, Größen und Farben aus. Danach melden wir uns und geben die Bestellung in einem kurzen Online-Gespräch gemeinsam mit Ihnen auf. Den Endpreis sehen Sie, bevor Sie zahlen.",
      },
      {
        q: "Warum sind die Preise in Malaysischen Ringgit?",
        a: "ECentra hat seinen Sitz in Kuala Lumpur und legt seine Preise in Ringgit fest. Wir zeigen den Gegenwert in Euro zum aktuellen Kurs der Europäischen Zentralbank, damit Sie immer wissen, womit Sie rechnen können.",
      },
      {
        "q": "Wie fühlt sich enerG+ beim Tragen an?",
        "a": "Leicht, seidig und frisch. Viele Trägerinnen und Träger sagen, dass sie sich energiegeladener fühlen, die Schultern im Power Shirt entspannt sind, die Beine in Power Pants und Socken leicht wirken und die Nächte erholsamer sind. Erfahrungen sind persönlich; enerG+ ist Kleidung, keine Behandlung."
      }
    ],
    journalTitle: "Aus dem Journal",
    journalLead: "Verständliche Ratgeber zu Graphen-Kleidung, Ferninfrarot, Terahertz, Schlaf, Reisen und aktivem Leben.",
    heroAlt: "Ein Paar geht zur goldenen Stunde zügig an einem Ostseestrand entlang, in enerG+ Power Shirts und Power Pants",
    eveningAlt: "Ein Paar entspannt abends auf dem Sofa und trägt enerG+ Socken",
    parkAlt: "Ein Paar geht zügig durch einen herbstlichen Park in Riga, in enerG+",
  },
  products: {
    "power-socks-plus": {
      name: "Power Socks Plus",
      tagline: "Leichte Schritte und frische Füße, vom Morgen bis in die Nacht.",
      answer: "enerG+ Power Socks Plus sind Graphen-Socken von ECentra (80 % Nylon, 20 % LYCRA®) mit einem dünnen Terahertz-Patch in der Sohle und einer antibakteriellen, geruchshemmenden Ausrüstung. Für Tag und Nacht gemacht, fühlen sich die Füße darin leicht, frisch und angenehm warm an. Schwarz oder Grau, Größen M–XL; in der EU über Nordora Vital erhältlich.",
      summary: "Socken mit Graphen, einem Terahertz-Patch in der Sohle und antibakterieller Ausrüstung.",
      meta: {
        title: "Graphen-Socken mit Terahertz-Patch | enerG+ Power Socks",
        description:
          "enerG+ Power Socks Plus: Graphen-Socken mit LYCRA® und Terahertz-Patch in der Sohle. Leichte Schritte, frische Füße, Tag und Nacht. Größen M–XL, EU-Versand.",
      },
      intro: [
        "Das Teil, mit dem die meisten anfangen – und das sie nicht mehr ausziehen. Power Socks Plus sind aus einem mit Graphen angereicherten Garn aus Nylon und LYCRA® gestrickt, das die Wärme Ihrer Füße hält und gleichmäßig verteilt.",
        "Unter jedem Fuß sitzt ein kleiner Terahertz-Patch. Eine antibakterielle Ausrüstung hilft, dass die Socken an langen Tagen, auf Flügen und über Nacht frisch bleiben.",
      ],
      moments: [
        {
          "title": "Den ganzen Tag, jeden Tag",
          "body": "Vom ersten Kaffee bis zur letzten Besorgung: leichte, federnde Schritte und Füße, die sich frisch anfühlen."
        },
        {
          "title": "Lange Tage auf den Beinen",
          "body": "Verkaufsfläche, Klinikflur, Klassenzimmer: ein enger, stützender Strick, der bequem bleibt."
        },
        {
          "title": "Flüge und lange Fahrten",
          "body": "Schuhe aus, Socken an. Kommen Sie mit Füßen und Beinen an, die sich leicht anfühlen."
        },
        {
          "title": "Eine erholsame Nacht",
          "body": "Weich und nicht einschnürend, ideal zum Schlafen. Wachen Sie erfrischt auf."
        }
      ],
      features: [
        { title: "Garn mit Graphen", body: "80 % Nylon, 20 % LYCRA®, mit Graphen in der Faser: Es nimmt die Ferninfrarot-Wärme Ihres Körpers auf und gibt sie wieder ab." },
        { title: "Terahertz-Patch unter dem Fuß", body: "In die Sohle jeder Socke ist ein kleiner Patch eingearbeitet." },
        { title: "Antibakterielle Ausrüstung", body: "Hilft, dass die Socken auch bei langem Tragen frisch bleiben." },
        { title: "Enge, elastische Passform", body: "LYCRA® sorgt für einen engen Sitz ohne einzuschnüren, von den Zehen bis zur Wadenmitte." },
      ],
      feel: [
        "Leicht",
        "Frisch",
        "Anschmiegsam",
        "Atmungsaktiv",
        "Kuschelig"
      ],
      wear: [
        "Morgens anziehen und den ganzen Tag anbehalten.",
        "Auch über Nacht tragbar, wenn Sie im Bett warme Füße mögen.",
        "Nach jedem Tragetag waschen, siehe Pflegehinweise unten.",
      ],
      imageAlts: [
        "Frau bereitet in einer hellen Küche Tee zu und trägt schwarze enerG+ Power Socks Plus",
        "Mann liest auf einem Langstreckenflug, Schuhe aus und Beine hochgelegt, in schwarzen enerG+ Socken",
        "Nahaufnahme von Füßen in schwarzen enerG+ Socken mit sichtbarer Terahertz-Patch an der Sohle",
        "Mann arbeitet zu Hause am Schreibtisch in schwarzen enerG+ Socken, der Patch an der Sohle ist sichtbar",
        "ECentra-Produktfoto einer enerG+ Power Sock Plus mit dem Patch in der Sohle",
      ],
      packAlt: "Verpackung der enerG+ Power Socks Plus",
      faq: [
        { q: "Welche Sockengröße brauche ich?", a: "M passt für UK 4–7 (Fußlänge 23–27 cm), L für UK 7–11 (26–30 cm), XL für UK 10–13 (28–31 cm). Zwischen zwei Größen entscheiden Sie nach Fußlänge." },
        { q: "Kann ich darin schlafen?", a: "Ja. Sie sind weich und schnüren nicht ein, und ECentra nennt das Tragen in der Nacht ausdrücklich als empfohlene Verwendung." },
        { q: "Sind das Kompressionsstrümpfe?", a: "Nein. Sie sitzen eng und stützend, sind aber keine medizinischen Kompressionsstrümpfe mit abgestuftem Druck." },
        { q: "Kann ich sie in der Waschmaschine waschen?", a: "Ein kalter Schonwaschgang mit mildem Waschmittel ist in Ordnung. Verzichten Sie auf Weichspüler und Trockner." },
      ],
    },
    "power-pants": {
      name: "Power Pants",
      tagline: "Seidig, kühl und stützend. Beine, die sich den ganzen Tag leicht anfühlen.",
      answer: "enerG+ Power Pants sind lange Graphen-Leggings von ECentra aus Silky-Cool-Stoff (75 % Nylon, 25 % Elasthan) mit verstärkten Graphen-Zonen an Knien und Gesäß und zwei Terahertz-Patches am hinteren Bund. Die enge, stützende Passform lässt die Beine bei Arbeit, Training und auf Reisen leicht und frisch wirken. Schwarz, Größen M–5XL.",
      summary: "Leggings mit Graphen, verstärkten Graphen-Zonen an Knien und Gesäß und zwei Terahertz-Patches.",
      meta: {
        title: "Graphen-Leggings mit Terahertz-Patches | enerG+ Pants",
        description:
          "enerG+ Power Pants: seidig-kühle Graphen-Leggings mit verstärkten Zonen und zwei Terahertz-Patches. Beine fühlen sich leicht an. Größen M–5XL, EU-Versand.",
      },
      intro: [
        "Power Pants sind knöchellange Leggings aus dem „Silky Cool“-Gewebe von ECentra: 75 % Nylon und 25 % Elastan, mit Graphen angereichert. Sie fühlen sich kühl und glatt auf der Haut an und sitzen eng und formend.",
        "Innen bedeckt ein verstärkter Graphen-Druck die Knie und das Gesäß, dort, wo Sie sich am meisten bewegen. Zwei Terahertz-Patches sitzen am hinteren Bund.",
      ],
      moments: [
        {
          "title": "Den ganzen Tag, jeden Tag",
          "body": "Im Büro, zu Hause, unterwegs: eine Passform wie eine zweite Haut, in der Sie sich frei und mühelos bewegen."
        },
        {
          "title": "Gehen, Yoga und Training",
          "body": "Dehnt sich bei jeder Bewegung und sitzt, sodass sich der Körper locker und entspannt anfühlt."
        },
        {
          "title": "Reisetage",
          "body": "Unter einer weiten Hose auf langen Flügen und Fahrten. Die Beine fühlen sich bei der Ankunft leicht an."
        },
        {
          "title": "Abende und Nächte",
          "body": "Seidig genug für den ganzen Abend und bequem über Nacht. Wachen Sie erfrischt auf."
        }
      ],
      features: [
        { title: "Silky-Cool-Gewebe mit Graphen", body: "Nylon und Elastan mit Graphen: glatt, kühl im Griff und atmungsaktiv." },
        { title: "Verstärkte Graphen-Zonen", body: "Ein Graphen-Druck im Wabenmuster innen an den Knien und über dem Gesäß." },
        { title: "Terahertz-Patches", body: "Zwei dünne Patches am hinteren Bund." },
        { title: "Formende Passform", body: "Hoher Bund und kräftiger Stretch für eine glatte Silhouette." },
      ],
      feel: [
        "Leicht",
        "Kühl",
        "Seidig",
        "Stützend",
        "Bewegungsfrei"
      ],
      wear: [
        "Wählen Sie die Größe nach Hüftumfang; die Passform ist bewusst eng.",
        "Solo oder als Basisschicht tragen.",
      ],
      imageAlts: [
        "Frau in einem tiefen Ausfallschritt in einem hellen Studio, in schwarzen enerG+ Power Pants",
        "Frau geht in schwarzen enerG+ Power Pants einen Waldweg zwischen Kiefern entlang",
        "Mann beim Nordic Walking an einem frostigen Morgen an der Küste, schwarze enerG+ Power Pants unter Shorts",
        "Schwarze enerG+ Power Pants, gefaltet auf einem Tisch; der umgeschlagene Bund zeigt innen hinten die zwei Terahertz-Patches",
      ],
      packAlt: "Verpackung der enerG+ Power Pants",
      faq: [
        { q: "Wie fallen die Power Pants aus?", a: "Eng und formend. Messen Sie Ihre Hüfte an der breitesten Stelle und wählen Sie die Größe nach der Hüfttabelle (M 88–95 cm bis 5XL 141–150 cm)." },
        { q: "Sind sie nur für Frauen?", a: "Nein. Der Schnitt ist unisex; viele Männer tragen sie als Tights beim Gehen und Laufen oder im Winter unter der Hose." },
        { q: "Sind das Kompressionsleggings?", a: "Sie sitzen fest und formend, sind aber keine medizinische Kompressionsbekleidung." },
      ],
    },
    "power-shirt": {
      name: "Power Shirt",
      tagline: "Entspannte Schultern, frisch den ganzen Tag, bereit für alles.",
      answer: "Das enerG+ Power Shirt ist ein Graphen-T-Shirt von ECentra aus Silky-Cool-Stoff (87 % Nylon, 13 % Elasthan) mit antibakteriellem Graphen-Wabenfutter und zwei Terahertz-Patches an den Schulterpunkten unter dem Kragen. Leicht, atmungsaktiv und geruchshemmend: für ein frisches Gefühl und entspannte Schultern vom Training bis zum langen Arbeitstag. Graphite Black oder Celadon Green, S–3XL.",
      summary: "T-Shirt mit Graphen, antibakteriellem Wabenfutter und zwei Terahertz-Patches unterhalb des Kragens.",
      meta: {
        title: "Graphen-T-Shirt mit Terahertz-Patches | enerG+ Shirt",
        description:
          "enerG+ Power Shirt: Graphen-Shirt mit antibakteriellem Wabenfutter und zwei Terahertz-Patches unter dem Kragen für entspannte Schultern. Größen S–3XL.",
      },
      intro: [
        "Von außen ein klares, gut geschnittenes T-Shirt. Innen bedeckt ein Wabenfutter aus Graphen mit antibakterieller Beschichtung die Vorderseite und den oberen Rücken, und zwei weiche Terahertz-Patches sitzen an den Schulterpunkten direkt unterhalb des Kragens.",
        "Das Gewebe ist der Silky-Cool-Strick von ECentra: 87 % Nylon und 13 % Elastan, mit Graphen angereichert. Leicht, elastisch und atmungsaktiv – für den Lauf, das Training oder einen ganzen Arbeitstag.",
      ],
      moments: [
        {
          "title": "Den ganzen Tag, jeden Tag",
          "body": "Schreibtisch, Garten, Besorgungen: ein leichtes Shirt, zu dem Sie jeden Morgen greifen. Die Schultern fühlen sich entspannt an."
        },
        {
          "title": "Laufen, Studio und Training",
          "body": "Leicht, atmungsaktiv und schnell trocken. Dehnt sich bei jeder Bewegung."
        },
        {
          "title": "Reisen und lange Tage",
          "body": "Frisch und geruchshemmend vom ersten Meeting bis zum letzten Zug nach Hause."
        },
        {
          "title": "Erholsame Nächte",
          "body": "Weich und glatt genug zum Schlafen. Wachen Sie erfrischt auf."
        }
      ],
      features: [
        { title: "Silky-Cool-Gewebe mit Graphen", body: "87 % Nylon und 13 % Elastan mit Graphen im Garn." },
        { title: "Wabenfutter", body: "Verstärktes Graphen und antibakterielle Beschichtung innen an Vorderseite und oberem Rücken." },
        {"title": "Zwei Terahertz-Patches an den Schultern", "body": "Innen an den Schulterpunkten unter dem Kragen eingearbeitet. Viele sagen, Nacken und Schultern fühlen sich locker und entspannt an."},
        { title: "Zwei Farben", body: "Graphitschwarz und Seladongrün, mit kleinem ECentra-Logo auf der Brust." },
      ],
      feel: [
        "Entspannt",
        "Leicht",
        "Frisch",
        "Elastisch",
        "Atmungsaktiv"
      ],
      wear: [
        "Die Shirts haben britische (UK) Größen und fallen klein aus: Brustweite messen und eine bis zwei Größen größer wählen, besonders bei Männern.",
        "Als Oberteil oder Basisschicht tragen.",
        "Auf links im Schonwaschgang waschen, um das Futter zu schonen.",
      ],
      imageAlts: [
        "Mann läuft auf einem Küstenweg in einem graphitfarbenen enerG+ Power Shirt",
        "Frau dehnt sich auf einer Terrasse am See in einem seladongrünen enerG+ Power Shirt",
        "Mann pausiert im Fitnessstudio zwischen zwei Sätzen in einem graphitfarbenen enerG+ Power Shirt",
        "Frau fährt mit dem Rad durch die Altstadt von Riga in einem seladongrünen enerG+ Power Shirt",
        "Seladongrünes enerG+ Power Shirt, auf links gedreht: das wabenförmige Graphen-Futter und die zwei Patches unter dem Kragen",
        "ECentra-Produktansichten des Power Shirt in Seladongrün mit Wabenfutter und Patches",
        "ECentra-Produktansichten des Power Shirt in Graphitschwarz mit Futter und Patches",
      ],
      packAlt: "Verpackung des enerG+ Power Shirt",
      faq: [
        { q: "Wie fällt das Power Shirt aus?", a: "Normale, eng anliegende sportliche Passform. Größe S hat eine halbe Brustweite von 48 cm, 3XL von 58 cm. Die vollständige Tabelle finden Sie in der Größentabelle." },
        { q: "Spürt man die Patches?", a: "Sie sind klein, weich und flach und sitzen innen an den Schulterpunkten unterhalb des Kragens. Die meisten bemerken sie beim Tragen nicht." },
        { q: "Wäscht sich das Futter aus?", a: "Das Futter ist fester Bestandteil des Kleidungsstücks. Waschen Sie schonend und kalt, ohne Weichspüler, dann bleibt es intakt." },
        { q: "Ist es unisex?", a: "Ja, der Schnitt passt für Männer und Frauen." },
      ],
    },
  },
  technology: {
    meta: {
      title: "Graphen, Ferninfrarot & Terahertz in Kleidung erklärt",
      description:
        "So funktioniert enerG+: Graphen im Garn gibt Körperwärme als Ferninfrarot zurück, dazu weiche Terahertz-Patches und frischer, antibakterieller Stoff, mit Quellen.",
    },
    eyebrow: "Technologie",
    title: "Aktives Gewebe, ohne Übertreibung erklärt.",
    lead: "enerG+ verbindet drei Dinge: Garn mit Graphen, einen seidig-kühlen Strick und eingearbeitete Terahertz-Patches. Hier erfahren Sie, was jedes davon ist, was es im Kleidungsstück tut – und wo die Belege enden.",
    sections: [
      {
        "id": "graphene",
        "title": "Was ist Graphen und was bewirkt es im Stoff?",
        "answer": "Graphen ist eine einzelne Lage Kohlenstoffatome in einem Wabengitter: extrem dünn, fest, flexibel und einer der besten bekannten Wärmeleiter. Bei enerG+ steckt es im Garn selbst, ist also Teil des Stoffs und keine Beschichtung, die sich auswäscht.",
        "body": [
          "Graphen wurde 2004 an der University of Manchester erstmals isoliert; die Arbeit wurde 2010 mit dem Physik-Nobelpreis ausgezeichnet. Seitdem ist es aus dem Labor in Akkus, Sportgeräte und Textilien gewandert.",
          "In Kleidung vereint es drei Dinge: Es verteilt Wärme schnell und gleichmäßig, es gibt Ferninfrarot-Energie ab, wenn Ihr Körper es erwärmt, und es hilft dem Stoff, geruchsbildenden Bakterien zu widerstehen und dabei atmungsaktiv zu bleiben."
        ]
      },
      {
        "id": "far-infrared",
        "title": "Was ist Ferninfrarot, und was unterscheidet es von normaler warmer Kleidung?",
        "answer": "Ferninfrarot (FIR) ist der langwellige Teil des Infrarotspektrums, etwa 3 bis 1.000 µm. Ihr Körper strahlt ständig Energie in diesem Bereich ab, überwiegend zwischen etwa 4 und 14 µm mit einem Maximum bei 9–10 µm. Normale warme Sportkleidung isoliert nur: Sie hält eine Luftschicht fest. Ein Stoff mit Graphen nimmt Körperwärme auf und gibt sie als Ferninfrarot an die Haut zurück.",
        "body": [
          "Genau das unterscheidet enerG+ von einer einfachen warmen Basisschicht: Es ist ein aktives, abstrahlendes Textil, nicht nur Isolierung.",
          "Der Stoff erzeugt selbst keine Wärme, und es gibt weder Akkus noch Kabel. Er arbeitet mit der Wärme, die Ihr Körper ohnehin abgibt; deshalb beschreiben Trägerinnen und Träger das Gefühl als sanft, gleichmäßig und natürlich statt heiß."
        ]
      },
      {
        "id": "terahertz",
        "title": "Was ist Terahertz, und wo sitzen die Patches?",
        "answer": "Terahertz-Strahlung (THz) liegt zwischen Mikrowellen und Infrarot: 0,1 bis 10 THz, mit Wellenlängen von etwa 30 µm bis 3 mm. Sie ist nicht ionisierend und wird in Körperscannern an Flughäfen, in der Spektroskopie zur Materialanalyse und in der Forschung für künftige 6G-Netze genutzt.",
        "body": [
          "Die Terahertz-Patches in enerG+ sind dünne, weiche, bedruckte Patches, die flach an bestimmten Stellen in das Kleidungsstück eingearbeitet sind: zwei an den Schulterpunkten unter dem Kragen des Power Shirts, zwei am hinteren Bund der Power Pants und eine in der Sohle jeder Power Socks Plus.",
          "Terahertz-Forschung ist ein junges, aktives Feld. ECentra gestaltet die Patches zur Unterstützung des alltäglichen Wohlbefindens; wir beschreiben, was sie sind und wo sie sitzen, und verbinden sie nicht mit Gesundheitsversprechen."
        ]
      },
      {
        "id": "warmth-and-movement",
        "title": "Wie sich enerG+ im Alltag anfühlt",
        "answer": "Trägerinnen und Träger beschreiben enerG+ über das Gefühl: mehr Energie im Tag, entspannte Nacken und Schultern, leichte Beine nach langen Stunden, Nächte, die sich erholsamer anfühlen, und ein Stoff, der frisch bleibt. Das sind persönliche Erfahrungen von Komfort und Wohlbefinden, keine medizinischen Wirkungen.",
        "body": [
          "Komfort hält Menschen in Bewegung. Ein Stoff, der atmet, frisch bleibt und nicht einschnürt, macht es leichter, einen Kilometer mehr zu gehen, einen langen Flug zu genießen oder gut zu schlafen.",
          "enerG+ ist Kleidung. Wir beschreiben, wie sie sich anfühlt und was darin steckt; Erfahrungen sind von Mensch zu Mensch verschieden."
        ]
      }
    ],
    research: {
      "title": "Was die Forschung über Ferninfrarot sagt",
      "lead": "Wissenschaftler untersuchen Ferninfrarot und den Körper seit Jahrzehnten. Die folgenden Studien betreffen Ferninfrarot-Strahlung und Ferninfrarot-Textilien allgemein, nicht enerG+, und die Ergebnisse sind vorläufig und uneinheitlich.",
      "items": [
        {
          "title": "Thermische und nicht-thermische Effekte",
          "body": "Eine Übersichtsarbeit von Vatansever und Hamblin (2012) fasst Labor- und klinische Studien zu Ferninfrarot zusammen und beschreibt sowohl sanfte Erwärmung als auch Effekte, die nach Ansicht der Forschenden nicht allein durch Wärme erklärbar sind."
        },
        {
          "title": "Hautdurchblutung und Mikrozirkulation",
          "body": "Forschende haben die Hautdurchblutung während einer Ferninfrarot-Exposition gemessen, etwa 1987 am Unterarm (Ise et al.), und Tierstudien (Yu et al., 2006) haben die Mikrozirkulation der Haut und die Signalwirkung von Stickstoffmonoxid untersucht."
        },
        {
          "title": "Ferninfrarot-Textilien",
          "body": "Mehrere Forschungsgruppen haben Stoffe mit ferninfrarot-abstrahlenden Materialien wie Keramik und Graphen getestet und gemessen, wie viel Ferninfrarot sie abgeben und wie es um das Komfort- und Wärmeempfinden der Tragenden gemessen."
        },
        {
          "title": "Eigenschaften von Graphen",
          "body": "Graphen wurde 2004 erstmals isoliert (Novoselov et al.), seine außergewöhnliche Wärmeleitfähigkeit wurde 2008 gemessen (Balandin et al.)."
        },
        {
          "title": "Terahertz",
          "body": "Terahertz-Technologie ist in der Ingenieursliteratur gut beschrieben (Siegel, 2002), mit Anwendungen in Bildgebung, Spektroskopie und Kommunikation."
        }
      ],
      "disclaimer": "Dies ist eine Zusammenfassung allgemeiner Forschung, keine Aussage über enerG+. enerG+ ist Kleidung, kein Medizinprodukt, und nicht dazu bestimmt, Krankheiten zu diagnostizieren, zu behandeln oder zu verhindern.",
      "sourcesTitle": "Quellen",
      "sources": [
        {
          "label": "Vatansever F, Hamblin MR. Far infrared radiation (FIR): its biological effects and medical applications. Photonics & Lasers in Medicine, 2012;1(4):255–266.",
          "url": "https://doi.org/10.1515/plm-2012-0034"
        },
        {
          "label": "Ise N, Katsuura T, Kikuchi Y, Miwa E. Effect of far-infrared radiation on forearm skin blood flow. Annals of Physiological Anthropology, 1987.",
          "url": "https://pubmed.ncbi.nlm.nih.gov/?term=Effect+of+far-infrared+radiation+on+forearm+skin+blood+flow"
        },
        {
          "label": "Yu SY, Chiu JH, Yang SD, et al. Biological effect of far-infrared therapy on increasing skin microcirculation in rats. Photodermatology, Photoimmunology & Photomedicine, 2006;22(2):78–86.",
          "url": "https://doi.org/10.1111/j.1600-0781.2006.00208.x"
        },
        {
          "label": "Novoselov KS, Geim AK, et al. Electric field effect in atomically thin carbon films. Science, 2004;306(5696):666–669.",
          "url": "https://doi.org/10.1126/science.1102896"
        },
        {
          "label": "Balandin AA, Ghosh S, et al. Superior thermal conductivity of single-layer graphene. Nano Letters, 2008;8(3):902–907.",
          "url": "https://doi.org/10.1021/nl0731872"
        },
        {
          "label": "Siegel PH. Terahertz technology. IEEE Transactions on Microwave Theory and Techniques, 2002;50(3):910–928.",
          "url": "https://doi.org/10.1109/22.989974"
        }
      ]
    },
    whyCare: {
      "title": "Warum Sie es lieben werden",
      "items": [
        {
          "title": "Wärme, die sich natürlich anfühlt",
          "body": "Sanfte, gleichmäßige Wärme aus Ihrem eigenen Körper, ohne Volumen und ohne Stickigkeit."
        },
        {
          "title": "Beine, die sich leicht anfühlen",
          "body": "Stützende Graphen-Zonen und Patches für Beine und Füße, die sich am Abend leicht anfühlen."
        },
        {
          "title": "Entspannte Schultern",
          "body": "Patches an den Schulterpunkten für Nacken und Schultern, die sich locker und entspannt anfühlen."
        },
        {
          "title": "Mehr Energie",
          "body": "Eine leichte, atmungsaktive Passform, die mithält, damit Sie sich vom Morgen an energiegeladen fühlen."
        },
        {
          "title": "Erholsame Abende",
          "body": "Weich genug zum Schlafen, für Nächte, die sich tiefer anfühlen, und frische Morgen."
        },
        {
          "title": "Frisch den ganzen Tag",
          "body": "Antibakterieller, geruchshemmender Stoff, frisch vom Studio bis zum letzten Zug nach Hause."
        }
      ]
    },
    difference: {
      "title": "enerG+ oder eine normale warme Basisschicht?",
      "plain": "Normale warme Basisschicht",
      "energ": "enerG+",
      "rows": [
        {
          "label": "Wie sie wärmt",
          "plain": "Isoliert: hält eine Luftschicht fest",
          "energ": "Nimmt Körperwärme auf und gibt sie als Ferninfrarot zurück"
        },
        {
          "label": "Wärme",
          "plain": "Kann ungleichmäßig oder stickig wirken",
          "energ": "Graphen verteilt Wärme gleichmäßig im Strick"
        },
        {
          "label": "Frische",
          "plain": "Hängt oft von Zusatzbehandlungen ab",
          "energ": "Antibakterieller, geruchshemmender Stoff und Futter"
        },
        {
          "label": "Eingebaut",
          "plain": "Nichts",
          "energ": "Dünne Terahertz-Patches an Schultern, Bund oder Sohle"
        },
        {
          "label": "Tragegefühl",
          "plain": "Unterschiedlich",
          "energ": "Seidig, kühl, atmungsaktiv und leicht"
        }
      ]
    },
    made: { eyebrow: "Made in Taiwan", title: "Vom Graphit zum Gewebe", lead: "Das Graphen in enerG+ ist weder aufgesprüht noch aufgedruckt. Es kommt in die Faser, bevor das Garn gesponnen wird. Darum bleibt es auch nach vielen Wäschen im Stoff.",
      steps: [{"title": "Natürlicher Graphit", "body": "Hochwertiger Naturgraphit ist der Ausgangsstoff."}, {"title": "Graphenpulver", "body": "Er wird gereinigt und zu feinem, hochreinem Graphenpulver aufgespalten."}, {"title": "Verbundfaser", "body": "Das Pulver wird gleichmäßig in Polymerfasern eingearbeitet."}, {"title": "Funktionsgarn", "body": "Aus den Fasern wird Garn gesponnen, mit Graphen durch und durch."}, {"title": "Graphen-Gewebe", "body": "Das Garn wird zu einem weichen, atmungsaktiven Stoff gestrickt. Das Graphen ist Teil der Struktur und wäscht sich nicht aus."}],
      origin: "enerG+ wird in Taiwan hergestellt, einem der weltweit führenden Standorte für technische Textilien. 2022 hat das Taiwan Textile Research Institute (TTRI) die Faser unter dem Elektronenmikroskop (REM, 800-fach) untersucht und ihre Struktur dokumentiert." },
    tested: { title: "Geprüft, mit Prüfberichten", lead: "ECentra lässt den Stoff von unabhängigen Laboren prüfen. Zwei der Berichte:",
      reports: [{"label": "Antibakterielle Eigenschaften", "title": "Klasse AAAAA", "body": "Die höchste Klasse für antibakterielle Stoffe nach der chinesischen Textilnorm GB/T 35263-2017, geprüft vom Labor CTI im August 2025.", "facts": ["Bericht Nr. QD25000915", "Ausgestellt am 8. August 2025"]}, {"label": "Faserstruktur", "title": "TTRI-Mikroskopanalyse", "body": "Das Taiwan Textile Research Institute hat die Faser unter dem Rasterelektronenmikroskop untersucht und ihre Struktur dokumentiert.", "facts": ["Ausgestellt am 15. September 2022", "REM, 800-fach"]}],
      note: "Fragen Sie uns gern, wenn Sie die Berichte sehen möchten. Die Ergebnisse beschreiben den Stoff, nicht Wirkungen auf die Gesundheit." },
    researchCta: "Mehr dazu im Journal",
    glossaryTitle: "Glossar",
    glossary: [
      { term: "Graphen", definition: "Eine nur ein Atom dicke Lage Kohlenstoff in einem Wabengitter; ein sehr guter Wärmeleiter." },
      { term: "Ferninfrarot (FIR)", definition: "Langwellige Infrarotstrahlung (etwa 3–1000 µm), die alle warmen Objekte abgeben, auch der menschliche Körper." },
      { term: "Terahertz (THz)", definition: "Elektromagnetische Wellen zwischen Mikrowellen und Infrarot, 0,1–10 THz." },
      { term: "LYCRA®", definition: "Eine Elastan-Markenfaser von The LYCRA Company, für Dehnbarkeit und Rücksprungkraft." },
    ],
    notTitle: "Was wir nicht behaupten",
    notList: [
      "enerG+ behandelt, heilt oder verhindert keine Krankheiten oder Beschwerden.",
      "Es ist keine medizinische Kompressionsbekleidung.",
      "Es ersetzt keinen ärztlichen Rat, keine Medikamente und keine Therapie.",
      "Persönliche Erfahrungen sind unterschiedlich; wir versprechen keine bestimmten Ergebnisse.",
    ],
    macroAlt: "Makroaufnahme eines dunklen technischen Stricks mit Wabendruck und einem kleinen goldenen Terahertz-Patch",
  },
  howToWear: {
    meta: {
      title: "enerG+ tragen: Alltag, Nacht, Sport und Reisen",
      description:
        "So holen Sie das Beste aus enerG+ Graphen-Kleidung: Routinen für Arbeit, Training, Flüge und Schlaf, die erste Woche, Schichten und schonende Pflege.",
    },
    eyebrow: "Tragen & Pflege",
    title: "Jeden Tag tragen. Genau darum geht es.",
    lead: "enerG+ ist für den Alltag gemacht, nicht für die hinterste Schublade. So bauen andere es in ihren Tag ein – und so bleibt es lange in gutem Zustand.",
    routinesTitle: "Routinen für den Alltag",
    routines: [
      {
        "title": "Der lange Arbeitstag",
        "product": "Power Socks Plus + Power Shirt",
        "body": "Morgens anziehen und bis zum Abend anbehalten. Die Füße fühlen sich frisch an, die Schultern entspannt, am Schreibtisch wie auf den Beinen."
      },
      {
        "title": "Flug, Zugfahrt oder lange Autofahrt",
        "product": "Power Socks Plus + Power Pants",
        "body": "Pants unter einer weiten Hose, Socken an; Schuhe aus, sobald Sie sitzen, und die Füße ab und zu bewegen. Die Beine fühlen sich bei der Ankunft leicht an."
      },
      {
        "title": "Das Morgentraining",
        "product": "Power Shirt + Power Pants",
        "body": "Ein komplettes Set fürs Laufen, Gehen, das Studio oder Yoga. Der Stoff atmet, bleibt frisch und bewegt sich mit."
      },
      {
        "title": "Die erholsame Nacht",
        "product": "Power Socks Plus",
        "body": "Nach dem Abendspaziergang anziehen und über Nacht anbehalten. Wachen Sie erfrischt auf."
      }
    ],
    firstWeekTitle: "Ihre erste Woche",
    firstWeek: [
      "Beginnen Sie mit einem ganzen Tag und achten Sie am Abend darauf, wie leicht sich Beine und Füße anfühlen.",
      "Tragen Sie die Socken oder das Shirt eine Nacht lang und spüren Sie, wie erholt Sie morgens sind.",
      "Tragen Sie das Shirt an einem langen Schreibtischtag und achten Sie auf Ihre Schultern.",
      "Waschen Sie nach jedem ganzen Tragetag.",
      "Notieren Sie, was Ihnen am besten gefällt. Jede Erfahrung ist persönlich."
    ],
    layeringTitle: "Kombinieren im Zwiebellook",
    layering: [
      { title: "Basisschicht", body: "Power Pants und das Power Shirt lassen sich unter Alltagskleidung tragen." },
      { title: "Solo", body: "Im Sommer oder beim Sport tragen Sie das Set als äußere Schicht." },
      { title: "Im Winter", body: "Unter Ski- oder Wanderkleidung sorgt der Graphen-Strick für Wärme, ohne aufzutragen." },
    ],
    careTitle: "Waschen und Pflege",
    careLead: "Nach dem Pflegeetikett von ECentra. So behandelt, behält das Gewebe sein Tragegefühl und seine Funktion.",
    patchTip: { title: "So schonen Sie den Patch in Ihren Socken", body: "Das Graphen steckt im Garn und hält, solange Sie die Socke gut pflegen. Der Terahertz-Patch an der Sohle kann sich in engen Sport- oder Golfschuhen durch Reibung abnutzen. Tragen Sie dort eine dünne Sneakersocke über Ihren Power Socks Plus. Am schonendsten ist Handwäsche am Abend: über Nacht abtropfen lassen, nicht in praller Sonne, und morgens sind sie wieder bereit." },
    whenNotTitle: "Wann Sie vorher ärztlichen Rat einholen sollten",
    whenNot: [
      "Wenn bei Ihnen eine Durchblutungs-, Venen- oder Herzerkrankung diagnostiziert wurde.",
      "Wenn Sie Diabetes und ein vermindertes Gefühl in den Füßen haben.",
      "Bei verletzter, gereizter oder heilender Haut.",
      "Wenn Sie schwanger und unsicher sind.",
    ],
    travelAlt: "Reise-Flatlay mit gefalteten enerG+ Shirts, Power Pants, Socken und einem Reisepass",
    winterAlt: "Frau an einem verschneiten Fenster mit Tee und enerG+ Socken",
  },
  sizes: {
    meta: {
      title: "enerG+ Größentabelle: Graphen-Socken, Leggings, Shirt",
      description:
        "Finden Sie Ihre enerG+ Größe: Power Socks Plus nach Fußlänge (M–XL), Power Pants nach Hüftumfang (M–5XL), Power Shirt nach Brustbreite (S–3XL). Maße in cm.",
    },
    eyebrow: "Größentabelle",
    title: "Finden Sie Ihre Größe.",
    lead: "Alle Tabellen stammen von ECentra. Die Maße sind in Zentimetern angegeben. Wenn Sie unsicher sind, schicken Sie uns Ihre Maße mit der Bestellanfrage, und wir beraten Sie.",
    socksTitle: "Power Socks Plus",
    socksHow: "Stellen Sie sich auf ein Blatt Papier, markieren Sie Ferse und längsten Zeh und messen Sie den Abstand.",
    pantsTitle: "Power Pants",
    pantsHow: "Messen Sie mit geschlossenen Füßen um die breiteste Stelle Ihrer Hüfte.",
    shirtTitle: "Power Shirt",
    shirtHow: "Legen Sie ein gut sitzendes T-Shirt flach hin und messen Sie gerade über die Brust, von Achsel zu Achsel. Die Shirts haben UK-Größen und fallen klein aus; die meisten, vor allem Männer, wählen eine bis zwei Größen größer.",
    between: "Zwischen zwei Größen? Für einen engeren, stützenderen Sitz wählen Sie die kleinere Größe, für eine lockere Passform die größere.",
    wearers: {
      title: "Was Trägerinnen und Träger zur Passform sagen",
      lead: "Erste Rückmeldungen unserer ersten Kundinnen und Kunden in den USA und Kanada. Nutzen Sie sie zusammen mit den Tabellen oben.",
      items: [
        "Power Shirt und Power Pants fallen klein aus. Im Vergleich zu ihrer üblichen Konfektionsgröße haben die meisten zwei bis drei Größen größer gewählt.",
        "Vor allem Männer sollten großzügig aufrunden: Ein Mann, der sonst L trägt, fand das XL-Shirt deutlich zu eng und würde beim nächsten Mal 3XL wählen.",
        "Sie mögen es eng anliegend? Eine Größe über Ihrer üblichen sitzt figurnah und bleibt den ganzen Tag angenehm.",
        "Socken: nach Fußlänge wählen. Liegt Ihr Fuß in der oberen Hälfte einer Größe, nehmen Sie die nächstgrößere.",
        "Power Pants: Die meisten bestellen eine bis zwei Größen über ihrer üblichen Größe.",
        "Socken, als grobe Orientierung nach Körpergröße: Die meisten Frauen tragen M, Männer um 1,75 m passen in M oder L, Männer ab etwa 1,83 m tragen meist XL. Entscheidend ist die Fußlänge.",
        "Noch unsicher? Schicken Sie uns Ihre Maße mit der Bestellanfrage, wir beraten Sie gern.",
      ],
    },
    headers: {
      size: "Größe",
      uk: "UK-Schuhgröße",
      eu: "EU-Schuhgröße",
      foot: "Fußlänge",
      hip: "Hüfte",
      chest: "Halbe Brustweite",
      length: "Länge",
      armhole: "Armloch",
      sleeve: "Ärmel",
    },
    unitToggle: { label: "Einheit", cm: "cm", inch: "Zoll" },
    unit: "cm",
  },
  faq: {
    meta: {
      title: "enerG+ FAQ: Fragen zu Graphen-Kleidung beantwortet",
      description:
        "Klare Antworten zu enerG+ Graphen-Kleidung: wie sie sich anfühlt, Terahertz-Patches, Tragen über Nacht, Größen, Waschen, Preise in EUR und MYR, Bestellung.",
    },
    eyebrow: "FAQ",
    title: "Ihre Fragen, beantwortet.",
    lead: "Ihre Frage ist nicht dabei? Schreiben Sie uns, wir antworten persönlich.",
    groups: [
      {
        title: "Das Produkt",
        items: [
          { q: "Was ist enerG+?", a: "Eine Wellness-Kleidungslinie von ECentra (Malaysia): Power Socks Plus, Power Pants und Power Shirt, gestrickt aus Garn mit Graphen und ausgestattet mit Terahertz-Patches. Hergestellt wird die Kleidung in Taiwan." },
          { q: "Wer ist ECentra?", a: "ECentra Sdn Bhd ist das malaysische Unternehmen hinter enerG+, gegründet am 1. Juni 2024 in Kuala Lumpur, mit Büros in Singapur und Jakarta. CEO ist Marcus Saw. Nordora Vital ist ein unabhängiger ECentra-Partner." },
          { q: "Wurde der Stoff geprüft?", a: "Ja. Im August 2025 hat das Labor CTI eine enerG+-Stoffprobe mit Klasse AAAAA bewertet, der höchsten Klasse für antibakterielle Textilien nach der Norm GB/T 35263-2017. 2022 hat das Taiwan Textile Research Institute die Faserstruktur unter dem Elektronenmikroskop dokumentiert." },
          { q: "Was bewirkt Graphen in Kleidung?", a: "Es leitet Wärme sehr gut, sodass sie sich gleichmäßig im Gewebe verteilt, und es strahlt Ferninfrarot-Energie ab, wenn es von Ihrem Körper erwärmt wird." },
          { q: "Was ist der Terahertz-Patch?", a: "Ein kleiner, flacher Patch, der in jedes Kleidungsstück eingearbeitet ist: in die Sohle der Socken, am Bund der Leggings und unterhalb des Kragens beim Shirt." },
          { q: "Ist enerG+ ein Medizinprodukt?", a: "Nein. Es ist Bekleidung für Komfort und einen aktiven Alltag. Sie ist nicht dazu bestimmt, Krankheiten zu diagnostizieren, zu behandeln oder ihnen vorzubeugen." },
          { q: "Wärmt enerG+ von selbst?", a: "Nein. Es gibt keine Akkus und keine Kabel. Das Gewebe arbeitet mit der Wärme, die Ihr eigener Körper erzeugt." },
          {
            "q": "Wie fühlt sich enerG+ beim Tragen an?",
            "a": "Leicht, seidig und frisch. Viele Trägerinnen und Träger sagen, dass sie sich energiegeladener fühlen, die Schultern im Power Shirt entspannt sind, die Beine in Power Pants und Socken leicht wirken und die Nächte erholsamer sind. Erfahrungen sind persönlich; enerG+ ist Kleidung, keine Behandlung."
          },
          {
            "q": "Ist der Stoff antibakteriell?",
            "a": "Ja. Die Socken haben eine antibakterielle Ausrüstung und das Power Shirt ein antibakterielles Wabenfutter. So bleiben die Teile auch an langen Tagen frisch und geruchsarm."
          }
        ],
      },
      {
        title: "Tragen und Pflege",
        items: [
          { q: "Kann ich enerG+ über Nacht tragen?", a: "Ja. Besonders die Socken sind weich genug zum Schlafen, und ECentra nennt das Tragen in der Nacht als empfohlene Verwendung." },
          { q: "Wie wasche ich enerG+?", a: "Kalt im Schonwaschgang mit mildem Waschmittel; kein Weichspüler, kein Bleichmittel, nicht lange einweichen, kein Trockner, nicht bügeln. Im Schatten trocknen." },
          { q: "Wäscht sich das Graphen aus?", a: "Nein. Das Graphen wird in die Faser eingearbeitet, bevor das Garn gesponnen wird. Es ist Teil des Stoffes, keine Beschichtung. Schonendes Waschen ohne Weichspüler erhält die Funktion lange." },
          { q: "Wie schone ich den Patch an der Sockensohle?", a: "Tragen Sie in engen Sport- oder Golfschuhen eine dünne Sneakersocke über Ihren Power Socks Plus. So reibt der Patch nicht am Schuh und bleibt länger wie neu." },
          { q: "Ist es für empfindliche Haut geeignet?", a: "Die Gewebe sind glatte Nylonmischungen. Wenn Sie auf Synthetikfasern oder Elastan reagieren, tragen Sie es zunächst nur kurz, und nicht auf verletzter Haut." },
        ],
      },
      {
        title: "Preise und Bestellung",
        items: [
          { q: "Warum werden die Preise in Ringgit angezeigt?", a: "ECentra hat seinen Sitz in Malaysia und legt die Preise in MYR fest. Wir rechnen sie zum täglichen EZB-Referenzkurs in Euro um und nennen Datum und Kurs." },
          { q: "Kann ich ECentra-Mitglied werden?", a: "Ja, jede und jeder kann Mitglied werden. Wie es funktioniert, steht auf der Partnerseite; wir helfen Ihnen bei der Registrierung." },
          { q: "Kann ich direkt auf dieser Website kaufen?", a: "Noch nicht. Senden Sie eine Bestellanfrage; wir geben die Bestellung dann in einem kurzen Online-Gespräch gemeinsam mit Ihnen bei ECentra auf." },
          { q: "Kann ich enerG+ zurückgeben?", a: "Aus hygienischen Gründen sind getragene Kleidungsstücke von der Rückgabe ausgeschlossen. Prüfen Sie daher vor der Bestellung die Größentabelle oder fragen Sie uns. Kommt ein Artikel fehlerhaft oder in falscher Größe oder Farbe an, melden Sie sich innerhalb von 7 Tagen nach Lieferung mit einem Foto, und wir organisieren über ECentra einen Ersatz." },
          { q: "Liefern Sie auch außerhalb Lettlands?", a: "Ja. Wir geben Bestellungen für Kundinnen und Kunden in der gesamten EU auf. Lieferzeit und -kosten bestätigen wir mit Ihrer Bestellung." },
        ],
      },
    ],
  },
  order: {
    meta: {
      title: "enerG+ Graphen-Kleidung kaufen: Deutschland und EU",
      description:
        "Bestellen Sie enerG+ Graphen-Socken, Leggings und Shirts über Nordora Vital: kurzes persönliches Gespräch, Preise in Euro, Lieferung in die EU. Zahlung erst nach Zusage.",
    },
    eyebrow: "Bestellen",
    title: "Fragen Sie Ihre Bestellung an.",
    lead: "Wir verkaufen nicht über einen Onlineshop. Sagen Sie uns, was Sie möchten; wir melden uns und geben Ihre Bestellung in einem kurzen Online-Gespräch gemeinsam mit Ihnen bei ECentra auf. Es wird nichts berechnet, bevor Sie bestätigen.",
    steps: [
      { title: "1. Anfrage senden", body: "Produkte, Farben, Größen und Ihre Kontaktdaten." },
      { title: "2. Wir vereinbaren ein kurzes Gespräch", body: "Meist innerhalb eines Werktags, zu einer Zeit, die Ihnen passt." },
      { title: "3. Wir bestellen gemeinsam", body: "Im Gespräch klären wir Größen, Endpreis in Euro und Lieferung und geben Ihre Bestellung auf. Sie zahlen erst, wenn alles passt." },
      { title: "4. Lieferung zu Ihnen", body: "Wir verfolgen die Sendung und bleiben Ihr Ansprechpartner für Fragen." },
    ],
    pricesTitle: "Preise",
    pricesLead: "Listenpreise von ECentra in Malaysischen Ringgit, mit dem Gegenwert in Euro zum heutigen EZB-Kurs.",
    packageOffer: {
      eyebrow: "Bester Wert",
      title: "Das enerG+ Performance-Wear-Paket",
      lead: "Alles, um enerG+ von morgens bis abends zu tragen: zwei Power Shirts, zwei Power Pants und drei Paar Power Socks Plus, die Socken gratis dazu.",
      items: ["2 × Power Shirt, in Ihren Wunschfarben", "2 × Power Pants", "3 Paar Power Socks Plus, gratis"],
      why: "Mit je zwei Teilen ist immer eines bereit, während das andere in der Wäsche ist, und Sie genießen enerG+ jeden Tag und jede Nacht. Dabei zahlen Sie rund 30 % weniger als für dieselben Teile einzeln.",
      priceLabel: "Paketpreis",
      singles: "Einzeln gekauft: {amount}",
      save: "Sie sparen {amount}, rund {pct} %.",
      registration: "Ihre Registrierung bei ECentra ist im Paket enthalten. Wir richten sie im Gespräch persönlich mit Ihnen ein.",
      cta: "Paket wählen",
    },
    form: {
      title: "Bestellanfrage",
      itemsTitle: "Ihre Artikel",
      product: "Produkt",
      colour: "Farbe",
      size: "Größe",
      quantity: "Menge",
      addItem: "Weiteren Artikel hinzufügen",
      removeItem: "Artikel entfernen",
      choose: "Bitte wählen…",
      bundle: "2er-Set",
      memberStatus: "ECentra-Mitgliedschaft",
      memberOptions: {
        none: "Kein Mitglied",
        member: "Ich bin bereits ECentra-Mitglied",
        join: "Ich interessiere mich für eine Mitgliedschaft",
      },
      memberId: "Mitgliedsnummer (falls vorhanden)",
      address: "Lieferadresse",
      addressHelp: "Wir verwenden sie nur für diese Bestellung.",
      summary: "Geschätzte Gesamtsumme",
      estimate: "Unverbindlich, zum heutigen EZB-Kurs, ohne Versand. Den Endpreis bestätigen wir, wenn wir gemeinsam bestellen.",
      sizeUnsure: "Unsicher, bitte beraten",
      sizeUnsureValue: "unsicher",
      sizeGuide: "Größentabelle",
      memberToggle: "Schon ECentra-Mitglied oder neugierig auf die Mitgliedschaft?",
      package: {
        title: "Performance-Wear-Paket",
        summary: "2 Power Shirts · 2 Power Pants · 3 Paar Power Socks Plus gratis",
        add: "Performance-Wear-Paket hinzufügen",
        remove: "Paket entfernen",
        shirtColours: "Shirt-Farben",
        shirtSize: "Shirt-Größe",
        pantsSize: "Hosen-Größe",
        socksSize: "Socken-Größe",
        socksColour: "Socken-Farbe",
        error: "Bitte wählen Sie die Größen für Shirts, Hosen und Socken Ihres Pakets.",
      },
      firstName: "Vorname",
      lastName: "Nachname",
      email: "E-Mail",
      phone: "Telefon (optional)",
      country: "Land",
      addressFields,
      message: "Sonst noch etwas? (optional)",
      messagePlaceholder: "Fragen zu Größen, Liefertermin, Geschenkverpackung…",
      consent: "Ich bin einverstanden, dass Nordora Vital meine Daten zur Bearbeitung dieser Bestellanfrage verwendet und mich dazu kontaktiert.",
      privacyLink: "Datenschutzerklärung",
      submit: "Bestellanfrage senden",
      sending: "Wird gesendet…",
      successTitle: "Vielen Dank, Ihre Anfrage ist bei uns eingegangen.",
      successBody: "Wir melden uns, meist innerhalb eines Werktags, um ein kurzes Online-Gespräch zu vereinbaren. Darin geben wir Ihre Bestellung gemeinsam auf. Es wird nichts bestellt oder berechnet, bevor Sie zustimmen.",
      errorBody: "Ihre Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie uns an info@nordoravital.com.",
      required: "Pflichtfeld",
      errors: {
        firstName: "Bitte geben Sie Ihren Vornamen ein.",
        lastName: "Bitte geben Sie Ihren Nachnamen ein.",
        email: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
        ...addressErrors,
        consent: "Bitte bestätigen Sie, damit wir Ihre Anfrage bearbeiten können.",
        items: "Bitte wählen Sie für jeden Artikel Produkt, Farbe und Größe.",
      },
    },
    afterTitle: "Gut zu wissen",
    after: [
      "Bevor etwas bestellt wird, gehen wir Ihre Bestellung in einem kurzen Online-Gespräch gemeinsam durch.",
      "Getragene Kleidungsstücke sind aus hygienischen Gründen von der Rückgabe ausgeschlossen; fragen Sie uns vorher zur Größe.",
      "Nordora Vital SIA ist ein unabhängiges ECentra-Mitglied. enerG+ ist eine Marke von ECentra.",
    ],
    sellerNote: "Verkäufer und Bestellabwicklung: Nordora Vital SIA, Ādaži, Lettland.",
  },
  membership: {
    about: { title: "Über ECentra", lead: "enerG+ wird von ECentra Sdn Bhd entwickelt und vertrieben, einem malaysischen Unternehmen, gegründet am 1. Juni 2024. Nordora Vital ist ein unabhängiger ECentra-Partner in Europa.", facts: [{"label": "Gegründet", "value": "1. Juni 2024"}, {"label": "Hauptsitz", "value": "Kuala Lumpur, Malaysia"}, {"label": "CEO", "value": "Marcus Saw"}, {"label": "Büros", "value": "Singapur und Jakarta"}, {"label": "Hergestellt in", "value": "Taiwan"}] },
    meta: {
      title: "enerG+ weiterempfehlen und damit verdienen: Partner werden",
      description:
        "Sie lieben, wie sich enerG+ anfühlt? Werden Sie über Nordora Vital ECentra-Partner, empfehlen Sie es Freunden, Familie und Kunden und verdienen Sie damit.",
    },
    eyebrow: "Partner werden",
    title: "Teilen Sie die Freude an enerG+.",
    lead: "Sie lieben, wie sich enerG+ anfühlt? Empfehlen Sie es Freunden, Familie und Kunden weiter und verdienen Sie als ECentra-Partner damit. Wir registrieren Sie persönlich und helfen Ihnen beim Start.",
    cta: "Mehr erfahren",
    howTitle: "So funktioniert es",
    how: [
      { title: "Wir registrieren Sie", body: "Persönlich bei ECentra, mit Nordora Vital als Ihrem Sponsor." },
      { title: "Wir bleiben Ihr Kontakt", body: "Fragen, erste Bestellungen, der Einstieg: eine feste Ansprechperson, in Ihrer Sprache." },
      { title: "Sie teilen, was Ihnen Freude macht", body: "Erzählen Sie den Menschen um Sie herum von der Kleidung, die Sie lieben, ganz in Ihrem Tempo." },
    ],
    askTitle: "Mehr erfahren",
    askLead: "Schicken Sie uns ein paar Angaben, und wir melden uns für ein entspanntes, unverbindliches Gespräch.",
    form: {
      title: "Anfrage zur Partnerschaft",
      interest: "Ich möchte",
      interestOptions: {
        prices: "enerG+ mit Freunden und Familie teilen",
        business: "es auch meinen Kunden empfehlen",
        unsure: "erst einmal mehr erfahren",
      },
      sponsorNote: "Nordora Vital SIA wird bei ECentra als Ihr Sponsor eingetragen.",
      address: "Ihre Adresse",
      addressHelp: "Wir benötigen sie für Ihre Registrierung bei ECentra.",
      birthYear: "Geburtsjahr (optional)",
      birthYearHelp: "ECentra registriert nur Volljährige.",
      languagesLabel: "Bevorzugte Sprache für unser Gespräch",
      firstName: "Vorname",
      lastName: "Nachname",
      email: "E-Mail",
      phone: "Telefon",
      country: "Land",
      addressFields,
      message: "Fragen oder Anmerkungen (optional)",
      messagePlaceholder: "",
      consent: "Ich bin einverstanden, dass Nordora Vital meine Daten verwendet, um mich zur Partnerschaft bei ECentra zu kontaktieren.",
      privacyLink: "Datenschutzerklärung",
      submit: "Mehr erfahren",
      sending: "Wird gesendet…",
      successTitle: "Vielen Dank, wir melden uns.",
      successBody: "Wir melden uns innerhalb von ein bis zwei Werktagen und erzählen Ihnen mehr. Ohne Ihre Zustimmung erfolgt keine Registrierung.",
      errorBody: "Ihre Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie uns an info@nordoravital.com.",
      required: "Pflichtfeld",
      errors: {
        firstName: "Bitte geben Sie Ihren Vornamen ein.",
        lastName: "Bitte geben Sie Ihren Nachnamen ein.",
        email: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
        ...addressErrors,
        consent: "Bitte bestätigen Sie, damit wir Sie kontaktieren können.",
        items: "",
      },
    },
    note: "Nordora Vital SIA ist ein unabhängiges ECentra-Mitglied. Was Sie verdienen, hängt davon ab, wie viel Sie selbst weiterempfehlen, und ist nicht garantiert. Sie können innerhalb von 10 Werktagen nach der Registrierung kündigen.",
  },
  journal: {
    meta: {
      title: "Journal: Graphen-Kleidung, Ferninfrarot, Wohlbefinden",
      description:
        "Verständliche Ratgeber zu Graphen-Kleidung, Ferninfrarot-Textilien, Terahertz, Schlaf, Reisen und aktivem Leben, von Nordora Vital, enerG+ in Europa.",
    },
    eyebrow: "Journal",
    title: "Klare Antworten zu Wellness-Kleidung.",
    lead: "Graphen-Kleidung ist neu, und es gibt kaum verständliche Informationen dazu. Diese Ratgeber erklären die Materialien, die Wissenschaft und den Alltag – ehrlich.",
    minutes: "Min. Lesezeit",
    published: "Veröffentlicht",
    updated: "Aktualisiert",
    sources: "Quellen",
    keyTakeaways: "Das Wichtigste in Kürze",
    related: "Weiterlesen",
    backToJournal: "Alle Artikel",
    productsTitle: "Aus der enerG+ Kollektion",
  },
};
