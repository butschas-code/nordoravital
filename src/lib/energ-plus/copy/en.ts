import type { AddressFieldsCopy, EnergCopy, FormCommonCopy } from "./types";

const addressFields: AddressFieldsCopy = {
  street: "Street",
  houseNumber: "House no.",
  line2: "Apartment, floor, etc. (optional)",
  postalCode: "Postcode",
  zip: "ZIP code",
  optional: "(optional)",
  city: "City",
  state: "State",
  choose: "Choose…",
};

const addressErrors: Pick<FormCommonCopy["errors"], "country" | "street" | "houseNumber" | "postalCode" | "zip" | "city" | "state"> = {
  country: "Please choose your country.",
  street: "Please enter your street.",
  houseNumber: "Please enter your house number.",
  postalCode: "Please enter a valid postcode.",
  zip: "Please enter a valid ZIP code.",
  city: "Please enter your city.",
  state: "Please choose your state.",
};

const careList = [
  "Hand wash or gentle machine wash, cold, with a mild detergent.",
  "No fabric softener and no bleach: they coat the fibres.",
  "Don't soak for long periods.",
  "Dry flat or hanging, in the shade, out of direct sunlight.",
  "No tumble dryer, no dry cleaning, no ironing.",
];

export const en: EnergCopy = {
  brandLine: "Wellness wear with graphene. Made to keep up with you.",
  nav: {
    label: "enerG+ navigation",
    overview: "Overview",
    products: "Products",
    technology: "Technology",
    howToWear: "How to wear",
    sizes: "Size guide",
    faq: "FAQ",
    order: "Order",
    membership: "Become a partner",
    journal: "Journal",
  },
  breadcrumbHome: "Nordora Vital",
  colours: {
    black: "Black",
    grey: "Grey",
    "graphite-black": "Graphite Black",
    "celadon-green": "Celadon Green",
  },
  ui: {
    explore: "Explore",
    viewProduct: "View product",
    orderCta: "Request an order",
    orderThis: "Order this",
    memberCta: "Become a partner",
    readMore: "Read more",
    composition: "Fabric",
    colours: "Colours",
    sizes: "Sizes",
    discs: "Terahertz patches",
    origin: "Made in",
    infused: "infused with graphene",
    madeFor: "Made for",
    builtIn: "What's built in",
    howItFeels: "How it feels",
    wearing: "Wearing it",
    care: "Care",
    sizeGuide: "Size guide",
    questions: "Questions",
    related: "Complete the set",
    illustrative: "Lifestyle images are illustrative.",
    onThisPage: "On this page",
    inShort: "In short",
    noPayment: "No payment now. We get in touch, usually within one working day, and place your order together with you in a short online call.",
    notSure: "Not sure",
  },
  price: {
    retail: "Retail price",
    member: "Member price",
    from: "from",
    bundle: "Set of {qty}",
    approx: "approx.",
    converted: "{myr} at the ECB rate of {date}",
    note: "ECentra sets prices in Malaysian ringgit (MYR). Euro amounts are converted at the European Central Bank reference rate of {date} (1 MYR = {rate} EUR) and are indicative. The amount you pay is confirmed with your order and can differ slightly with the exchange rate on the day.",
    fallbackNote: "ECentra sets prices in Malaysian ringgit (MYR). Euro amounts use the last available European Central Bank reference rate ({date}, 1 MYR = {rate} EUR) and are indicative. The amount you pay is confirmed with your order.",
    vatNote: "Delivery costs and any import charges are confirmed before you pay.",
  },
  disclaimer:
    "enerG+ is wellness wear: clothing, not a medical device. It is not intended to diagnose, treat, cure or prevent any disease. If you have a health condition, talk to your doctor.",
  /** Alt texts for the wide landscape photographs used in parallax bands. */
  sceneAlts: {
    "coastMorning": "Couple walking side by side on a Baltic beach in the soft morning light",
    "sleep": "Woman waking up and stretching in a bright white bedroom",
    "airport": "Man walking through an airport with his carry-on, relaxed and ready to travel",
    "kitchenDance": "Couple dancing in their socks in a sunny kitchen",
    "greenhouse": "Woman laughing among the plants in a light-filled greenhouse",
    "forestFriends": "Three friends hiking together through an autumn forest",
    "lakeStretch": "Woman opening her arms wide on a jetty by a lake at sunrise",
    "riverBike": "Man cycling along the Riga riverside on a fresh morning"
  },
  hygiene: "For hygiene reasons, worn garments cannot be returned. Faulty or wrong items: tell us within 7 days of delivery.",
  careList,
  hub: {
    launch: { badge: "New in Europe and the US", title: "Just arrived from Asia. Be one of the first to wear it.", lead: "enerG+ has already won people over across Malaysia, Singapore and Indonesia. Now it is coming to Europe and the US for the first time, and Nordora Vital is one of the very first places where you can get it.",
      points: [{"title": "Early access", "body": "Be among the first in Europe and the US to wear enerG+, before it is everywhere."}, {"title": "Fast-growing in Asia", "body": "In under two years ECentra opened offices in Singapore and Jakarta to keep up with demand."}, {"title": "Personal from day one", "body": "As one of the first partners outside Asia, we order with you personally and help you find your size."}],
      cta: "Be one of the first" },
    meta: {
      title: "enerG+ graphene clothing: socks, leggings & tee",
      description:
        "Graphene wellness wear by ECentra with terahertz patches: feel energised, light and fresh all day. Socks, leggings and a T-shirt, delivered across the EU.",
    },
    eyebrow: "enerG+ by ECentra · in Europe through Nordora Vital",
    title: "The fabric that works while you do.",
    lead: "Wellness wear with graphene in the yarn, made to feel good all day. Socks, pants and a shirt that hold on to your own warmth, breathe with you and carry built-in terahertz patches, from the first coffee to the last page of the evening.",
    primaryCta: "Explore the range",
    secondaryCta: "Request an order",
    activeTitle: "More than a good shirt and a pair of socks",
    activeLead:
      "Most clothing just sits on your skin. enerG+ is made from an active fabric: graphene is built into the yarn itself, so the textile takes part in how your clothes feel, all day.",
    activePoints: [
      {
        "title": "Wake up to more energy",
        "body": "Your morning walk feels lighter. The socks are soft, springy and breathable, so you just keep going.",
        "cta": "Find your Power Socks Plus",
        "product": "power-socks-plus"
      },
      {
        "title": "Shoulders that let go",
        "body": "Long day at the desk? Two soft terahertz patches sit right at the shoulders, below the collar. Many wearers say their neck and shoulders feel loose and easy.",
        "cta": "Discover the Power Shirt",
        "product": "power-shirt"
      },
      {
        "title": "Light legs, even after a long flight",
        "body": "Silky, supportive leggings with graphene zones and two patches at the lower back. Step off the plane feeling light.",
        "cta": "Discover the Power Pants",
        "product": "power-pants"
      },
      {
        "title": "Sleep in it. Wake up refreshed.",
        "body": "Soft and non-binding, made to stay on overnight. Cosy, even warmth from your own body and a fresh start to the morning.",
        "cta": "Find your Power Socks Plus",
        "product": "power-socks-plus"
      },
      {
        "title": "Fresh from the gym to the last train home",
        "body": "Antibacterial, odour-resistant fabric with a silky, cool touch. It breathes when you move and stays fresh when you don't.",
        "cta": "Discover the Power Shirt",
        "product": "power-shirt"
      },
      {
        "title": "Terahertz patches, placed where it counts",
        "body": "Small, soft terahertz patches sit exactly where you want to feel your best: at the shoulders below the collar, at the lower back in the pants, under the sole in the socks. Terahertz is the gentle, invisible band between infrared and microwaves. Together with the graphene fabric, it's what makes enerG+ more than a warm layer. Most people simply notice that they feel lighter, looser and more energised.",
        "cta": "How the technology works",
        "product": "technology"
      }
    ],
    rangeTitle: "The range",
    rangeLead: "Three pieces that work on their own and even better together.",
    dayTitle: "A day in enerG+",
    dayLead: "Made to be worn, not saved for special occasions.",
    day: [
      {
        "time": "07:00",
        "title": "Morning",
        "body": "Socks on before the first coffee. A fresh, light start to the day."
      },
      {
        "time": "09:00",
        "title": "Work",
        "body": "Desk, meetings, a day on your feet: shoulders feel relaxed and the fit stays comfortable for hours."
      },
      {
        "time": "13:00",
        "title": "Travel",
        "body": "Long flights and drives: shoes off, socks and pants on, and legs that feel light when you arrive."
      },
      {
        "time": "18:00",
        "title": "Move",
        "body": "A walk by the sea, the gym, the yoga mat. Shirt and pants breathe and move with you."
      },
      {
        "time": "22:00",
        "title": "Evening",
        "body": "Soft enough to stay in. Many people keep the socks on overnight and wake up feeling rested."
      }
    ],
    techTitle: "What graphene does in a fabric",
    techBody:
      "Ordinary warm clothes only insulate. Graphene-infused yarn absorbs your body heat and re-emits it as far infrared back towards the skin, and soft terahertz patches sit at the shoulders, lower back or sole. Here is the science, explained plainly and with sources.",
    techCta: "How the technology works",
    trustTitle: "Why buy through Nordora Vital",
    trust: [
      { title: "Personal advice", body: "Sizing, colours and what to wear when: we answer in English, German, Latvian and Turkish." },
      { title: "Clear prices", body: "ECentra's prices, converted to euro at the ECB rate, with no hidden margin on top." },
      { title: "Honest information", body: "We tell you what the fabric does and what we can't promise. No miracle claims." },
    ],
    orderTitle: "How ordering works",
    orderBody:
      "We don't run a web shop. Send us an order request with your sizes and colours; we get in touch to arrange a short online call and place the order with ECentra together with you.",
    faqTitle: "Quick answers",
    faq: [
      {
        q: "What is enerG+?",
        a: "enerG+ is a wellness-wear line from the Malaysian company ECentra: socks, pants and a t-shirt knitted with graphene-infused yarn and fitted with small terahertz patches. Nordora Vital in Latvia is an independent ECentra member: we advise you and place your order with ECentra for you, anywhere in the EU.",
      },
      {
        q: "Is enerG+ a medical product?",
        a: "No. enerG+ is clothing. It is made for comfort, warmth and an active everyday life, and it isn't intended to diagnose, treat or prevent any disease.",
      },
      {
        q: "How do I order?",
        a: "Fill in the order request with the products, sizes and colours you want. We then get in touch and place the order together with you in a short online call. You see the final price before you pay.",
      },
      {
        q: "Why are prices in Malaysian ringgit?",
        a: "ECentra is based in Kuala Lumpur and sets its prices in ringgit. We show the euro equivalent at the current European Central Bank rate so you always know what to expect.",
      },
      {
        "q": "How does enerG+ feel to wear?",
        "a": "Light, silky and fresh. Many wearers say they feel more energised, their shoulders feel relaxed in the Power Shirt, their legs feel light in the Power Pants and socks, and nights feel more restful. Experiences are personal; enerG+ is clothing, not a treatment."
      }
    ],
    journalTitle: "From the journal",
    journalLead: "Plain-language guides on graphene clothing, far infrared, terahertz, sleep, travel and active living.",
    heroAlt: "A couple walking briskly along a Baltic beach at golden hour in enerG+ Power Shirts and Power Pants",
    eveningAlt: "A couple relaxing on a sofa in the evening wearing enerG+ socks",
    parkAlt: "Couple walking briskly through an autumn park in Riga, wearing enerG+",
  },
  products: {
    "power-socks-plus": {
      name: "Power Socks Plus",
      tagline: "Light steps and fresh feet, from morning to night.",
      answer: "enerG+ Power Socks Plus are graphene-infused socks by ECentra (80% nylon, 20% LYCRA®) with a thin terahertz patch bonded to the sole and an antibacterial, odour-resistant finish. Made to wear day and night, they keep feet feeling light, fresh and comfortably warm. Black or grey, sizes M–XL; sold in the EU through Nordora Vital.",
      summary: "Graphene-infused socks with a terahertz patch in the sole and an antibacterial finish.",
      meta: {
        title: "Graphene socks with terahertz patch | enerG+ Power Socks",
        description:
          "enerG+ Power Socks Plus: graphene-infused LYCRA® socks with a terahertz patch on the sole. Light steps, fresh feet, day and night. Sizes M–XL, EU delivery.",
      },
      intro: [
        "The piece most people start with, and the one they don't take off. Power Socks Plus are knitted from a graphene-infused nylon and LYCRA® yarn that holds on to the warmth your feet give off and spreads it evenly.",
        "Under each foot sits a small terahertz patch. An antibacterial finish helps the socks stay fresh through long days, flights and nights.",
      ],
      moments: [
        {
          "title": "All day, every day",
          "body": "From the first coffee to the last errand: light, springy steps and feet that feel fresh."
        },
        {
          "title": "Long days on your feet",
          "body": "Shop floor, hospital corridor, classroom: a snug, supportive knit that stays comfortable."
        },
        {
          "title": "Flights and long drives",
          "body": "Shoes off, socks on. Arrive with feet and legs that feel light."
        },
        {
          "title": "A restful night",
          "body": "Soft and non-binding enough to sleep in. Wake up feeling refreshed."
        }
      ],
      features: [
        { title: "Graphene-infused yarn", body: "80% nylon, 20% LYCRA®, with graphene built into the fibre: it absorbs and re-emits far-infrared warmth from your body." },
        { title: "Terahertz patch under the foot", body: "A small patch is integrated into the sole of each sock." },
        { title: "Antibacterial finish", body: "Helps the socks stay fresh during long wear." },
        { title: "Snug, stretchy fit", body: "LYCRA® keeps the fit close without pinching, from the toes to mid-calf." },
      ],
      feel: [
        "Light",
        "Fresh",
        "Snug",
        "Breathable",
        "Cosy"
      ],
      wear: [
        "Put them on in the morning and keep them on through the day.",
        "Fine to wear overnight if you like warm feet in bed.",
        "Wash after each day of wear, see care below.",
      ],
      imageAlts: [
        "Woman making tea in a bright kitchen, wearing black enerG+ Power Socks Plus",
        "Man reading on a long flight with his shoes off and legs up, wearing black enerG+ socks",
        "Close-up of feet in black enerG+ socks with the terahertz patch visible on the sole",
        "Man working at his desk at home in black enerG+ socks, the sole patch visible",
        "ECentra product photo of an enerG+ Power Sock Plus with the sole patch",
      ],
      packAlt: "enerG+ Power Socks Plus packaging",
      faq: [
        { q: "Which size do I need?", a: "M fits UK 4–7 (feet 23–27 cm), L fits UK 7–11 (26–30 cm), XL fits UK 10–13 (28–31 cm). Between sizes, choose by foot length." },
        { q: "Can I sleep in them?", a: "Yes. They are soft and non-binding, and ECentra lists night wear as one of the recommended uses." },
        { q: "Are they compression socks?", a: "No. They have a snug, supportive fit but are not graduated medical compression stockings." },
        { q: "Can I put them in the washing machine?", a: "A gentle cold cycle with mild detergent is fine. Skip fabric softener and the dryer." },
      ],
    },
    "power-pants": {
      name: "Power Pants",
      tagline: "Silky, cool and supportive. Legs that feel light all day.",
      answer: "enerG+ Power Pants are full-length graphene leggings by ECentra in Silky Cool fabric (75% nylon, 25% elastane) with reinforced graphene zones at the knees and seat and two terahertz patches at the back waistband. The close, supportive fit keeps legs feeling light and fresh through work, training and travel. Black, sizes M–5XL.",
      summary: "Graphene-infused leggings with reinforced graphene zones at knees and seat and two terahertz patches.",
      meta: {
        title: "Graphene leggings with terahertz patches | enerG+ Pants",
        description:
          "enerG+ Power Pants: silky-cool graphene leggings with reinforced zones and two terahertz patches. Legs feel light and supported. Sizes M–5XL, EU delivery.",
      },
      intro: [
        "Power Pants are full-length leggings in ECentra's \"Silky Cool\" fabric: 75% nylon and 25% elastane, infused with graphene. They feel cool and smooth against the skin and give a close, shaping fit.",
        "Inside, a reinforced graphene print covers the knees and the seat, where you move the most. Two terahertz patches sit at the back waistband.",
      ],
      moments: [
        {
          "title": "All day, every day",
          "body": "At work, at home, out and about: a second-skin fit that lets you move freely and easily."
        },
        {
          "title": "Walking, yoga and training",
          "body": "Stretches with every movement and stays in place, so your body feels loose and relaxed."
        },
        {
          "title": "Travel days",
          "body": "Under loose trousers on a long flight or drive. Legs feel light when you arrive."
        },
        {
          "title": "Evenings and nights",
          "body": "Silky enough to wear all evening and comfortable overnight. Wake up feeling refreshed."
        }
      ],
      features: [
        { title: "Silky Cool graphene fabric", body: "Graphene-infused nylon and elastane: smooth, cool to the touch and breathable." },
        { title: "Reinforced graphene zones", body: "A honeycomb graphene print on the inside at the knees and across the seat." },
        { title: "Terahertz patches", body: "Two thin patches bonded at the back waistband." },
        { title: "Shaping fit", body: "High waist and firm stretch for a smooth silhouette." },
      ],
      feel: [
        "Light",
        "Cool touch",
        "Silky",
        "Supportive",
        "Free to move"
      ],
      wear: [
        "Choose your size by hip measurement; the fit is meant to be close.",
        "Wear them on their own or as a base layer.",
      ],
      imageAlts: [
        "Woman holding a low lunge in a bright studio in black enerG+ Power Pants",
        "Woman walking on a pine forest path in black enerG+ Power Pants",
        "Man Nordic walking on a frosty coastal morning in black enerG+ Power Pants under shorts",
        "Black enerG+ Power Pants folded on a table, the waistband turned down to show the two terahertz patches inside at the back",
      ],
      packAlt: "enerG+ Power Pants packaging",
      faq: [
        { q: "How do Power Pants fit?", a: "Close and shaping. Measure your hips at the widest point and pick the size from the hip chart (M 88–95 cm up to 5XL 141–150 cm)." },
        { q: "Are they only for women?", a: "No. The cut is unisex; many men wear them as tights for walking, running or under trousers in winter." },
        { q: "Are they compression leggings?", a: "They have a firm, shaping fit but are not medical compression garments." },
      ],
    },
    "power-shirt": {
      name: "Power Shirt",
      tagline: "Relaxed shoulders, fresh all day, ready for anything.",
      answer: "enerG+ Power Shirt is a graphene T-shirt by ECentra in Silky Cool fabric (87% nylon, 13% elastane) with an antibacterial honeycomb graphene lining and two terahertz patches at the shoulder points under the collar. Light, breathable and odour-resistant, it keeps you feeling fresh and your shoulders relaxed from training to a long day at work. Graphite Black or Celadon Green, sizes S–3XL.",
      summary: "Graphene-infused t-shirt with an antibacterial honeycomb lining and two terahertz patches below the collar.",
      meta: {
        title: "Graphene T-shirt with terahertz patches | enerG+ Shirt",
        description:
          "enerG+ Power Shirt: graphene tee with an antibacterial honeycomb lining and two terahertz patches under the collar for relaxed shoulders. Sizes S–3XL.",
      },
      intro: [
        "From the outside it's a clean, well-cut t-shirt. Inside, a graphene and antibacterial honeycomb lining covers the front and the upper back, and two soft terahertz patches sit at the shoulder points, just below the collar.",
        "The fabric is ECentra's Silky Cool knit: 87% nylon and 13% elastane, infused with graphene. Light, stretchy and breathable, for the run, the gym or a full day at work.",
      ],
      moments: [
        {
          "title": "All day, every day",
          "body": "Desk, garden, errands: a light tee you'll reach for every morning. Shoulders feel relaxed."
        },
        {
          "title": "Runs, gym and training",
          "body": "Light, breathable and quick to dry. Stretches with every movement."
        },
        {
          "title": "Travel and long days",
          "body": "Fresh and odour-resistant from the first meeting to the last train home."
        },
        {
          "title": "Restful nights",
          "body": "Soft and smooth enough to sleep in. Wake up feeling refreshed."
        }
      ],
      features: [
        { title: "Silky Cool graphene fabric", body: "87% nylon and 13% elastane with graphene in the yarn." },
        { title: "Honeycomb lining", body: "Reinforced graphene and antibacterial coating inside the front and upper back." },
        {"title": "Two terahertz patches at the shoulders", "body": "Bonded inside at the shoulder points below the collar. Many wearers say their neck and shoulders feel loose and relaxed."},
        { title: "Two colours", body: "Graphite Black and Celadon Green, with a small ECentra mark on the chest." },
      ],
      feel: [
        "Relaxed",
        "Light",
        "Fresh",
        "Stretch",
        "Breathable"
      ],
      wear: [
        "The shirts use UK sizing and run small: measure the chest and go one or two sizes up, especially for men.",
        "Wear it as a top layer or base layer.",
        "Wash inside out on a gentle cycle to protect the lining.",
      ],
      imageAlts: [
        "Man running on a coastal path in a graphite enerG+ Power Shirt",
        "Woman stretching on a lakeside terrace in a celadon green enerG+ Power Shirt",
        "Man resting between sets in a gym in a graphite enerG+ Power Shirt",
        "Woman cycling through Riga old town in a celadon enerG+ Power Shirt",
        "Celadon enerG+ Power Shirt turned inside out, showing the honeycomb graphene lining and the two patches below the collar",
        "ECentra product views of the Celadon Power Shirt showing the honeycomb lining and patches",
        "ECentra product views of the Graphite Black Power Shirt showing the lining and patches",
      ],
      packAlt: "enerG+ Power Shirt packaging",
      faq: [
        { q: "How does the Power Shirt fit?", a: "A regular, close athletic fit. Size S has a 48 cm half chest, 3XL 58 cm. See the full chart in the size guide." },
        { q: "Can I feel the patches?", a: "They are small, soft and flat, inside at the shoulder points below the collar. Most people don't notice them while wearing the shirt." },
        { q: "Does the lining wash out?", a: "The lining is part of the garment. Wash gently and cold, without softener, and it stays intact." },
        { q: "Is it unisex?", a: "Yes, the cut works for men and women." },
      ],
    },
  },
  technology: {
    meta: {
      title: "Graphene, far infrared & terahertz clothing explained",
      description:
        "How enerG+ works: graphene yarn that returns your body's far-infrared warmth, soft terahertz patches and fresh antibacterial fabric, explained plainly with sources.",
    },
    eyebrow: "Technology",
    title: "Active fabric, explained without the hype.",
    lead: "enerG+ combines three things: graphene-infused yarn, a silky cool knit and built-in terahertz patches. Here is what each of them is, what it does in a garment, and where the evidence stops.",
    sections: [
      {
        "id": "graphene",
        "title": "What is graphene, and what does it do in a fabric?",
        "answer": "Graphene is a single layer of carbon atoms in a honeycomb lattice: extremely thin, strong, flexible and one of the best heat conductors known. In enerG+ it is built into the yarn, so it is part of the fabric rather than a coating that washes off.",
        "body": [
          "Graphene was first isolated in 2004 at the University of Manchester, work that earned the 2010 Nobel Prize in Physics. Since then it has moved from the lab into batteries, sports equipment and textiles.",
          "In clothing it brings three things together: it spreads warmth quickly and evenly, it emits far-infrared energy when warmed by your body, and it helps the fabric resist odour-causing bacteria while staying breathable."
        ]
      },
      {
        "id": "far-infrared",
        "title": "What is far infrared, and how is it different from ordinary warm clothes?",
        "answer": "Far infrared (FIR) is the long-wavelength part of the infrared spectrum, roughly 3 to 1,000 µm. Your body constantly radiates energy in this range, mostly between about 4 and 14 µm with a peak near 9–10 µm. Ordinary warm sportswear only insulates: it traps a layer of air. A graphene-infused fabric absorbs body heat and re-emits it as far infrared back towards the skin.",
        "body": [
          "That is the real difference between enerG+ and a plain warm base layer: it is an active, emissive textile, not just insulation.",
          "The fabric doesn't produce heat of its own, and there are no batteries or wires. It works with the warmth your body already gives off, which is why wearers describe the feeling as gentle, even and natural rather than hot."
        ]
      },
      {
        "id": "terahertz",
        "title": "What is terahertz, and where are the patches?",
        "answer": "Terahertz (THz) radiation is the band between microwaves and infrared: 0.1 to 10 THz, with wavelengths from about 30 µm to 3 mm. It is non-ionising and is used in airport body scanners, in spectroscopy to identify materials, and in research for future 6G wireless networks.",
        "body": [
          "The terahertz patches in enerG+ are thin, soft, printed patches bonded flat into the garment at specific points: two at the shoulder points below the collar of the Power Shirt, two at the back waistband of the Power Pants and one on the sole of each Power Sock Plus.",
          "Terahertz science is a young and active research field. ECentra designs the patches to support everyday wellbeing; we describe what they are and where they sit, and we don't attach health promises to them."
        ]
      },
      {
        "id": "warmth-and-movement",
        "title": "How enerG+ feels in everyday life",
        "answer": "Wearers describe enerG+ by how it feels: more energised through the day, neck and shoulders that feel relaxed, legs that feel light after long hours, nights that feel more restful and a fabric that stays fresh. These are personal experiences of comfort and wellbeing, not medical effects.",
        "body": [
          "Comfort is what keeps people moving. A fabric that breathes, stays fresh and fits without pinching makes it easier to walk one more kilometre, enjoy a long flight or settle into a good night's sleep.",
          "enerG+ is clothing. We describe how it feels and what is built into it; experiences differ from person to person."
        ]
      }
    ],
    research: {
      "title": "What research says about far infrared",
      "lead": "Scientists have studied far infrared and the body for decades. The studies below are about far-infrared radiation and far-infrared textiles in general, not about enerG+, and the findings are early and mixed.",
      "items": [
        {
          "title": "Thermal and non-thermal effects",
          "body": "A 2012 review by Vatansever and Hamblin summarises laboratory and clinical studies on far infrared, describing both gentle warming and effects that researchers think may not be explained by heat alone."
        },
        {
          "title": "Skin blood flow and microcirculation",
          "body": "Researchers have measured skin blood flow during far-infrared exposure, for example in a 1987 study on the forearm (Ise et al.), and animal studies (Yu et al., 2006) have looked at skin microcirculation and nitric oxide signalling."
        },
        {
          "title": "Far-infrared textiles",
          "body": "Several research groups have tested fabrics containing far-infrared-emitting materials such as ceramics and graphene, measuring how much far infrared they give off and how wearers rate comfort and warmth."
        },
        {
          "title": "Graphene's properties",
          "body": "Graphene was first isolated in 2004 (Novoselov et al.), and its exceptional thermal conductivity was measured in 2008 (Balandin et al.)."
        },
        {
          "title": "Terahertz",
          "body": "Terahertz technology is well described in the engineering literature (Siegel, 2002), with uses in imaging, spectroscopy and communications."
        }
      ],
      "disclaimer": "This is a summary of general research, not a claim about enerG+. enerG+ is clothing, not a medical device, and is not intended to diagnose, treat or prevent any condition.",
      "sourcesTitle": "Sources",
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
      "title": "Why you'll love it",
      "items": [
        {
          "title": "Warmth that feels natural",
          "body": "Gentle, even warmth that comes from your own body, without bulk or stuffiness."
        },
        {
          "title": "Legs that feel light",
          "body": "Supportive graphene zones and patches for legs and feet that feel light at the end of the day."
        },
        {
          "title": "Relaxed shoulders",
          "body": "Patches at the shoulder points for a neck and shoulders that feel loose and relaxed."
        },
        {
          "title": "More energy",
          "body": "A light, breathable fit that keeps up with you, so you feel energised from the morning on."
        },
        {
          "title": "Restful evenings",
          "body": "Soft enough to sleep in, for nights that feel deeper and mornings that feel fresh."
        },
        {
          "title": "Fresh all day",
          "body": "Antibacterial, odour-resistant fabric that stays fresh from the gym to the last train home."
        }
      ]
    },
    difference: {
      "title": "enerG+ or an ordinary warm base layer?",
      "plain": "Ordinary warm base layer",
      "energ": "enerG+",
      "rows": [
        {
          "label": "How it keeps you warm",
          "plain": "Insulates: traps a layer of air",
          "energ": "Absorbs body heat and re-emits it as far infrared"
        },
        {
          "label": "Warmth",
          "plain": "Can feel patchy or stuffy",
          "energ": "Graphene spreads warmth evenly through the knit"
        },
        {
          "label": "Freshness",
          "plain": "Often depends on extra treatments",
          "energ": "Antibacterial, odour-resistant fabric and lining"
        },
        {
          "label": "Built in",
          "plain": "Nothing",
          "energ": "Thin terahertz patches at the shoulders, waistband or sole"
        },
        {
          "label": "Feel",
          "plain": "Varies",
          "energ": "Silky, cool-touch, breathable and lightweight"
        }
      ]
    },
    made: { eyebrow: "Made in Taiwan", title: "From graphite to fabric", lead: "The graphene in enerG+ isn't sprayed on or printed. It goes into the fibre before the yarn is spun, which is why it stays in the fabric wash after wash.",
      steps: [{"title": "Natural graphite", "body": "High-quality natural graphite is the raw material."}, {"title": "Graphene powder", "body": "It is purified and split into a fine, high-purity graphene powder."}, {"title": "Composite fibre", "body": "The powder is blended evenly into polymer fibres."}, {"title": "Functional yarn", "body": "The fibres are spun into yarn, with graphene spread all the way through."}, {"title": "Graphene fabric", "body": "The yarn is knitted into a soft, breathable fabric. The graphene is part of the structure and doesn't wash out."}],
      origin: "enerG+ is made in Taiwan, one of the world's leading centres for technical textiles. In 2022 the Taiwan Textile Research Institute (TTRI) examined the fibre under an electron microscope (SEM, 800× magnification) and documented its structure." },
    tested: { title: "Tested, with reports", lead: "ECentra has the fabric checked by independent laboratories. Two of the reports:",
      reports: [{"label": "Antibacterial performance", "title": "Grade AAAAA", "body": "The top grade for antibacterial fabrics under the Chinese textile standard GB/T 35263-2017, tested by the CTI laboratory in August 2025.", "facts": ["Report no. QD25000915", "Issued 8 August 2025"]}, {"label": "Fibre structure", "title": "TTRI microscope analysis", "body": "The Taiwan Textile Research Institute examined the fibre under a scanning electron microscope and documented its structure.", "facts": ["Issued 15 September 2022", "SEM, 800×"]}],
      note: "Ask us if you'd like to see the reports. The results describe the fabric, not effects on health." },
    researchCta: "Read more in the journal",
    glossaryTitle: "Glossary",
    glossary: [
      { term: "Graphene", definition: "A one-atom-thick layer of carbon in a honeycomb lattice; a very good heat conductor." },
      { term: "Far infrared (FIR)", definition: "Long-wavelength infrared radiation (roughly 3–1000 µm) given off by all warm objects, including the human body." },
      { term: "Terahertz (THz)", definition: "Electromagnetic waves between microwaves and infrared, 0.1–10 THz." },
      { term: "LYCRA®", definition: "A branded elastane fibre from The LYCRA Company, used for stretch and recovery." },
    ],
    notTitle: "What we don't claim",
    notList: [
      "enerG+ doesn't treat, cure or prevent any illness or condition.",
      "It isn't a medical compression garment.",
      "It doesn't replace medical advice, medication or therapy.",
      "Personal experiences differ; we don't promise specific results.",
    ],
    macroAlt: "Macro photograph of the inside of a Power Shirt: honeycomb graphene lining and a small gold terahertz patch",
  },
  howToWear: {
    meta: {
      title: "How to wear enerG+: day, night, sport and travel",
      description:
        "Get the most from enerG+ graphene clothing: routines for work, training, flights and sleep, your first week, layering and gentle care that keeps it fresh.",
    },
    eyebrow: "How to wear",
    title: "Wear it every day. That's the point.",
    lead: "enerG+ is made for everyday life, not for the back of the drawer. Here's how people build it into their day, and how to keep it in good shape.",
    routinesTitle: "Everyday routines",
    routines: [
      {
        "title": "The long working day",
        "product": "Power Socks Plus + Power Shirt",
        "body": "Put them on in the morning and keep them on until evening. Feet feel fresh and shoulders relaxed, at the desk or on your feet."
      },
      {
        "title": "The flight, train or long drive",
        "product": "Power Socks Plus + Power Pants",
        "body": "Pants under loose trousers, socks on; take your shoes off once you're seated and move your feet now and then. Legs feel light when you arrive."
      },
      {
        "title": "The morning workout",
        "product": "Power Shirt + Power Pants",
        "body": "A full set for running, walking, the gym or yoga. The fabric breathes, stays fresh and moves with you."
      },
      {
        "title": "The restful night",
        "product": "Power Socks Plus",
        "body": "Slip them on after an evening walk and keep them on overnight. Wake up feeling refreshed."
      }
    ],
    firstWeekTitle: "Your first week",
    firstWeek: [
      "Start with a full day of wear and notice how light your legs and feet feel in the evening.",
      "Try the socks or the shirt for one night and notice how rested you feel in the morning.",
      "Wear the shirt on a long desk day and notice how your shoulders feel.",
      "Wash after every full day of wear.",
      "Note what you enjoy most. Everyone's experience is personal."
    ],
    layeringTitle: "Layering",
    layering: [
      { title: "Base layer", body: "Power Pants and the Power Shirt work under everyday clothes." },
      { title: "On their own", body: "In summer or for sport, wear the set as your outer layer." },
      { title: "In winter", body: "Under a ski or hiking layer, the graphene knit adds warmth without bulk." },
    ],
    careTitle: "Washing and care",
    careLead: "Taken from ECentra's care label. Treated this way, the fabric keeps its feel and function.",
    patchTip: { title: "Look after the patch in your socks", body: "The graphene is in the yarn and lasts as long as you care for the sock. The terahertz patch on the sole can wear from friction in tight sports or golf shoes, so wear a thin ankle sock over your Power Socks Plus there. Hand washing in the evening is gentlest: let them drip-dry overnight, out of strong sun, and they're ready in the morning." },
    whenNotTitle: "When to check with your doctor first",
    whenNot: [
      "If you have a diagnosed circulation, vein or heart condition.",
      "If you have diabetes and reduced sensation in your feet.",
      "On broken, irritated or healing skin.",
      "If you are pregnant and unsure.",
    ],
    travelAlt: "Travel flat-lay with folded enerG+ shirts, Power Pants, socks and a passport",
    winterAlt: "Woman by a snowy window with tea and enerG+ socks",
  },
  sizes: {
    meta: {
      title: "enerG+ size guide: graphene socks, leggings, T-shirt",
      description:
        "Find your enerG+ size: Power Socks Plus by foot length (M–XL), Power Pants by hip (M–5XL) and Power Shirt by chest (S–3XL). ECentra charts in centimetres.",
    },
    eyebrow: "Size guide",
    title: "Find your size.",
    lead: "All charts come from ECentra. Measurements are in centimetres. If you're unsure, send us your measurements with the order request and we'll advise.",
    socksTitle: "Power Socks Plus",
    socksHow: "Stand on a sheet of paper, mark your heel and longest toe and measure the distance.",
    pantsTitle: "Power Pants",
    pantsHow: "Measure around the widest part of your hips, with your feet together.",
    shirtTitle: "Power Shirt",
    shirtHow: "Lay a t-shirt that fits you well flat and measure straight across the chest, armpit to armpit. ECentra's shirts use UK sizing and run small, so most people, and men in particular, go one or two sizes up.",
    between: "Between two sizes? For a closer, more supportive feel choose the smaller size; for a relaxed fit, the larger one.",
    wearers: {
      title: "What wearers say about the fit",
      lead: "Early feedback from our first wearers in the USA and Canada. Use it together with the charts above.",
      items: [
        "Power Shirt and Power Pants run small. Compared with their usual clothing size, most wearers went up two to three sizes.",
        "Men in particular size up generously: a man who usually wears L found the XL shirt far too snug and would choose 3XL next time.",
        "Like it close? One size up from your usual gives a snug fit that still feels comfortable all day.",
        "Socks: go by foot length. If your foot sits in the upper half of a size, choose the next size up.",
        "Power Pants: most people order one or two sizes above their usual size.",
        "Socks, as a rough guide by height: most women wear M, men around 1.75 m (5'9\") fit M or L, and men from about 1.83 m (6 ft) usually wear XL. Foot length decides.",
        "Still unsure? Send us your measurements with the order request and we'll advise.",
      ],
    },
    headers: {
      size: "Size",
      uk: "UK shoe",
      eu: "EU shoe",
      foot: "Foot length",
      hip: "Hip",
      chest: "Half chest",
      length: "Length",
      armhole: "Armhole",
      sleeve: "Sleeve",
    },
    unitToggle: { label: "Units", cm: "cm", inch: "inches" },
    unit: "cm",
  },
  faq: {
    meta: {
      title: "enerG+ FAQ: graphene clothing questions answered",
      description:
        "Clear answers on enerG+ graphene clothing: how it feels, terahertz patches, wearing it overnight, sizes, washing, prices in EUR and MYR, ordering in the EU.",
    },
    eyebrow: "FAQ",
    title: "Questions, answered.",
    lead: "Can't find yours? Ask us, we reply personally.",
    groups: [
      {
        title: "The product",
        items: [
          { q: "What is enerG+?", a: "A wellness-wear line by ECentra (Malaysia): Power Socks Plus, Power Pants and Power Shirt, knitted with graphene-infused yarn and fitted with terahertz patches. The garments are made in Taiwan." },
          { q: "Who is ECentra?", a: "ECentra Sdn Bhd is the Malaysian company behind enerG+, founded on 1 June 2024 in Kuala Lumpur, with offices in Singapore and Jakarta. Its CEO is Marcus Saw. Nordora Vital is an independent ECentra partner." },
          { q: "Has the fabric been tested?", a: "Yes. In August 2025 the CTI laboratory rated an enerG+ fabric sample Grade AAAAA, the top grade for antibacterial textiles under the standard GB/T 35263-2017. In 2022 the Taiwan Textile Research Institute documented the fibre structure under an electron microscope." },
          { q: "What does graphene do in clothing?", a: "It conducts heat very well, so warmth spreads evenly through the fabric, and it emits far-infrared energy when warmed by your body." },
          { q: "What is the terahertz patch?", a: "A small flat patch built into each garment: in the sole of the socks, at the waistband of the pants and below the collar of the shirt." },
          { q: "Is enerG+ a medical device?", a: "No. It is clothing for comfort and an active everyday life. It isn't intended to diagnose, treat or prevent any disease." },
          { q: "Does enerG+ heat up by itself?", a: "No. There are no batteries or wires. The fabric works with the warmth your own body produces." },
          {
            "q": "How does enerG+ feel to wear?",
            "a": "Light, silky and fresh. Many wearers say they feel more energised, their shoulders feel relaxed in the Power Shirt, their legs feel light in the Power Pants and socks, and nights feel more restful. Experiences are personal; enerG+ is clothing, not a treatment."
          },
          {
            "q": "Is the fabric antibacterial?",
            "a": "Yes. The socks have an antibacterial finish and the Power Shirt an antibacterial honeycomb lining, which help the garments resist odour and stay fresh through long days."
          }
        ],
      },
      {
        title: "Wearing and care",
        items: [
          { q: "Can I wear enerG+ overnight?", a: "Yes. The socks in particular are soft enough to sleep in, and ECentra lists night wear as a recommended use." },
          { q: "How do I wash enerG+?", a: "Cold, gentle wash with mild detergent; no softener, no bleach, no long soaking, no tumble dryer, no ironing. Dry in the shade." },
          { q: "Does the graphene wash out?", a: "No. The graphene is blended into the fibre before the yarn is spun, so it is part of the fabric, not a coating. Gentle washing without softener keeps the fabric performing for a long time." },
          { q: "How do I protect the patch on the sock sole?", a: "In tight sports or golf shoes, wear a thin ankle sock over your Power Socks Plus. It stops the patch rubbing against the shoe, so it stays like new for longer." },
          { q: "Is it suitable for sensitive skin?", a: "The fabrics are smooth nylon blends. If you react to synthetic fibres or elastane, try a short wear first, and don't wear it on broken skin." },
        ],
      },
      {
        title: "Prices and ordering",
        items: [
          { q: "Why are prices shown in ringgit?", a: "ECentra is based in Malaysia and sets prices in MYR. We convert them to euro at the daily ECB reference rate and show the date and rate." },
          { q: "Can I become an ECentra member?", a: "Yes, anyone can join. The partner page explains how it works, and we help you register." },
          { q: "Can I buy directly on this website?", a: "Not yet. Send an order request; we then place the order with ECentra together with you in a short online call." },
          { q: "Can I return enerG+?", a: "For hygiene reasons, worn garments cannot be returned, so check the size guide or ask us before ordering. If something arrives faulty or in the wrong size or colour, tell us within 7 days of delivery, with a photo, and we arrange a replacement through ECentra." },
          { q: "Do you deliver outside Latvia?", a: "Yes. We can place orders for customers anywhere in the EU. Delivery time and cost are confirmed with your order." },
        ],
      },
    ],
  },
  order: {
    meta: {
      title: "Buy enerG+ graphene clothing in Latvia and the EU",
      description:
        "Order enerG+ graphene socks, leggings and T-shirts in Europe through Nordora Vital: a short personal call, prices in euro, EU delivery. Pay only once you agree.",
    },
    eyebrow: "Order",
    title: "Request your order.",
    lead: "We don't sell through a web shop. Tell us what you'd like; we get in touch and place your order with ECentra together with you in a short online call. Nothing is charged until you confirm.",
    steps: [
      { title: "1. Send your request", body: "Products, colours, sizes and your contact details." },
      { title: "2. We arrange a short call", body: "Usually within one working day, at a time that suits you." },
      { title: "3. We order together", body: "In the call we go through sizes, the final euro price and delivery, and place your order. You pay only once you're happy." },
      { title: "4. Delivered to you", body: "We track the order and stay your contact for questions." },
    ],
    pricesTitle: "Prices",
    pricesLead: "ECentra list prices in Malaysian ringgit, with the euro equivalent at today's ECB rate.",
    packageOffer: {
      eyebrow: "Best value",
      title: "The enerG+ Performance Wear Package",
      lead: "Everything to wear enerG+ from morning to night: two Power Shirts, two Power Pants and three pairs of Power Socks Plus, with the socks included free.",
      items: ["2 × Power Shirt, in the colours you like", "2 × Power Pants", "3 pairs of Power Socks Plus, free"],
      why: "With two of each, one is always ready to wear while the other is in the wash, so you can enjoy enerG+ every day and every night. And you pay around 30% less than for the same pieces bought one by one.",
      priceLabel: "Package price",
      singles: "Bought one by one: {amount}",
      save: "You save {amount}, about {pct}%.",
      registration: "Your ECentra registration comes with the package. We set it up with you personally in our call.",
      cta: "Choose the package",
    },
    form: {
      title: "Order request",
      itemsTitle: "Your items",
      product: "Product",
      colour: "Colour",
      size: "Size",
      quantity: "Qty",
      addItem: "Add another item",
      removeItem: "Remove item",
      choose: "Choose…",
      bundle: "Set of 2",
      memberStatus: "ECentra membership",
      memberOptions: {
        none: "Not a member",
        member: "I'm already an ECentra member",
        join: "I'd like to hear about membership",
      },
      memberId: "Member ID (if you have one)",
      address: "Delivery address",
      addressHelp: "We only use it for this order.",
      summary: "Estimated total",
      estimate: "Indicative, at today's ECB rate, before delivery. The final price is confirmed when we order together.",
      sizeUnsure: "Not sure, please advise",
      sizeUnsureValue: "not sure",
      sizeGuide: "Size guide",
      memberToggle: "Already an ECentra member, or curious about membership?",
      package: {
        title: "Performance Wear Package",
        summary: "2 Power Shirts · 2 Power Pants · 3 pairs of Power Socks Plus, free",
        add: "Add the Performance Wear Package",
        remove: "Remove package",
        shirtColours: "Shirt colours",
        shirtSize: "Shirt size",
        pantsSize: "Pants size",
        socksSize: "Sock size",
        socksColour: "Sock colour",
        error: "Please choose the shirt, pants and sock sizes for your package.",
      },
      firstName: "First name",
      lastName: "Last name",
      email: "Email",
      phone: "Phone (optional)",
      country: "Country",
      addressFields,
      message: "Anything else? (optional)",
      messagePlaceholder: "Questions about sizes, delivery date, gift wrapping…",
      consent: "I agree that Nordora Vital may use my details to handle this order request and contact me about it.",
      privacyLink: "Privacy policy",
      submit: "Send order request",
      sending: "Sending…",
      successTitle: "Thank you, your request has arrived.",
      successBody: "We'll get in touch, usually within one working day, to arrange a short online call. In the call we place your order together. Nothing is ordered or charged until you agree.",
      errorBody: "Your request couldn't be sent. Please try again, or email us at info@nordoravital.com.",
      required: "required",
      errors: {
        firstName: "Please enter your first name.",
        lastName: "Please enter your last name.",
        email: "Please enter a valid email address.",
        ...addressErrors,
        consent: "Please confirm so we can process your request.",
        items: "Please choose product, colour and size for every item.",
      },
    },
    afterTitle: "Good to know",
    after: [
      "Before anything is ordered, we go through your order together in a short online call.",
      "Worn garments can't be returned for hygiene reasons; ask us about sizing first.",
      "Nordora Vital SIA is an independent ECentra member. enerG+ is a trademark of ECentra.",
    ],
    sellerNote: "Seller of record and order handling: Nordora Vital SIA, Ādaži, Latvia.",
  },
  membership: {
    about: { title: "About ECentra", lead: "enerG+ is developed and sold by ECentra Sdn Bhd, a Malaysian company founded on 1 June 2024. Nordora Vital is an independent ECentra partner in Europe.", facts: [{"label": "Founded", "value": "1 June 2024"}, {"label": "Head office", "value": "Kuala Lumpur, Malaysia"}, {"label": "CEO", "value": "Marcus Saw"}, {"label": "Offices", "value": "Singapore and Jakarta"}, {"label": "Made in", "value": "Taiwan"}] },
    meta: {
      title: "Share enerG+ and earn with it: become a partner",
      description:
        "Love how enerG+ feels? Become an ECentra partner through Nordora Vital, recommend it to friends, family and clients, and earn with it. We help you get started.",
    },
    eyebrow: "Become a partner",
    title: "Share the joy of enerG+.",
    lead: "Love how enerG+ feels? Recommend it to friends, family and clients, and earn with it as an ECentra partner. We register you personally and help you get started.",
    cta: "Find out more",
    howTitle: "How it works",
    how: [
      { title: "We register you", body: "Personally, with ECentra, with Nordora Vital as your sponsor." },
      { title: "We stay your contact", body: "Questions, first orders, getting started: one person to talk to, in your language." },
      { title: "You share what you enjoy", body: "Tell the people around you about the clothing you love, at your own pace." },
    ],
    askTitle: "Find out more",
    askLead: "Send us a few details and we'll get in touch for a relaxed, no-obligation chat.",
    form: {
      title: "Ask about becoming a partner",
      interest: "I'd like to",
      interestOptions: {
        prices: "Share enerG+ with friends and family",
        business: "Recommend it to my clients too",
        unsure: "Simply find out more for now",
      },
      sponsorNote: "Nordora Vital SIA will be registered as your sponsor with ECentra.",
      address: "Your address",
      addressHelp: "We need it to register you with ECentra.",
      birthYear: "Year of birth (optional)",
      birthYearHelp: "ECentra registers adults only.",
      languagesLabel: "Preferred language for our call",
      firstName: "First name",
      lastName: "Last name",
      email: "Email",
      phone: "Phone",
      country: "Country",
      addressFields,
      message: "Questions or comments (optional)",
      messagePlaceholder: "",
      consent: "I agree that Nordora Vital may use my details to contact me about becoming an ECentra partner.",
      privacyLink: "Privacy policy",
      submit: "Find out more",
      sending: "Sending…",
      successTitle: "Thank you, we'll be in touch.",
      successBody: "We'll contact you within one or two working days to tell you more. Nothing is registered without your agreement.",
      errorBody: "Your request couldn't be sent. Please try again, or email us at info@nordoravital.com.",
      required: "required",
      errors: {
        firstName: "Please enter your first name.",
        lastName: "Please enter your last name.",
        email: "Please enter a valid email address.",
        ...addressErrors,
        consent: "Please confirm so we can contact you.",
        items: "",
      },
    },
    note: "Nordora Vital SIA is an independent ECentra member. What you earn depends on your own sharing and isn't guaranteed. You can cancel within 10 working days of registering.",
  },
  journal: {
    meta: {
      title: "Graphene clothing journal: guides and wellbeing",
      description:
        "Plain-language guides on graphene clothing, far-infrared textiles, terahertz patches, sleep, travel and active living, from Nordora Vital, enerG+ in Europe.",
    },
    eyebrow: "Journal",
    title: "Clear answers about wellness wear.",
    lead: "Graphene clothing is new and little is written about it in plain language. These guides explain the materials, the science and the everyday side, honestly.",
    minutes: "min read",
    published: "Published",
    updated: "Updated",
    sources: "Sources",
    keyTakeaways: "In short",
    related: "Keep reading",
    backToJournal: "All articles",
    productsTitle: "From the enerG+ range",
  },
};
