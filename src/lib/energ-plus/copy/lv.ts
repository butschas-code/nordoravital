import type { AddressFieldsCopy, EnergCopy, FormCommonCopy } from "./types";

const addressFields: AddressFieldsCopy = {
  street: "Iela",
  houseNumber: "Mājas nr.",
  line2: "Dzīvoklis, stāvs u. c. (neobligāti)",
  postalCode: "Pasta indekss",
  zip: "ZIP kods",
  optional: "(neobligāti)",
  city: "Pilsēta",
  state: "Štats",
  choose: "Izvēlieties…",
};

const addressErrors: Pick<FormCommonCopy["errors"], "country" | "street" | "houseNumber" | "postalCode" | "zip" | "city" | "state"> = {
  country: "Lūdzu, izvēlieties savu valsti.",
  street: "Lūdzu, norādiet ielu.",
  houseNumber: "Lūdzu, norādiet mājas numuru.",
  postalCode: "Lūdzu, norādiet derīgu pasta indeksu.",
  zip: "Lūdzu, norādiet derīgu ZIP kodu.",
  city: "Lūdzu, norādiet pilsētu.",
  state: "Lūdzu, izvēlieties štatu.",
};

const careList = [
  "Mazgājiet ar rokām vai veļasmašīnā saudzīgā režīmā aukstā ūdenī ar maigu mazgāšanas līdzekli.",
  "Nelietojiet veļas mīkstinātāju un balinātāju: tie pārklāj šķiedras.",
  "Ilgstoši nemērcējiet.",
  "Žāvējiet izklātu vai pakārtu ēnā, sargājot no tiešiem saules stariem.",
  "Nežāvējiet veļas žāvētājā, nenododiet ķīmiskajā tīrītavā, negludiniet.",
];

