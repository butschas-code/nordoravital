import type { EnergColourId, EnergProductId } from "@/lib/energ-plus/catalog";

export type EnergSceneId = "coastMorning" | "sleep" | "airport" | "kitchenDance" | "greenhouse" | "forestFriends" | "lakeStretch" | "riverBike";

export type QA = { q: string; a: string };
export type Feature = { title: string; body: string };
export type Meta = { title: string; description: string };

export type EnergProductCopy = {
  name: string;
  /** One-line positioning under the name. */
  tagline: string;
  /** Answer-first factual summary (GEO): what it is, fabric, where the patches sit, colours, sizes. */
  answer: string;
  /** Short card description. */
  summary: string;
  meta: Meta;
  intro: string[];
  /** "Made for" moments. */
  moments: Feature[];
  /** What is built into the garment. */
  features: Feature[];
  /** How it feels: short tags. */
  feel: string[];
  /** Product-specific wear notes. */
  wear: string[];
  imageAlts: string[];
  packAlt: string;
  faq: QA[];
};

export type EnergCopy = {
  brandLine: string;
  nav: {
    label: string;
    overview: string;
    products: string;
    technology: string;
    howToWear: string;
    sizes: string;
    faq: string;
    order: string;
    membership: string;
    journal: string;
  };
  breadcrumbHome: string;
  colours: Record<EnergColourId, string>;
  ui: {
    explore: string;
    viewProduct: string;
    orderCta: string;
    orderThis: string;
    memberCta: string;
    readMore: string;
    composition: string;
    colours: string;
    sizes: string;
    discs: string;
    origin: string;
    infused: string;
    madeFor: string;
    builtIn: string;
    howItFeels: string;
    wearing: string;
    care: string;
    sizeGuide: string;
    questions: string;
    related: string;
    illustrative: string;
    onThisPage: string;
    inShort: string;
    /** Reassurance under every order button: nothing is paid on the site. */
    noPayment: string;
    /** Size chip on product pages for buyers who don't know the size. */
    notSure: string;
  };
  price: {
    retail: string;
    member: string;
    from: string;
    bundle: string;
    approx: string;
    /** Bracketed source price after a euro amount. Placeholders: {myr}, {date}. */
    converted: string;
    /** Placeholders: {rate}, {date}. */
    note: string;
    fallbackNote: string;
    vatNote: string;
  };
  disclaimer: string;
  hygiene: string;
  careList: string[];
  hub: {
    /** Launch messaging: new in Europe and the US, one of the first places to get it. */
    launch: { badge: string; title: string; lead: string; points: Feature[]; cta: string };
    meta: Meta;
    eyebrow: string;
    title: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    activeTitle: string;
    activeLead: string;
    activePoints: (Feature & { cta?: string; product?: EnergProductId | "technology" })[];
    rangeTitle: string;
    rangeLead: string;
    dayTitle: string;
    dayLead: string;
    day: { time: string; title: string; body: string }[];
    techTitle: string;
    techBody: string;
    techCta: string;
    trustTitle: string;
    trust: Feature[];
    orderTitle: string;
    orderBody: string;
    faqTitle: string;
    faq: QA[];
    journalTitle: string;
    journalLead: string;
    heroAlt: string;
    eveningAlt: string;
    parkAlt: string;
  };
  sceneAlts: Record<EnergSceneId, string>;
  products: Record<EnergProductId, EnergProductCopy>;
  technology: {
    meta: Meta;
    eyebrow: string;
    title: string;
    lead: string;
    sections: { id: string; title: string; answer: string; body: string[] }[];
    research: {
      title: string;
      lead: string;
      items: Feature[];
      disclaimer: string;
      sourcesTitle: string;
      sources: { label: string; url: string }[];
    };
    whyCare: { title: string; items: Feature[] };
    difference: { title: string; plain: string; energ: string; rows: { label: string; plain: string; energ: string }[] };
    /** How the graphene fabric is made, from natural graphite to the knit. */
    made: { eyebrow: string; title: string; lead: string; steps: Feature[]; origin: string };
    /** Independent lab reports ECentra holds for the fabric (no health claims). */
    tested: {
      title: string;
      lead: string;
      reports: { label: string; title: string; body: string; facts: string[] }[];
      note: string;
    };
    researchCta: string;
    glossaryTitle: string;
    glossary: { term: string; definition: string }[];
    notTitle: string;
    notList: string[];
    macroAlt: string;
  };
  howToWear: {
    meta: Meta;
    eyebrow: string;
    title: string;
    lead: string;
    routinesTitle: string;
    routines: { title: string; product: string; body: string }[];
    firstWeekTitle: string;
    firstWeek: string[];
    layeringTitle: string;
    layering: Feature[];
    careTitle: string;
    careLead: string;
    /** Protecting the sock-sole patch from shoe friction. */
    patchTip: { title: string; body: string };
    whenNotTitle: string;
    whenNot: string[];
    travelAlt: string;
    winterAlt: string;
  };
  sizes: {
    meta: Meta;
    eyebrow: string;
    title: string;
    lead: string;
    socksTitle: string;
    socksHow: string;
    pantsTitle: string;
    pantsHow: string;
    shirtTitle: string;
    shirtHow: string;
    between: string;
    /** Anonymous fit feedback from early wearers (no health claims). */
    wearers: { title: string; lead: string; items: string[] };
    headers: {
      size: string;
      uk: string;
      /** EU shoe size, converted from ECentra's UK sizes. */
      eu: string;
      foot: string;
      hip: string;
      chest: string;
      length: string;
      armhole: string;
      sleeve: string;
    };
    /** cm / inch switch for the size charts. */
    unitToggle: { label: string; cm: string; inch: string };
    unit: string;
  };
  faq: {
    meta: Meta;
    eyebrow: string;
    title: string;
    lead: string;
    groups: { title: string; items: QA[] }[];
  };
  order: {
    meta: Meta;
    eyebrow: string;
    title: string;
    lead: string;
    steps: Feature[];
    pricesTitle: string;
    pricesLead: string;
    /** The Performance Wear Package recommendation on the order page. `{amount}` and `{pct}` are filled in. */
    packageOffer: {
      eyebrow: string;
      title: string;
      lead: string;
      items: string[];
      why: string;
      priceLabel: string;
      singles: string;
      save: string;
      registration: string;
      cta: string;
    };
    form: OrderFormCopy;
    afterTitle: string;
    after: string[];
    sellerNote: string;
  };
  membership: {
    /** Short company profile of ECentra. */
    about: { title: string; lead: string; facts: { label: string; value: string }[] };
    meta: Meta;
    eyebrow: string;
    title: string;
    lead: string;
    cta: string;
    howTitle: string;
    how: Feature[];
    askTitle: string;
    askLead: string;
    form: MemberFormCopy;
    note: string;
  };
  journal: {
    meta: Meta;
    eyebrow: string;
    title: string;
    lead: string;
    minutes: string;
    published: string;
    updated: string;
    sources: string;
    keyTakeaways: string;
    related: string;
    backToJournal: string;
    productsTitle: string;
  };
};