export const lv: EnergCopy = {
  brandLine: "Labsajūtas apģērbs ar grafēnu. Radīts, lai turētu līdzi jums.",
  nav: {
    label: "enerG+ navigācija",
    overview: "Pārskats",
    products: "Produkti",
    technology: "Tehnoloģija",
    howToWear: "Kā valkāt",
    sizes: "Izmēru tabula",
    faq: "BUJ",
    order: "Pasūtīt",
    membership: "Kļūt par partneri",
    journal: "Raksti",
  },
  breadcrumbHome: "Nordora Vital",
  colours: {
    black: "Melna",
    grey: "Pelēka",
    "graphite-black": "Grafīta melna",
    "celadon-green": "Seladona zaļa",
  },
  ui: {
    explore: "Apskatīt",
    viewProduct: "Skatīt produktu",
    orderCta: "Pieteikt pasūtījumu",
    orderThis: "Pasūtīt šo",
    memberCta: "Kļūt par partneri",
    readMore: "Lasīt vairāk",
    composition: "Audums",
    colours: "Krāsas",
    sizes: "Izmēri",
    discs: "Terahercu ielāpi",
    origin: "Ražots",
    infused: "ar grafēnu šķiedrā",
    madeFor: "Radīts",
    builtIn: "Kas iestrādāts",
    howItFeels: "Sajūta",
    wearing: "Valkāšana",
    care: "Kopšana",
    sizeGuide: "Izmēru tabula",
    questions: "Jautājumi",
    related: "Papildiniet komplektu",
    illustrative: "Dzīvesstila attēliem ir ilustratīva nozīme.",
    onThisPage: "Šajā lapā",
    inShort: "Īsumā",
    noPayment: "Tagad nekas nav jāmaksā. Mēs sazināsimies, parasti vienas darba dienas laikā, un īsā tiešsaistes sarunā kopā noformēsim jūsu pasūtījumu.",
    notSure: "Nezinu",
  },
  price: {
    retail: "Mazumtirdzniecības cena",
    member: "Biedra cena",
    from: "no",
    bundle: "Komplekts pa {qty}",
    approx: "aptuveni",
    converted: "{myr} pēc ECB kursa {date}",
    note: "ECentra cenas nosaka Malaizijas ringitos (MYR). Summas eiro ir pārrēķinātas pēc Eiropas Centrālās bankas {date} atsauces kursa (1 MYR = {rate} EUR) un ir orientējošas. Maksājamo summu apstiprinām kopā ar pasūtījumu, un tā var nedaudz atšķirties atkarībā no attiecīgās dienas valūtas kursa.",
    fallbackNote: "ECentra cenas nosaka Malaizijas ringitos (MYR). Summas eiro aprēķinātas pēc pēdējā pieejamā Eiropas Centrālās bankas atsauces kursa ({date}, 1 MYR = {rate} EUR) un ir orientējošas. Maksājamo summu apstiprinām kopā ar pasūtījumu.",
    vatNote: "Piegādes izmaksas un iespējamos ievedmuitas maksājumus apstiprinām pirms apmaksas.",
  },
  disclaimer:
    "enerG+ ir labsajūtas apģērbs, nevis medicīniska ierīce. Tas nav paredzēts nevienas slimības diagnosticēšanai, ārstēšanai, izārstēšanai vai profilaksei. Ja jums ir veselības problēmas, konsultējieties ar ārstu.",
  /** Alt texts for the wide landscape photographs used in parallax bands. */
  sceneAlts: {
    "coastMorning": "Pāris maigā rīta gaismā iet blakus pa Baltijas jūras pludmali",
    "sleep": "Sieviete mostas un staipās gaišā, baltā guļamistabā",
    "airport": "Vīrietis ar rokas bagāžu mierīgi iet cauri lidostai",
    "kitchenDance": "Pāris dejo zeķēs saulainā virtuvē",
    "greenhouse": "Sieviete smejas starp augiem gaismas pilnā siltumnīcā",
    "forestFriends": "Trīs draugi kopā dodas pārgājienā pa rudens mežu",
    "lakeStretch": "Sieviete saullēktā uz laipas pie ezera plaši izpleš rokas",
    "riverBike": "Vīrietis svaigā rītā brauc ar velosipēdu gar Daugavas krastu Rīgā"
  },
  hygiene: "Higiēnas apsvērumu dēļ valkātus apģērbus atpakaļ nepieņemam. Par bojātām vai nepareizām precēm ziņojiet 7 dienu laikā pēc piegādes.",
  careList,
  hub: {
    launch: { badge: "Jaunums Eiropā un ASV", title: "Tikko ieradies no Āzijas. Esiet starp pirmajiem, kas to valkā.", lead: "enerG+ jau ir iekarojis daudzus Malaizijā, Singapūrā un Indonēzijā. Tagad tas pirmo reizi nonāk Eiropā un ASV, un Nordora Vital ir viena no pašām pirmajām vietām, kur to var iegādāties.",
      points: [{"title": "Agrā pieeja", "body": "Esiet starp pirmajiem Eiropā un ASV, kas valkā enerG+, pirms tas ir pieejams visur."}, {"title": "Strauja izaugsme Āzijā", "body": "Mazāk nekā divos gados ECentra atvēra birojus Singapūrā un Džakartā, lai apmierinātu pieprasījumu."}, {"title": "Personīgi jau no sākuma", "body": "Kā viens no pirmajiem partneriem ārpus Āzijas mēs pasūtām kopā ar jums un palīdzam atrast īsto izmēru."}],
      cta: "Esiet starp pirmajiem" },
    meta: {
      title: "enerG+ grafēna apģērbs: zeķes, legingi un krekls",
      description:
        "ECentra labsajūtas apģērbs ar grafēnu un terahercu ielāpiem: enerģija, vieglums un svaigums visu dienu. Zeķes, legingi un krekls ar piegādi Latvijā un visā ES.",
    },
    eyebrow: "enerG+ no ECentra · Eiropā caur Nordora Vital",
    title: "Audums, kas strādā kopā ar jums.",
    lead: "Labsajūtas apģērbs ar grafēnu dzijā, radīts labai sajūtai visas dienas garumā. Zeķes, legingi un krekls, kas saglabā jūsu pašu siltumu, elpo līdzi un kuros iestrādāti terahercu ielāpi – no pirmās rīta kafijas līdz vakara pēdējai lappusei.",
    primaryCta: "Apskatīt klāstu",
    secondaryCta: "Pieteikt pasūtījumu",
    activeTitle: "Vairāk nekā labs krekls un zeķu pāris",
    activeLead:
      "Lielākā daļa apģērbu vienkārši atrodas uz ādas. enerG+ ir izgatavots no aktīva auduma: grafēns ir iestrādāts pašā dzijā, tāpēc tekstils visu dienu piedalās tajā, kā apģērbs jūtas.",
    activePoints: [
      {
        "title": "Vairāk enerģijas jau no rīta",
        "body": "Rīta pastaiga šķiet vieglāka. Zeķes ir mīkstas, atsperīgas un elpojošas, un jūs vienkārši ejat tālāk.",
        "cta": "Atklājiet Power Socks Plus",
        "product": "power-socks-plus"
      },
      {
        "title": "Pleci, kas atslābst",
        "body": "Gara diena pie galda? Divi mīksti terahercu ielāpi atrodas tieši pie pleciem, zem apkakles. Daudzi saka, ka kakls un pleci jūtas brīvi un viegli.",
        "cta": "Atklājiet Power Shirt",
        "product": "power-shirt"
      },
      {
        "title": "Vieglas kājas pat pēc gara lidojuma",
        "body": "Zīdaini, atbalstoši legingi ar grafēna zonām un diviem ielāpiem muguras lejasdaļā. Izkāpiet no lidmašīnas ar vieglu sajūtu kājās.",
        "cta": "Atklājiet Power Pants",
        "product": "power-pants"
      },
      {
        "title": "Guliet tajā. Mostieties atsvaidzināti.",
        "body": "Mīksts un nespiežošs, radīts valkāšanai visu nakti. Patīkams, vienmērīgs siltums no jūsu paša ķermeņa un svaigs rīta sākums.",
        "cta": "Atrodiet savas Power Socks Plus",
        "product": "power-socks-plus"
      },
      {
        "title": "Svaigums no sporta zāles līdz pēdējam vilcienam",
        "body": "Antibakteriāls, smakām noturīgs audums ar zīdaini vēsu pieskārienu. Tas elpo kustībā un paliek svaigs mierā.",
        "cta": "Atklājiet Power Shirt",
        "product": "power-shirt"
      },
      {
        "title": "Terahercu ielāpi tieši tur, kur vajag",
        "body": "Mazi, mīksti terahercu ielāpi atrodas tieši tur, kur vēlaties justies vislabāk: pie pleciem zem apkakles, muguras lejasdaļā legingos un zem pēdas zeķēs. Terahercs ir maiga, neredzama josla starp infrasarkano starojumu un mikroviļņiem. Kopā ar grafēna audumu tas padara enerG+ par ko vairāk nekā siltu slāni. Lielākā daļa vienkārši pamana, ka jūtas vieglāk, brīvāk un enerģiskāk.",
        "cta": "Kā darbojas tehnoloģija",
        "product": "technology"
      }
    ],
    rangeTitle: "Klāsts",
    rangeLead: "Trīs apģērbi, kas labi kalpo atsevišķi un vēl labāk – kopā.",
    dayTitle: "Diena ar enerG+",
    dayLead: "Radīts, lai valkātu, nevis glabātu īpašiem gadījumiem.",
    day: [
      {
        "time": "07:00",
        "title": "Rīts",
        "body": "Zeķes kājās pirms pirmās kafijas. Svaigs, viegls dienas sākums."
      },
      {
        "time": "09:00",
        "title": "Darbs",
        "body": "Galds, sapulces, diena kājās: pleci jūtas atslābināti, un piegriezums paliek ērts stundām ilgi."
      },
      {
        "time": "13:00",
        "title": "Ceļojums",
        "body": "Gari lidojumi un braucieni: kurpes nost, zeķes un legingi kājās, un, ierodoties, kājas jūtas vieglas."
      },
      {
        "time": "18:00",
        "title": "Kustība",
        "body": "Pastaiga gar jūru, sporta zāle, jogas paklājiņš. Krekls un legingi elpo un kustas līdzi."
      },
      {
        "time": "22:00",
        "title": "Vakars",
        "body": "Pietiekami mīksti, lai paliktu kājās. Daudzi zeķes valkā arī naktī un mostas atpūtušies."
      }
    ],
    techTitle: "Ko grafēns dara audumā",
    techBody:
      "Parasts silts apģērbs tikai izolē. Grafēna dzija uzņem jūsu ķermeņa siltumu un atdod to atpakaļ ādai kā tālo infrasarkano starojumu, un mīksti terahercu ielāpi atrodas pie pleciem, muguras lejasdaļā vai pēdā. Šeit ir zinātne – saprotami un ar avotiem.",
    techCta: "Kā darbojas tehnoloģija",
    trustTitle: "Kāpēc pirkt caur Nordora Vital",
    trust: [
      { title: "Personīgas konsultācijas", body: "Izmēri, krāsas un ko valkāt kad: atbildam latviski, angliski, vāciski un turciski." },
      { title: "Skaidras cenas", body: "ECentra cenas, pārrēķinātas eiro pēc ECB kursa, bez slēptiem uzcenojumiem." },
      { title: "Godīga informācija", body: "Mēs pastāstām, ko audums dara un ko nevaram solīt. Bez brīnumainiem apgalvojumiem." },
    ],
    orderTitle: "Kā notiek pasūtīšana",
    orderBody:
      "Mums nav interneta veikala. Nosūtiet pasūtījuma pieteikumu ar izmēriem un krāsām; mēs sazināsimies, lai vienotos par īsu tiešsaistes sarunu, un kopā ar jums veiksim pasūtījumu ECentra.",
    faqTitle: "Īsas atbildes",
    faq: [
      {
        q: "Kas ir enerG+?",
        a: "enerG+ ir Malaizijas uzņēmuma ECentra labsajūtas apģērbu līnija: zeķes, legingi un T-krekls, adīti no dzijas ar grafēnu un aprīkoti ar nelieliem terahercu ielāpiem. Nordora Vital Latvijā ir neatkarīgs ECentra biedrs: mēs jums palīdzam izvēlēties un noformējam pasūtījumu ECentra jūsu vārdā, jebkurā ES valstī.",
      },
      {
        q: "Vai enerG+ ir medicīnisks produkts?",
        a: "Nē. enerG+ ir apģērbs. Tas radīts komfortam, siltumam un aktīvai ikdienai, un tas nav paredzēts nevienas slimības diagnosticēšanai, ārstēšanai vai profilaksei.",
      },
      {
        q: "Kā pasūtīt?",
        a: "Aizpildiet pasūtījuma pieteikumu, norādot vēlamos produktus, izmērus un krāsas. Pēc tam mēs sazināsimies un īsā tiešsaistes sarunā kopā ar jums noformēsim pasūtījumu. Galīgo cenu redzēsiet pirms apmaksas.",
      },
      {
        q: "Kāpēc cenas ir Malaizijas ringitos?",
        a: "ECentra atrodas Kualalumpurā un cenas nosaka ringitos. Mēs norādām ekvivalentu eiro pēc aktuālā Eiropas Centrālās bankas kursa, lai jūs vienmēr zinātu, ko sagaidīt.",
      },
      {
        "q": "Kā enerG+ jūtas valkājot?",
        "a": "Viegli, zīdaini un svaigi. Daudzi valkātāji saka, ka jūtas enerģiskāki, Power Shirt pleci jūtas atslābināti, Power Pants un zeķēs kājas jūtas vieglas, un naktis šķiet atpūtinošākas. Pieredze ir individuāla; enerG+ ir apģērbs, nevis medicīnisks līdzeklis."
      }
    ],
    journalTitle: "No rakstu sadaļas",
    journalLead: "Saprotami ceļveži par grafēna apģērbu, tālo infrasarkano starojumu, terahercu tehnoloģiju, miegu, ceļošanu un aktīvu dzīvi.",
    heroAlt: "Pāris zelta stundā žirgti iet gar Baltijas jūras krastu enerG+ Power Shirt kreklos un Power Pants legingos",
    eveningAlt: "Pāris vakarā atpūšas uz dīvāna enerG+ zeķēs",
    parkAlt: "Pāris raiti iet pa rudenīgu parku Rīgā enerG+ apģērbā",
  },
  products: {
    "power-socks-plus": {
      name: "Power Socks Plus",
      tagline: "Viegli soļi un svaigas pēdas no rīta līdz naktij.",
      answer: "enerG+ Power Socks Plus ir ECentra grafēna zeķes (80 % neilons, 20 % LYCRA®) ar plānu terahercu ielāpu pēdā un antibakteriālu, smakām noturīgu apdari. Radītas valkāšanai dienu un nakti – pēdas tajās jūtas vieglas, svaigas un patīkami siltas. Melnas vai pelēkas, izmēri M–XL; ES pieejamas caur Nordora Vital.",
      summary: "Zeķes ar grafēnu, terahercu ielāpu pēdā un antibakteriālu apdari.",
      meta: {
        title: "Grafēna zeķes ar terahercu ielāpu | enerG+ Power Socks",
        description:
          "enerG+ Power Socks Plus: grafēna zeķes ar LYCRA® un terahercu ielāpu pēdā. Viegli soļi un svaigas pēdas dienu un nakti. Izmēri M–XL, piegāde Latvijā un visā ES.",
      },
      intro: [
        "Apģērbs, ar ko sāk lielākā daļa, – un ko pēc tam negrib novilkt. Power Socks Plus ir adītas no neilona un LYCRA® dzijas ar grafēnu, kas saglabā jūsu pēdu izdalīto siltumu un vienmērīgi to izkliedē.",
        "Zem katras pēdas ir neliels terahercu ielāps. Antibakteriāla apdare palīdz zeķēm saglabāt svaigumu garās dienās, lidojumos un naktīs.",
      ],
      moments: [
        {
          "title": "Visu dienu, katru dienu",
          "body": "No pirmās kafijas līdz pēdējai darīšanai: viegli, atsperīgi soļi un pēdas, kas jūtas svaigas."
        },
        {
          "title": "Garas dienas kājās",
          "body": "Veikals, slimnīcas gaitenis, klase: cieši pieguļošs, atbalstošs adījums, kas paliek ērts."
        },
        {
          "title": "Lidojumi un gari braucieni",
          "body": "Kurpes nost, zeķes kājās. Ierodieties ar pēdām un kājām, kas jūtas vieglas."
        },
        {
          "title": "Atpūtas pilna nakts",
          "body": "Pietiekami mīkstas un nespiežošas, lai tajās gulētu. Mostieties atsvaidzināti."
        }
      ],
      features: [
        { title: "Dzija ar grafēnu", body: "80% neilona, 20% LYCRA®, ar šķiedrā iestrādātu grafēnu: tas absorbē un atpakaļ izstaro jūsu ķermeņa tālo infrasarkano siltumu." },
        { title: "Terahercu ielāps zem pēdas", body: "Katras zeķes pēdā ir iestrādāts neliels ielāps." },
        { title: "Antibakteriāla apdare", body: "Palīdz zeķēm saglabāt svaigumu ilgstošas valkāšanas laikā." },
        { title: "Piegulošas un elastīgas", body: "LYCRA® nodrošina ciešu piegulumu bez spiešanas – no pirkstiem līdz ikru vidum." },
      ],
      feel: [
        "Vieglas",
        "Svaigas",
        "Pieguļošas",
        "Elpojošas",
        "Mājīgas"
      ],
      wear: [
        "Uzvelciet no rīta un valkājiet visu dienu.",
        "Var valkāt arī naktī, ja jums patīk siltas pēdas gultā.",
        "Mazgājiet pēc katras valkāšanas dienas – skatiet kopšanu zemāk.",
      ],
      imageAlts: [
        "Sieviete gaišā virtuvē gatavo tēju, kājās melnas enerG+ Power Socks Plus zeķes",
        "Vīrietis garā lidojumā lasa ar novilktām kurpēm un paceltām kājām, kājās melnas enerG+ zeķes",
        "Tuvplāns ar pēdām melnās enerG+ zeķēs, pēdā redzams terahercu ielāps",
        "Vīrietis mājās strādā pie rakstāmgalda melnās enerG+ zeķēs, pēdā redzams ielāps",
        "ECentra produkta foto: enerG+ Power Sock Plus zeķe ar ielāpu pēdā",
      ],
      packAlt: "enerG+ Power Socks Plus iepakojums",
      faq: [
        { q: "Kāds izmērs man vajadzīgs?", a: "M atbilst UK 4–7 (pēdas garums 23–27 cm), L – UK 7–11 (26–30 cm), XL – UK 10–13 (28–31 cm). Ja esat starp izmēriem, izvēlieties pēc pēdas garuma." },
        { q: "Vai zeķēs var gulēt?", a: "Jā. Tās ir mīkstas un nespiež, un ECentra valkāšanu naktī min kā vienu no ieteiktajiem lietojumiem." },
        { q: "Vai tās ir kompresijas zeķes?", a: "Nē. Tās cieši pieguļ un dod atbalsta sajūtu, taču nav medicīniskās kompresijas zeķes ar pakāpenisku spiedienu." },
        { q: "Vai tās var mazgāt veļasmašīnā?", a: "Jā, saudzīgā režīmā aukstā ūdenī ar maigu mazgāšanas līdzekli. Nelietojiet veļas mīkstinātāju un žāvētāju." },
      ],
    },
    "power-pants": {
      name: "Power Pants",
      tagline: "Zīdaini, vēsi un atbalstoši. Kājas, kas visu dienu jūtas vieglas.",
      answer: "enerG+ Power Pants ir ECentra garie grafēna legingi no Silky Cool auduma (75 % neilons, 25 % elastāns) ar pastiprinātām grafēna zonām pie ceļiem un sēžas un diviem terahercu ielāpiem jostasvietā aizmugurē. Cieši pieguļošs, atbalstošs piegriezums ļauj kājām justies vieglām un svaigām darbā, treniņos un ceļojumos. Melni, izmēri M–5XL.",
      summary: "Legingi ar grafēnu, pastiprinātām grafēna zonām pie ceļgaliem un sēžas daļā un diviem terahercu ielāpiem.",
      meta: {
        title: "Grafēna legingi ar terahercu ielāpiem | enerG+ Pants",
        description:
          "enerG+ Power Pants: zīdaini vēsi grafēna legingi ar pastiprinātām zonām un diviem terahercu ielāpiem. Kājas jūtas vieglas. Izmēri M–5XL, piegāde Latvijā un ES.",
      },
      intro: [
        "Power Pants ir pilna garuma legingi no ECentra „Silky Cool” auduma: 75% neilona un 25% elastāna ar grafēnu. Tie pieskārienā šķiet vēsi un gludi un cieši, formējoši pieguļ.",
        "Iekšpusē pastiprināts grafēna apdrukas slānis klāj ceļgalus un sēžas daļu – tur, kur kustaties visvairāk. Divi terahercu ielāpi atrodas jostasvietā aizmugurē.",
      ],
      moments: [
        {
          "title": "Visu dienu, katru dienu",
          "body": "Darbā, mājās, ceļā: kā otrā āda, lai kustētos brīvi un viegli."
        },
        {
          "title": "Pastaigas, joga un treniņi",
          "body": "Stiepjas līdzi katrai kustībai un paliek vietā, lai ķermenis justos brīvs un atslābināts."
        },
        {
          "title": "Ceļojumu dienas",
          "body": "Zem brīvām biksēm garā lidojumā vai braucienā. Ierodoties kājas jūtas vieglas."
        },
        {
          "title": "Vakari un naktis",
          "body": "Pietiekami zīdaini visam vakaram un ērti arī naktī. Mostieties atsvaidzināti."
        }
      ],
      features: [
        { title: "Silky Cool audums ar grafēnu", body: "Neilons un elastāns ar grafēnu: gluds, pieskārienā vēss un elpojošs." },
        { title: "Pastiprinātas grafēna zonas", body: "Šūnveida grafēna apdruka iekšpusē pie ceļgaliem un sēžas daļā." },
        { title: "Terahercu ielāpi", body: "Divi plāni ielāpi jostasvietā aizmugurē." },
        { title: "Formējošs piegriezums", body: "Augsta josta un stingra elastība gludam siluetam." },
      ],
      feel: [
        "Viegli",
        "Vēsi",
        "Zīdaini",
        "Atbalstoši",
        "Brīvai kustībai"
      ],
      wear: [
        "Izmēru izvēlieties pēc gurnu apkārtmēra; legingiem jāpieguļ cieši.",
        "Valkājiet atsevišķi vai kā pamatslāni.",
      ],
      imageAlts: [
        "Sieviete gaišā studijā izpilda zemu izklupienu melnos enerG+ Power Pants legingos",
        "Sieviete iet pa priežu meža taku melnos enerG+ Power Pants legingos",
        "Vīrietis salnā piekrastes rītā nūjo melnos enerG+ Power Pants legingos zem šortiem",
        "Melnās enerG+ Power Pants, salocītas uz galda; atlocītā josta rāda divus terahercu ielāpus iekšpusē aizmugurē",
      ],
      packAlt: "enerG+ Power Pants iepakojums",
      faq: [
        { q: "Kā pieguļ Power Pants?", a: "Cieši un formējoši. Izmēriet gurnus platākajā vietā un izvēlieties izmēru pēc gurnu tabulas (no M 88–95 cm līdz 5XL 141–150 cm)." },
        { q: "Vai tie ir tikai sievietēm?", a: "Nē. Piegriezums ir unisex; daudzi vīrieši tos valkā kā zeķubikses pastaigām, skriešanai vai ziemā zem biksēm." },
        { q: "Vai tie ir kompresijas legingi?", a: "Tie pieguļ stingri un formējoši, taču nav medicīniskās kompresijas apģērbs." },
      ],
    },
    "power-shirt": {
      name: "Power Shirt",
      tagline: "Atslābināti pleci, svaigums visu dienu, gatavs visam.",
      answer: "enerG+ Power Shirt ir ECentra grafēna T krekls no Silky Cool auduma (87 % neilons, 13 % elastāns) ar antibakteriālu grafēna šūnu oderi un diviem terahercu ielāpiem plecu punktos zem apkakles. Viegls, elpojošs un smakām noturīgs – svaigai sajūtai un atslābinātiem pleciem no treniņa līdz garai darba dienai. Graphite Black vai Celadon Green, S–3XL.",
      summary: "T-krekls ar grafēnu, antibakteriālu šūnveida oderi un diviem terahercu ielāpiem zem apkakles.",
      meta: {
        title: "Grafēna T krekls ar terahercu ielāpiem | enerG+ Shirt",
        description:
          "enerG+ Power Shirt: grafēna krekls ar antibakteriālu šūnu oderi un diviem terahercu ielāpiem zem apkakles atslābinātiem pleciem. Izmēri S–3XL, piegāde ES.",
      },
      intro: [
        "No ārpuses – tīrs, labi piegriezts T-krekls. Iekšpusē grafēna un antibakteriāla šūnveida odere klāj priekšpusi un muguras augšdaļu, bet plecu punktos tieši zem apkakles atrodas divi mīksti terahercu ielāpi.",
        "Audums ir ECentra Silky Cool adījums: 87% neilona un 13% elastāna ar grafēnu. Viegls, elastīgs un elpojošs – skriešanai, sporta zālei vai visai darba dienai.",
      ],
      moments: [
        {
          "title": "Visu dienu, katru dienu",
          "body": "Galds, dārzs, darīšanas: viegls krekls, pēc kura sniegsieties katru rītu. Pleci jūtas atslābināti."
        },
        {
          "title": "Skriešana, sporta zāle, treniņi",
          "body": "Viegls, elpojošs un ātri žūst. Stiepjas līdzi katrai kustībai."
        },
        {
          "title": "Ceļojumi un garas dienas",
          "body": "Svaigs un smakām noturīgs no pirmās sapulces līdz pēdējam vilcienam mājup."
        },
        {
          "title": "Atpūtas pilnas naktis",
          "body": "Pietiekami mīksts un gluds, lai tajā gulētu. Mostieties atsvaidzināti."
        }
      ],
      features: [
        { title: "Silky Cool audums ar grafēnu", body: "87% neilona un 13% elastāna ar grafēnu dzijā." },
        { title: "Šūnveida odere", body: "Pastiprināts grafēna un antibakteriāls pārklājums priekšpuses un muguras augšdaļas iekšpusē." },
        {"title": "Divi terahercu ielāpi pie pleciem", "body": "Iestrādāti iekšpusē plecu punktos zem apkakles. Daudzi saka, ka kakls un pleci jūtas brīvi un atslābināti."},
        { title: "Divas krāsas", body: "Graphite Black un Celadon Green ar nelielu ECentra zīmi uz krūtīm." },
      ],
      feel: [
        "Atslābināts",
        "Viegls",
        "Svaigs",
        "Elastīgs",
        "Elpojošs"
      ],
      wear: [
        "Krekliem ir britu (UK) izmēri, kas ir mazāki: izmēriet krūšu platumu un ņemiet vienu vai divus izmērus lielāku, īpaši vīriešiem.",
        "Valkājiet kā virsējo vai pamatslāni.",
        "Mazgājiet izgrieztu uz kreiso pusi saudzīgā režīmā, lai saudzētu oderi.",
      ],
      imageAlts: [
        "Vīrietis skrien pa piekrastes taku grafīta krāsas enerG+ Power Shirt kreklā",
        "Sieviete stiepjas uz terases pie ezera seladona zaļā enerG+ Power Shirt kreklā",
        "Vīrietis sporta zālē atpūšas starp sērijām grafīta krāsas enerG+ Power Shirt kreklā",
        "Sieviete brauc ar velosipēdu pa Vecrīgu seladona zaļā enerG+ Power Shirt kreklā",
        "Seladona enerG+ Power Shirt, izgriezts uz kreiso pusi: šūnveida grafēna odere un divi ielāpi zem apkakles",
        "ECentra produkta skati: Celadon Power Shirt ar šūnveida oderi un ielāpiem",
        "ECentra produkta skati: Graphite Black Power Shirt ar oderi un ielāpiem",
      ],
      packAlt: "enerG+ Power Shirt iepakojums",
      faq: [
        { q: "Kā pieguļ Power Shirt?", a: "Standarta, cieši pieguļošs sportisks piegriezums. S izmēram krūšu pusplatums ir 48 cm, 3XL – 58 cm. Pilnu tabulu skatiet izmēru tabulā." },
        { q: "Vai ielāpus var sajust?", a: "Tie ir mazi, mīksti un plakani, iekšpusē plecu punktos zem apkakles. Lielākā daļa cilvēku tos valkājot nepamana." },
        { q: "Vai odere neizmazgājas?", a: "Odere ir apģērba sastāvdaļa. Mazgājiet saudzīgi, aukstā ūdenī un bez mīkstinātāja, un tā saglabāsies." },
        { q: "Vai tas ir unisex?", a: "Jā, piegriezums der gan vīriešiem, gan sievietēm." },
      ],
    },
  },
  technology: {
    meta: {
      title: "Grafēns, tālais infrasarkanais un terahercs apģērbā",
      description:
        "Kā darbojas enerG+: grafēns dzijā atdod ķermeņa siltumu kā tālo infrasarkano starojumu, mīksti terahercu ielāpi un svaigs antibakteriāls audums – ar avotiem.",
    },
    eyebrow: "Tehnoloģija",
    title: "Aktīvs audums, izskaidrots bez skaļiem vārdiem.",
    lead: "enerG+ apvieno trīs lietas: dziju ar grafēnu, zīdaini vēsu adījumu un iestrādātus terahercu ielāpus. Šeit paskaidrojam, kas ir katra no tām, ko tā dara apģērbā un kur beidzas pierādījumi.",
    sections: [
      {
        "id": "graphene",
        "title": "Kas ir grafēns un ko tas dara audumā?",
        "answer": "Grafēns ir viens oglekļa atomu slānis šūnveida režģī: ārkārtīgi plāns, izturīgs, elastīgs un viens no labākajiem zināmajiem siltuma vadītājiem. enerG+ tas ir iestrādāts pašā dzijā, tāpēc tas ir auduma daļa, nevis pārklājums, kas izmazgājas.",
        "body": [
          "Grafēnu pirmo reizi izdalīja 2004. gadā Mančestras Universitātē; šis darbs 2010. gadā saņēma Nobela prēmiju fizikā. Kopš tā laika tas no laboratorijas nonācis akumulatoros, sporta inventārā un tekstilā.",
          "Apģērbā tas apvieno trīs lietas: ātri un vienmērīgi izkliedē siltumu, ķermeņa sasildīts izstaro tālā infrasarkanā starojuma enerģiju un palīdz audumam pretoties smaku izraisošām baktērijām, vienlaikus paliekot elpojošam."
        ]
      },
      {
        "id": "far-infrared",
        "title": "Kas ir tālais infrasarkanais starojums, un ar ko tas atšķiras no parasta silta apģērba?",
        "answer": "Tālais infrasarkanais starojums (FIR) ir infrasarkanā spektra garo viļņu daļa, aptuveni 3–1000 µm. Jūsu ķermenis šajā diapazonā nepārtraukti izstaro enerģiju, galvenokārt aptuveni 4–14 µm ar maksimumu ap 9–10 µm. Parasts silts sporta apģērbs tikai izolē: tas notur gaisa slāni. Audums ar grafēnu uzņem ķermeņa siltumu un atdod to atpakaļ ādai kā tālo infrasarkano starojumu.",
        "body": [
          "Tieši ar to enerG+ atšķiras no vienkārša silta pamatslāņa: tas ir aktīvs, izstarojošs tekstils, nevis tikai izolācija.",
          "Audums pats siltumu neražo, un tajā nav ne bateriju, ne vadu. Tas darbojas ar siltumu, ko jūsu ķermenis jau izdala, tāpēc valkātāji sajūtu raksturo kā maigu, vienmērīgu un dabisku, nevis karstu."
        ]
      },
      {
        "id": "terahertz",
        "title": "Kas ir terahercs, un kur atrodas ielāpi?",
        "answer": "Terahercu (THz) starojums ir josla starp mikroviļņiem un infrasarkano: 0,1–10 THz, ar viļņu garumu no aptuveni 30 µm līdz 3 mm. Tas nav jonizējošs un tiek izmantots lidostu ķermeņa skeneros, spektroskopijā materiālu noteikšanai un nākotnes 6G tīklu pētījumos.",
        "body": [
          "Terahercu ielāpi enerG+ ir plāni, mīksti, apdrukāti plāksteri, kas plakaniski iestrādāti apģērbā noteiktās vietās: divi Power Shirt plecu punktos zem apkakles, divi Power Pants jostasvietā aizmugurē un viens katras Power Socks Plus zeķes pēdā.",
          "Terahercu zinātne ir jauna un aktīva pētniecības joma. ECentra ielāpus veido ikdienas labsajūtas atbalstam; mēs aprakstām, kas tie ir un kur atrodas, un nesaistām tos ar veselības solījumiem."
        ]
      },
      {
        "id": "warmth-and-movement",
        "title": "Kā enerG+ jūtas ikdienā",
        "answer": "Valkātāji enerG+ raksturo pēc sajūtām: vairāk enerģijas dienā, atslābināts kakls un pleci, vieglas kājas pēc garām stundām, naktis, kas šķiet atpūtinošākas, un audums, kas paliek svaigs. Tā ir personīga komforta un labsajūtas pieredze, nevis medicīniska iedarbība.",
        "body": [
          "Komforts ir tas, kas cilvēkus notur kustībā. Audums, kas elpo, paliek svaigs un nespiež, ļauj vieglāk noiet vēl vienu kilometru, izbaudīt garu lidojumu vai labi izgulēties.",
          "enerG+ ir apģērbs. Mēs aprakstām, kā tas jūtas un kas tajā iestrādāts; pieredze katram ir atšķirīga."
        ]
      }
    ],
    research: {
      "title": "Ko pētījumi saka par tālo infrasarkano starojumu",
      "lead": "Zinātnieki tālo infrasarkano starojumu un ķermeni pēta jau gadu desmitiem. Turpmāk minētie pētījumi attiecas uz tālo infrasarkano starojumu un šāda veida tekstilu kopumā, nevis uz enerG+, un rezultāti ir agrīni un neviennozīmīgi.",
      "items": [
        {
          "title": "Termiskā un netermiskā iedarbība",
          "body": "Vatansevera un Hamblina 2012. gada pārskats apkopo laboratorijas un klīniskos pētījumus par tālo infrasarkano starojumu, aprakstot gan maigu sasilšanu, gan efektus, kurus, pēc pētnieku domām, var neizskaidrot tikai siltums."
        },
        {
          "title": "Ādas asins plūsma un mikrocirkulācija",
          "body": "Pētnieki mērījuši ādas asins plūsmu tālā infrasarkanā starojuma ietekmē, piemēram, 1987. gada pētījumā uz apakšdelma (Ise u. c.), un dzīvnieku pētījumos (Yu u. c., 2006) aplūkota ādas mikrocirkulācija un slāpekļa oksīda signāli."
        },
        {
          "title": "Tālā infrasarkanā starojuma tekstils",
          "body": "Vairākas pētnieku grupas testējušas audumus ar tālo infrasarkano starojumu izstarojošiem materiāliem, piemēram, keramiku un grafēnu, mērot, cik daudz tālā infrasarkanā starojuma tie izdala un kā valkātāji vērtē komfortu un siltumu."
        },
        {
          "title": "Grafēna īpašības",
          "body": "Grafēns pirmo reizi izdalīts 2004. gadā (Novoselov u. c.), un tā izcilā siltumvadītspēja izmērīta 2008. gadā (Balandin u. c.)."
        },
        {
          "title": "Terahercs",
          "body": "Terahercu tehnoloģija ir labi aprakstīta inženierzinātņu literatūrā (Siegel, 2002), ar pielietojumu attēlveidošanā, spektroskopijā un sakaros."
        }
      ],
      "disclaimer": "Šis ir vispārīgu pētījumu kopsavilkums, nevis apgalvojums par enerG+. enerG+ ir apģērbs, nevis medicīniska ierīce, un tas nav paredzēts slimību diagnosticēšanai, ārstēšanai vai profilaksei.",
      "sourcesTitle": "Avoti",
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
      "title": "Kāpēc jums tas patiks",
      "items": [
        {
          "title": "Siltums, kas jūtas dabisks",
          "body": "Maigs, vienmērīgs siltums no jūsu paša ķermeņa – bez apjoma un smacīguma."
        },
        {
          "title": "Kājas, kas jūtas vieglas",
          "body": "Atbalstošas grafēna zonas un ielāpi kājām un pēdām, kas dienas beigās jūtas vieglas."
        },
        {
          "title": "Atslābināti pleci",
          "body": "Ielāpi plecu punktos, lai kakls un pleci justos brīvi un atslābināti."
        },
        {
          "title": "Vairāk enerģijas",
          "body": "Viegls, elpojošs piegriezums, kas tur līdzi, lai jūs justos enerģiski jau no rīta."
        },
        {
          "title": "Atpūtas pilni vakari",
          "body": "Pietiekami mīksts, lai tajā gulētu – naktīm, kas šķiet dziļākas, un svaigiem rītiem."
        },
        {
          "title": "Svaigums visu dienu",
          "body": "Antibakteriāls, smakām noturīgs audums – svaigs no sporta zāles līdz pēdējam vilcienam mājup."
        }
      ]
    },
    difference: {
      "title": "enerG+ vai parasts silts pamatslānis?",
      "plain": "Parasts silts pamatslānis",
      "energ": "enerG+",
      "rows": [
        {
          "label": "Kā tas silda",
          "plain": "Izolē: notur gaisa slāni",
          "energ": "Uzņem ķermeņa siltumu un atdod to kā tālo infrasarkano starojumu"
        },
        {
          "label": "Siltums",
          "plain": "Var šķist nevienmērīgs vai smacīgs",
          "energ": "Grafēns vienmērīgi izkliedē siltumu adījumā"
        },
        {
          "label": "Svaigums",
          "plain": "Bieži atkarīgs no papildu apstrādes",
          "energ": "Antibakteriāls, smakām noturīgs audums un odere"
        },
        {
          "label": "Iestrādāts",
          "plain": "Nekas",
          "energ": "Plāni terahercu ielāpi pie pleciem, jostas vai pēdā"
        },
        {
          "label": "Sajūta",
          "plain": "Dažāda",
          "energ": "Zīdaina, vēsa, elpojoša un viegla"
        }
      ]
    },
    made: { eyebrow: "Ražots Taivānā", title: "No grafīta līdz audumam", lead: "Grafēns enerG+ nav uzsmidzināts vai uzdrukāts. To iestrādā šķiedrā, pirms vērpj dziju, tāpēc tas paliek audumā arī pēc daudzām mazgāšanas reizēm.",
      steps: [{"title": "Dabīgais grafīts", "body": "Izejviela ir augstas kvalitātes dabīgais grafīts."}, {"title": "Grafēna pulveris", "body": "To attīra un sadala smalkā, augstas tīrības grafēna pulverī."}, {"title": "Kompozītšķiedra", "body": "Pulveri vienmērīgi iestrādā polimēra šķiedrās."}, {"title": "Funkcionālā dzija", "body": "No šķiedrām vērpj dziju, kurā grafēns ir visā tās garumā."}, {"title": "Grafēna audums", "body": "No dzijas ada mīkstu, elpojošu audumu. Grafēns ir daļa no struktūras un neizmazgājas."}],
      origin: "enerG+ ražo Taivānā, vienā no pasaulē vadošajiem tehnisko tekstiliju centriem. 2022. gadā Taivānas Tekstila pētniecības institūts (TTRI) izpētīja šķiedru elektronu mikroskopā (SEM, 800× palielinājums) un dokumentēja tās struktūru." },
    tested: { title: "Pārbaudīts, ar testu pārskatiem", lead: "ECentra auduma pārbaudi uztic neatkarīgām laboratorijām. Divi no pārskatiem:",
      reports: [{"label": "Antibakteriālās īpašības", "title": "AAAAA klase", "body": "Augstākā klase antibakteriāliem audumiem pēc Ķīnas tekstila standarta GB/T 35263-2017; testu 2025. gada augustā veica laboratorija CTI.", "facts": ["Pārskata Nr. QD25000915", "Izdots 2025. gada 8. augustā"]}, {"label": "Šķiedras struktūra", "title": "TTRI mikroskopiskā analīze", "body": "Taivānas Tekstila pētniecības institūts izpētīja šķiedru skenējošā elektronu mikroskopā un dokumentēja tās struktūru.", "facts": ["Izdots 2022. gada 15. septembrī", "SEM, 800×"]}],
      note: "Ja vēlaties redzēt pārskatus, jautājiet mums. Rezultāti raksturo audumu, nevis ietekmi uz veselību." },
    researchCta: "Vairāk žurnālā",
    glossaryTitle: "Terminu skaidrojumi",
    glossary: [
      { term: "Grafēns", definition: "Viena atoma biezs oglekļa slānis šūnveida režģī; ļoti labs siltuma vadītājs." },
      { term: "Tālais infrasarkanais starojums (FIR)", definition: "Garo viļņu infrasarkanais starojums (aptuveni 3–1000 µm), ko izdala visi silti objekti, arī cilvēka ķermenis." },
      { term: "Terahercs (THz)", definition: "Elektromagnētiskie viļņi starp mikroviļņiem un infrasarkano starojumu, 0.1–10 THz." },
      { term: "LYCRA®", definition: "The LYCRA Company zīmola elastāna šķiedra, kas nodrošina elastību un formas atgūšanu." },
    ],
    notTitle: "Ko mēs neapgalvojam",
    notList: [
      "enerG+ neārstē, neizārstē un nenovērš nevienu slimību vai veselības stāvokli.",
      "Tas nav medicīniskās kompresijas apģērbs.",
      "Tas neaizstāj ārsta padomu, medikamentus vai terapiju.",
      "Katra pieredze ir atšķirīga; mēs nesolām konkrētus rezultātus.",
    ],
    macroAlt: "Tumša tehniskā adījuma makrofoto ar šūnveida apdruku un nelielu zelta krāsas terahercu ielāpu",
  },
  howToWear: {
    meta: {
      title: "Kā valkāt enerG+: diena, nakts, sports, ceļojumi",
      description:
        "Kā gūt maksimumu no enerG+ grafēna apģērba: rutīnas darbam, treniņiem, lidojumiem un miegam, pirmā nedēļa, slāņošana un saudzīga kopšana svaigumam.",
    },
    eyebrow: "Kā valkāt",
    title: "Valkājiet katru dienu. Tieši tā ir doma.",
    lead: "enerG+ ir radīts ikdienai, nevis skapja tālākajam stūrim. Lūk, kā cilvēki to iekļauj savā dienā un kā to uzturēt labā stāvoklī.",
    routinesTitle: "Ikdienas paradumi",
    routines: [
      {
        "title": "Garā darba diena",
        "product": "Power Socks Plus + Power Shirt",
        "body": "Uzvelciet no rīta un valkājiet līdz vakaram. Pēdas jūtas svaigas un pleci atslābināti – gan pie galda, gan kājās."
      },
      {
        "title": "Lidojums, vilciens vai garš brauciens",
        "product": "Power Socks Plus + Power Pants",
        "body": "Legingi zem brīvām biksēm, zeķes kājās; apsēžoties novelciet kurpes un ik pa laikam pakustiniet pēdas. Ierodoties kājas jūtas vieglas."
      },
      {
        "title": "Rīta treniņš",
        "product": "Power Shirt + Power Pants",
        "body": "Pilns komplekts skriešanai, pastaigām, sporta zālei vai jogai. Audums elpo, paliek svaigs un kustas līdzi."
      },
      {
        "title": "Atpūtas pilna nakts",
        "product": "Power Socks Plus",
        "body": "Uzvelciet pēc vakara pastaigas un paturiet kājās visu nakti. Mostieties atsvaidzināti."
      }
    ],
    firstWeekTitle: "Jūsu pirmā nedēļa",
    firstWeek: [
      "Sāciet ar pilnu valkāšanas dienu un vakarā pievērsiet uzmanību, cik vieglas jūtas kājas un pēdas.",
      "Izmēģiniet zeķes vai kreklu vienu nakti un ievērojiet, cik atpūties jūtaties no rīta.",
      "Valkājiet kreklu garā darba dienā pie galda un ievērojiet, kā jūtas pleci.",
      "Mazgājiet pēc katras pilnas valkāšanas dienas.",
      "Pierakstiet, kas jums patīk visvairāk. Katra pieredze ir individuāla."
    ],
    layeringTitle: "Slāņu kombinēšana",
    layering: [
      { title: "Pamatslānis", body: "Power Pants un Power Shirt labi der zem ikdienas apģērba." },
      { title: "Atsevišķi", body: "Vasarā vai sportojot valkājiet komplektu kā virsējo slāni." },
      { title: "Ziemā", body: "Zem slēpošanas vai pārgājienu apģērba grafēna adījums dod siltumu bez liekā apjoma." },
    ],
    careTitle: "Mazgāšana un kopšana",
    careLead: "Saskaņā ar ECentra kopšanas etiķeti. Šādi kopts, audums saglabā savu sajūtu un īpašības.",
    patchTip: { title: "Kā saudzēt zeķu ielāpu", body: "Grafēns ir dzijā un saglabājas, kamēr zeķes tiek koptas. Terahercu ielāps uz pēdas var nodilt no berzes ciešos sporta vai golfa apavos, tāpēc tur virs Power Socks Plus uzvelciet plānas īsās zeķītes. Saudzīgākā ir mazgāšana ar rokām vakarā: ļaujiet tām nožūt pa nakti, ne tiešā saulē, un no rīta tās ir gatavas." },
    whenNotTitle: "Kad vispirms jākonsultējas ar ārstu",
    whenNot: [
      "Ja jums ir diagnosticēta asinsrites, vēnu vai sirds slimība.",
      "Ja jums ir diabēts un pazemināta jutība pēdās.",
      "Uz bojātas, kairinātas vai dzīstošas ādas.",
      "Ja esat stāvoklī un neesat pārliecināta.",
    ],
    travelAlt: "Ceļojuma kompozīcija no augšas: salocīti enerG+ krekli, Power Pants legingi, zeķes un pase",
    winterAlt: "Sieviete pie sniegota loga ar tēju un enerG+ zeķēs",
  },
  sizes: {
    meta: {
      title: "enerG+ izmēru tabula: grafēna zeķes, legingi, krekls",
      description:
        "Atrodiet savu enerG+ izmēru: Power Socks Plus pēc pēdas garuma (M–XL), Power Pants pēc gurnu apkārtmēra (M–5XL), Power Shirt pēc krūšu platuma (S–3XL).",
    },
    eyebrow: "Izmēru tabula",
    title: "Atrodiet savu izmēru.",
    lead: "Visas tabulas ir no ECentra. Mēri norādīti centimetros. Ja neesat pārliecināts, nosūtiet mums savus mērus kopā ar pasūtījuma pieteikumu, un mēs ieteiksim.",
    socksTitle: "Power Socks Plus",
    socksHow: "Nostājieties uz papīra lapas, atzīmējiet papēdi un garāko pirkstu un izmēriet attālumu.",
    pantsTitle: "Power Pants",
    pantsHow: "Izmēriet gurnu apkārtmēru platākajā vietā, kājas kopā.",
    shirtTitle: "Power Shirt",
    shirtHow: "Izklājiet labi piegulošu T-kreklu un izmēriet taisni pāri krūtīm – no paduses līdz padusei. Krekliem ir UK izmēri, kas ir mazāki, tāpēc vairums, īpaši vīrieši, ņem vienu vai divus izmērus lielāku.",
    between: "Starp diviem izmēriem? Ciešākai, atbalstošākai sajūtai izvēlieties mazāko izmēru, brīvākam piegulumam – lielāko.",
    wearers: {
      title: "Ko valkātāji saka par piegulumu",
      lead: "Pirmās atsauksmes no mūsu pirmajiem valkātājiem ASV un Kanādā. Izmantojiet tās kopā ar tabulām augstāk.",
      items: [
        "Power Shirt un Power Pants ir mazāki. Salīdzinot ar savu ierasto apģērba izmēru, vairums izvēlējās divus līdz trīs izmērus lielāku.",
        "Īpaši vīriešiem vērts ņemt krietni lielāku: vīrietis, kurš parasti valkā L, XL kreklu atzina par pārāk ciešu un nākamreiz izvēlētos 3XL.",
        "Patīk cieši pieguļošs? Viens izmērs virs ierastā dod ciešu piegulumu, kas visu dienu paliek ērts.",
        "Zeķes: izvēlieties pēc pēdas garuma. Ja pēda ir izmēra augšējā pusē, ņemiet nākamo izmēru.",
        "Power Pants: lielākā daļa pasūta vienu vai divus izmērus lielāku nekā parasti.",
        "Zeķes, aptuveni pēc auguma: lielākā daļa sieviešu valkā M, vīriešiem ap 1,75 m der M vai L, bet vīrieši no aptuveni 1,83 m parasti valkā XL. Izšķirošais ir pēdas garums.",
        "Joprojām šaubāties? Atsūtiet mums savus izmērus kopā ar pasūtījuma pieprasījumu, un mēs ieteiksim.",
      ],
    },
    headers: {
      size: "Izmērs",
      uk: "UK apavu izmērs",
      eu: "ES apavu izmērs",
      foot: "Pēdas garums",
      hip: "Gurni",
      chest: "Krūšu pusplatums",
      length: "Garums",
      armhole: "Roku izgriezums",
      sleeve: "Piedurkne",
    },
    unitToggle: { label: "Mērvienība", cm: "cm", inch: "collas" },
    unit: "cm",
  },
  faq: {
    meta: {
      title: "enerG+ BUJ: atbildes par grafēna apģērbu",
      description:
        "Skaidras atbildes par enerG+ grafēna apģērbu: kā tas jūtas, terahercu ielāpi, valkāšana naktī, izmēri, mazgāšana, cenas EUR un MYR un pasūtīšana Latvijā un ES.",
    },
    eyebrow: "BUJ",
    title: "Atbildes uz jūsu jautājumiem.",
    lead: "Neatradāt savu jautājumu? Jautājiet mums – atbildam personīgi.",
    groups: [
      {
        title: "Par produktu",
        items: [
          { q: "Kas ir enerG+?", a: "ECentra (Malaizija) labsajūtas apģērbu līnija: Power Socks Plus, Power Pants un Power Shirt, adīti no dzijas ar grafēnu un aprīkoti ar terahercu ielāpiem. Apģērbi ir ražoti Taivānā." },
          { q: "Kas ir ECentra?", a: "ECentra Sdn Bhd ir Malaizijas uzņēmums, kas radījis enerG+. Tas dibināts 2024. gada 1. jūnijā Kualalumpurā, un tam ir biroji Singapūrā un Džakartā. Izpilddirektors ir Marcus Saw. Nordora Vital ir neatkarīgs ECentra partneris." },
          { q: "Vai audums ir pārbaudīts?", a: "Jā. 2025. gada augustā laboratorija CTI piešķīra enerG+ auduma paraugam AAAAA klasi, augstāko antibakteriālo tekstiliju klasi pēc standarta GB/T 35263-2017. 2022. gadā Taivānas Tekstila pētniecības institūts dokumentēja šķiedras struktūru elektronu mikroskopā." },
          { q: "Ko grafēns dara apģērbā?", a: "Tas ļoti labi vada siltumu, tāpēc siltums audumā izkliedējas vienmērīgi, un, ķermeņa sasildīts, izstaro tālo infrasarkano enerģiju." },
          { q: "Kas ir terahercu ielāps?", a: "Neliels, plakans ielāps, kas iestrādāts katrā apģērbā: zeķu pēdā, legingu jostā un zem krekla apkakles." },
          { q: "Vai enerG+ ir medicīniska ierīce?", a: "Nē. Tas ir apģērbs komfortam un aktīvai ikdienai. Tas nav paredzēts nevienas slimības diagnosticēšanai, ārstēšanai vai profilaksei." },
          { q: "Vai enerG+ pats sasilst?", a: "Nē. Tajā nav ne bateriju, ne vadu. Audums darbojas ar siltumu, ko rada jūsu ķermenis." },
          {
            "q": "Kā enerG+ jūtas valkājot?",
            "a": "Viegli, zīdaini un svaigi. Daudzi valkātāji saka, ka jūtas enerģiskāki, Power Shirt pleci jūtas atslābināti, Power Pants un zeķēs kājas jūtas vieglas, un naktis šķiet atpūtinošākas. Pieredze ir individuāla; enerG+ ir apģērbs, nevis medicīnisks līdzeklis."
          },
          {
            "q": "Vai audums ir antibakteriāls?",
            "a": "Jā. Zeķēm ir antibakteriāla apdare, un Power Shirt – antibakteriāla šūnu odere. Tā apģērbs saglabā svaigumu un pretojas smakām arī garās dienās."
          }
        ],
      },
      {
        title: "Valkāšana un kopšana",
        items: [
          { q: "Vai enerG+ var valkāt naktī?", a: "Jā. Īpaši zeķes ir pietiekami mīkstas, lai tajās gulētu, un ECentra valkāšanu naktī min kā ieteiktu lietojumu." },
          { q: "Kā mazgāt enerG+?", a: "Aukstā ūdenī, saudzīgā režīmā ar maigu mazgāšanas līdzekli; bez mīkstinātāja, bez balinātāja, bez ilgas mērcēšanas, bez veļas žāvētāja, bez gludināšanas. Žāvējiet ēnā." },
          { q: "Vai grafēns izmazgājas?", a: "Nē. Grafēnu iestrādā šķiedrā, pirms vērpj dziju, tāpēc tas ir daļa no auduma, nevis pārklājums. Saudzīga mazgāšana bez mīkstinātāja ilgi saglabā auduma īpašības." },
          { q: "Kā saudzēt ielāpu uz zeķes pēdas?", a: "Ciešos sporta vai golfa apavos virs Power Socks Plus uzvelciet plānas īsās zeķītes. Tad ielāps neberzējas pret apaviem un ilgāk paliek kā jauns." },
          { q: "Vai tas der jutīgai ādai?", a: "Audumi ir gludi neilona maisījumi. Ja jums ir reakcija uz sintētiskām šķiedrām vai elastānu, vispirms izmēģiniet īsu valkāšanu un nevalkājiet uz bojātas ādas." },
        ],
      },
      {
        title: "Cenas un pasūtīšana",
        items: [
          { q: "Kāpēc cenas norādītas ringitos?", a: "ECentra atrodas Malaizijā un cenas nosaka MYR. Mēs tās pārrēķinām eiro pēc ECB dienas atsauces kursa un norādām datumu un kursu." },
          { q: "Vai varu kļūt par ECentra biedru?", a: "Jā, pievienoties var ikviens. Kā tas notiek, skaidrots partneru lapā, un mēs palīdzam reģistrēties." },
          { q: "Vai varu nopirkt tieši šajā vietnē?", a: "Pagaidām nē. Nosūtiet pasūtījuma pieteikumu; pēc tam īsā tiešsaistes sarunā kopā ar jums veiksim pasūtījumu ECentra." },
          { q: "Vai enerG+ var atgriezt?", a: "Higiēnas apsvērumu dēļ valkātus apģērbus atpakaļ nepieņemam, tāpēc pirms pasūtīšanas pārbaudiet izmēru tabulu vai jautājiet mums. Ja prece pienāk bojāta vai nepareizā izmērā vai krāsā, ziņojiet mums 7 dienu laikā pēc piegādes, pievienojot fotoattēlu, un mēs ar ECentra starpniecību nodrošināsim apmaiņu." },
          { q: "Vai piegādājat ārpus Latvijas?", a: "Jā. Mēs varam noformēt pasūtījumus klientiem jebkurā ES valstī. Piegādes laiku un izmaksas apstiprinām kopā ar pasūtījumu." },
        ],
      },
    ],
  },
  order: {
    meta: {
      title: "Pirkt enerG+ grafēna apģērbu Latvijā un ES",
      description:
        "Pasūtiet enerG+ grafēna zeķes, legingus un kreklus caur Nordora Vital: īsa personīga saruna, cenas eiro, piegāde Latvijā un ES. Maksājat tikai pēc piekrišanas.",
    },
    eyebrow: "Pasūtīt",
    title: "Piesakiet savu pasūtījumu.",
    lead: "Mēs nepārdodam caur interneta veikalu. Pastāstiet, ko vēlaties; mēs sazināsimies un īsā tiešsaistes sarunā kopā ar jums veiksim pasūtījumu ECentra. Nekas netiek iekasēts, kamēr neesat apstiprinājis.",
    steps: [
      { title: "1. Nosūtiet pieteikumu", body: "Produkti, krāsas, izmēri un jūsu kontaktinformācija." },
      { title: "2. Vienojamies par īsu sarunu", body: "Parasti vienas darba dienas laikā, jums ērtā laikā." },
      { title: "3. Pasūtām kopā", body: "Sarunā pārrunājam izmērus, galīgo cenu eiro un piegādi un noformējam pasūtījumu. Jūs maksājat tikai tad, kad viss ir kārtībā." },
      { title: "4. Piegāde jums", body: "Mēs sekojam pasūtījumam un paliekam jūsu kontaktpersona jautājumos." },
    ],
    pricesTitle: "Cenas",
    pricesLead: "ECentra cenrāža cenas Malaizijas ringitos ar ekvivalentu eiro pēc šodienas ECB kursa.",
    packageOffer: {
      eyebrow: "Izdevīgākā izvēle",
      title: "enerG+ Performance Wear komplekts",
      lead: "Viss, lai valkātu enerG+ no rīta līdz vakaram: divi Power Shirt krekli, divas Power Pants bikses un trīs pāri Power Socks Plus zeķu, zeķes bez maksas.",
      items: ["2 × Power Shirt jūsu izvēlētajās krāsās", "2 × Power Pants", "3 pāri Power Socks Plus bez maksas"],
      why: "Ar diviem no katra viens vienmēr ir gatavs valkāšanai, kamēr otrs ir veļā, un jūs varat baudīt enerG+ katru dienu un katru nakti. Turklāt maksājat aptuveni par 30 % mazāk nekā, pērkot tos pašus apģērbus atsevišķi.",
      priceLabel: "Komplekta cena",
      singles: "Pērkot atsevišķi: {amount}",
      save: "Jūs ietaupāt {amount}, aptuveni {pct} %.",
      registration: "Komplektā iekļauta jūsu reģistrācija ECentra. To kopā ar jums personīgi noformēsim sarunā.",
      cta: "Izvēlēties komplektu",
    },
    form: {
      title: "Pasūtījuma pieteikums",
      itemsTitle: "Jūsu preces",
      product: "Produkts",
      colour: "Krāsa",
      size: "Izmērs",
      quantity: "Daudz.",
      addItem: "Pievienot vēl vienu preci",
      removeItem: "Noņemt preci",
      choose: "Izvēlieties…",
      bundle: "Komplekts pa 2",
      memberStatus: "ECentra dalība",
      memberOptions: {
        none: "Neesmu biedrs",
        member: "Esmu jau ECentra biedrs",
        join: "Vēlos uzzināt par dalību",
      },
      memberId: "Biedra ID (ja jums tāds ir)",
      address: "Piegādes adrese",
      addressHelp: "Izmantosim to tikai šim pasūtījumam.",
      summary: "Aptuvenā kopsumma",
      estimate: "Orientējoši, pēc šodienas ECB kursa, bez piegādes. Galīgo cenu apstiprināsim, kad pasūtīsim kopā.",
      sizeUnsure: "Nezinu, lūdzu, iesakiet",
      sizeUnsureValue: "nezinu",
      sizeGuide: "Izmēru tabula",
      memberToggle: "Jau esat ECentra biedrs vai interesē dalība?",
      package: {
        title: "Performance Wear komplekts",
        summary: "2 Power Shirt · 2 Power Pants · 3 pāri Power Socks Plus bez maksas",
        add: "Pievienot Performance Wear komplektu",
        remove: "Noņemt komplektu",
        shirtColours: "Kreklu krāsas",
        shirtSize: "Krekla izmērs",
        pantsSize: "Bikšu izmērs",
        socksSize: "Zeķu izmērs",
        socksColour: "Zeķu krāsa",
        error: "Lūdzu, izvēlieties komplekta krekla, bikšu un zeķu izmērus.",
      },
      firstName: "Vārds",
      lastName: "Uzvārds",
      email: "E-pasts",
      phone: "Tālrunis (nav obligāti)",
      country: "Valsts",
      addressFields,
      message: "Vēl kas? (nav obligāti)",
      messagePlaceholder: "Jautājumi par izmēriem, piegādes datumu, dāvanu iesaiņojumu…",
      consent: "Piekrītu, ka Nordora Vital izmanto manus datus šī pasūtījuma pieteikuma apstrādei un sazinās ar mani par to.",
      privacyLink: "Privātuma politika",
      submit: "Nosūtīt pasūtījuma pieteikumu",
      sending: "Sūta…",
      successTitle: "Paldies, jūsu pieteikums ir saņemts.",
      successBody: "Mēs sazināsimies, parasti vienas darba dienas laikā, lai vienotos par īsu tiešsaistes sarunu. Tajā kopā noformēsim jūsu pasūtījumu. Nekas netiek pasūtīts vai iekasēts bez jūsu piekrišanas.",
      errorBody: "Pieteikumu neizdevās nosūtīt. Lūdzu, mēģiniet vēlreiz vai rakstiet mums uz info@nordoravital.com.",
      required: "obligāti",
      errors: {
        firstName: "Lūdzu, ievadiet savu vārdu.",
        lastName: "Lūdzu, ievadiet savu uzvārdu.",
        email: "Lūdzu, ievadiet derīgu e-pasta adresi.",
        ...addressErrors,
        consent: "Lūdzu, apstipriniet, lai varam apstrādāt jūsu pieteikumu.",
        items: "Lūdzu, katrai precei izvēlieties produktu, krāsu un izmēru.",
      },
    },
    afterTitle: "Noderīgi zināt",
    after: [
      "Pirms kaut kas tiek pasūtīts, mēs kopā izskatīsim jūsu pasūtījumu īsā tiešsaistes sarunā.",
      "Higiēnas apsvērumu dēļ valkātus apģērbus atpakaļ nepieņemam; par izmēru vispirms jautājiet mums.",
      "Nordora Vital SIA ir neatkarīgs ECentra biedrs. enerG+ ir ECentra preču zīme.",
    ],
    sellerNote: "Pārdevējs un pasūtījumu apstrāde: Nordora Vital SIA, Ādaži, Latvija.",
  },
  membership: {
    about: { title: "Par ECentra", lead: "enerG+ izstrādā un pārdod ECentra Sdn Bhd, Malaizijas uzņēmums, kas dibināts 2024. gada 1. jūnijā. Nordora Vital ir neatkarīgs ECentra partneris Eiropā.", facts: [{"label": "Dibināts", "value": "2024. gada 1. jūnijā"}, {"label": "Galvenais birojs", "value": "Kualalumpura, Malaizija"}, {"label": "Izpilddirektors", "value": "Marcus Saw"}, {"label": "Biroji", "value": "Singapūra un Džakarta"}, {"label": "Ražots", "value": "Taivānā"}] },
    meta: {
      title: "Dalieties ar enerG+ un nopelniet: kļūstiet par partneri",
      description:
        "Jums patīk, kā enerG+ jūtas? Kļūstiet par ECentra partneri caur Nordora Vital, iesakiet to draugiem, ģimenei un klientiem un nopelniet ar to. Palīdzēsim sākt.",
    },
    eyebrow: "Kļūt par partneri",
    title: "Dalieties ar enerG+ prieku.",
    lead: "Jums patīk, kā enerG+ jūtas? Iesakiet to draugiem, ģimenei un klientiem un nopelniet ar to kā ECentra partneris. Mēs jūs personīgi reģistrējam un palīdzam uzsākt.",
    cta: "Uzzināt vairāk",
    howTitle: "Kā tas notiek",
    how: [
      { title: "Mēs jūs reģistrējam", body: "Personīgi, ECentra sistēmā, ar Nordora Vital kā jūsu sponsoru." },
      { title: "Mēs paliekam jūsu kontaktpersona", body: "Jautājumi, pirmie pasūtījumi, sākums: viens cilvēks, ar ko runāt, jūsu valodā." },
      { title: "Jūs dalāties ar to, kas jums patīk", body: "Pastāstiet apkārtējiem par apģērbu, kuru mīlat, savā tempā." },
    ],
    askTitle: "Uzzināt vairāk",
    askLead: "Atsūtiet mums dažas ziņas par sevi, un mēs sazināsimies, lai mierīgi aprunātos, bez jebkādām saistībām.",
    form: {
      title: "Jautājiet par partnerību",
      interest: "Es vēlos",
      interestOptions: {
        prices: "Dalīties ar enerG+ ar draugiem un ģimeni",
        business: "Ieteikt to arī saviem klientiem",
        unsure: "Pagaidām vienkārši uzzināt vairāk",
      },
      sponsorNote: "Nordora Vital SIA tiks reģistrēts ECentra kā jūsu sponsors.",
      address: "Jūsu adrese",
      addressHelp: "Tā nepieciešama, lai jūs reģistrētu ECentra.",
      birthYear: "Dzimšanas gads (nav obligāti)",
      birthYearHelp: "ECentra reģistrē tikai pilngadīgas personas.",
      languagesLabel: "Vēlamā sarunas valoda",
      firstName: "Vārds",
      lastName: "Uzvārds",
      email: "E-pasts",
      phone: "Tālrunis",
      country: "Valsts",
      addressFields,
      message: "Jautājumi vai komentāri (nav obligāti)",
      messagePlaceholder: "",
      consent: "Piekrītu, ka Nordora Vital izmanto manus datus, lai sazinātos ar mani par kļūšanu par ECentra partneri.",
      privacyLink: "Privātuma politika",
      submit: "Uzzināt vairāk",
      sending: "Sūta…",
      successTitle: "Paldies, mēs sazināsimies.",
      successBody: "Sazināsimies ar jums vienas vai divu darba dienu laikā un pastāstīsim vairāk. Bez jūsu piekrišanas reģistrācija netiek veikta.",
      errorBody: "Pieteikumu neizdevās nosūtīt. Lūdzu, mēģiniet vēlreiz vai rakstiet mums uz info@nordoravital.com.",
      required: "obligāti",
      errors: {
        firstName: "Lūdzu, ievadiet savu vārdu.",
        lastName: "Lūdzu, ievadiet savu uzvārdu.",
        email: "Lūdzu, ievadiet derīgu e-pasta adresi.",
        ...addressErrors,
        consent: "Lūdzu, apstipriniet, lai varam ar jums sazināties.",
        items: "",
      },
    },
    note: "Nordora Vital SIA ir neatkarīgs ECentra biedrs. Tas, ko nopelnāt, ir atkarīgs no tā, cik daudz paši iesakāt, un nav garantēts. 10 darba dienu laikā pēc reģistrācijas varat atteikties.",
  },
  journal: {
    meta: {
      title: "Žurnāls: grafēna apģērbs, infrasarkanais, labsajūta",
      description:
        "Saprotami ceļveži par grafēna apģērbu, tālā infrasarkanā starojuma tekstilu, terahercu tehnoloģiju, miegu, ceļošanu un aktīvu dzīvi no Nordora Vital.",
    },
    eyebrow: "Raksti",
    title: "Skaidras atbildes par labsajūtas apģērbu.",
    lead: "Grafēna apģērbs ir jaunums, un saprotamā valodā par to rakstīts maz. Šajos rakstos godīgi skaidrojam materiālus, zinātni un ikdienas pusi.",
    minutes: "min lasīšana",
    published: "Publicēts",
    updated: "Atjaunināts",
    sources: "Avoti",
    keyTakeaways: "Īsumā",
    related: "Lasiet arī",
    backToJournal: "Visi raksti",
    productsTitle: "No enerG+ klāsta",
  },
};