export type FormCommonCopy = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  /** Labels of the split address fields, shared by the order and partner forms. */
  addressFields: AddressFieldsCopy;
  message: string;
  messagePlaceholder: string;
  consent: string;
  privacyLink: string;
  submit: string;
  sending: string;
  successTitle: string;
  successBody: string;
  errorBody: string;
  required: string;
  errors: {
    firstName: string;
    lastName: string;
    email: string;
    country: string;
    street: string;
    houseNumber: string;
    postalCode: string;
    zip: string;
    city: string;
    state: string;
    consent: string;
    items: string;
  };
};

export type AddressFieldsCopy = {
  street: string;
  houseNumber: string;
  line2: string;
  postalCode: string;
  zip: string;
  optional: string;
  city: string;
  state: string;
  choose: string;
};

export type OrderFormCopy = FormCommonCopy & {
  title: string;
  itemsTitle: string;
  product: string;
  colour: string;
  size: string;
  quantity: string;
  addItem: string;
  removeItem: string;
  choose: string;
  bundle: string;
  memberStatus: string;
  memberOptions: { none: string; member: string; join: string };
  memberId: string;
  address: string;
  addressHelp: string;
  summary: string;
  estimate: string;
  /** Size option for buyers who don't know the size, and the short value sent with the order (max 10 characters). */
  sizeUnsure: string;
  sizeUnsureValue: string;
  sizeGuide: string;
  /** Summary line of the collapsed membership question. */
  memberToggle: string;
  /** The Performance Wear Package block in the order form. */
  package: {
    title: string;
    summary: string;
    add: string;
    remove: string;
    shirtColours: string;
    shirtSize: string;
    pantsSize: string;
    socksSize: string;
    socksColour: string;
    error: string;
  };
};

export type MemberFormCopy = FormCommonCopy & {
  title: string;
  interest: string;
  interestOptions: { prices: string; business: string; unsure: string };
  sponsorNote: string;
  address: string;
  addressHelp: string;
  birthYear: string;
  birthYearHelp: string;
  languagesLabel: string;
};
