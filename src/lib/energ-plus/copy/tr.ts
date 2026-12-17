import type { AddressFieldsCopy, EnergCopy, FormCommonCopy } from "./types";

const addressFields: AddressFieldsCopy = {
  street: "Sokak / Cadde",
  houseNumber: "Bina no.",
  line2: "Daire, kat vb. (isteğe bağlı)",
  postalCode: "Posta kodu",
  zip: "ZIP kodu",
  optional: "(isteğe bağlı)",
  city: "Şehir",
  state: "Eyalet",
  choose: "Seçin…",
};

const addressErrors: Pick<FormCommonCopy["errors"], "country" | "street" | "houseNumber" | "postalCode" | "zip" | "city" | "state"> = {
  country: "Lütfen ülkenizi seçin.",
  street: "Lütfen sokak veya cadde adını girin.",
  houseNumber: "Lütfen bina numarasını girin.",
  postalCode: "Lütfen geçerli bir posta kodu girin.",
  zip: "Lütfen geçerli bir ZIP kodu girin.",
  city: "Lütfen şehrinizi girin.",
  state: "Lütfen eyaletinizi seçin.",
};

const careList = [
  "Elde veya hassas programda, soğuk suda, yumuşak bir deterjanla yıkayın.",
  "Yumuşatıcı ve çamaşır suyu kullanmayın: liflerin üzerini kaplarlar.",
  "Uzun süre suda bekletmeyin.",
  "Doğrudan güneş ışığından uzakta, gölgede, sererek veya asarak kurutun.",
  "Kurutma makinesine atmayın, kuru temizleme yaptırmayın, ütülemeyin.",
];

export const tr: EnergCopy = {
  brandLine: "Grafenli wellness giyim. Sizin temponuza ayak uydurmak için tasarlandı.",
  nav: {
    label: "enerG+ gezinme menüsü",
    overview: "Genel bakış",
    products: "Ürünler",
    technology: "Teknoloji",
    howToWear: "Kullanım ve bakım",
    sizes: "Beden rehberi",
    faq: "SSS",
    order: "Sipariş",
    membership: "İş ortağı olun",
    journal: "Blog",
  },
  breadcrumbHome: "Nordora Vital",
  colours: {
    black: "Siyah",
    grey: "Gri",
    "graphite-black": "Grafit Siyahı",
    "celadon-green": "Seladon Yeşili",
  },
  ui: {
    explore: "Keşfedin",
    viewProduct: "Ürünü görüntüle",
    orderCta: "Sipariş talebi gönderin",
    orderThis: "Bunu sipariş edin",
    memberCta: "İş ortağı olun",
    readMore: "Devamını okuyun",
    composition: "Kumaş",
    colours: "Renkler",
    sizes: "Bedenler",
    discs: "Terahertz yamaları",
    origin: "Üretim yeri",
    infused: "grafen katkılı",
    madeFor: "Kimler ve hangi anlar için",
    builtIn: "İçinde neler var",
    howItFeels: "Tende hissi",
    wearing: "Kullanım",
    care: "Bakım",
    sizeGuide: "Beden rehberi",
    questions: "Sorular",
    related: "Seti tamamlayın",
    illustrative: "Yaşam tarzı görselleri temsilidir.",
    onThisPage: "Bu sayfada",
    inShort: "Kısaca",
    noPayment: "Şimdi ödeme yok. Genellikle bir iş günü içinde size ulaşır, siparişinizi kısa bir online görüşmede birlikte veririz.",
    notSure: "Emin değilim",
  },
  price: {
    retail: "Perakende fiyat",
    member: "Üye fiyatı",
    from: "başlangıç",
    bundle: "{qty} adetlik set",
    approx: "yaklaşık",
    converted: "{date} tarihli AMB kuruyla {myr}",
    note: "ECentra fiyatlarını Malezya ringgiti (MYR) cinsinden belirler. Euro tutarları, Avrupa Merkez Bankası'nın {date} tarihli referans kuruyla (1 MYR = {rate} EUR) çevrilmiştir ve bilgi amaçlıdır. Ödeyeceğiniz tutar siparişinizle birlikte teyit edilir ve o günkü döviz kuruna göre küçük farklılıklar gösterebilir.",
    fallbackNote: "ECentra fiyatlarını Malezya ringgiti (MYR) cinsinden belirler. Euro tutarları, Avrupa Merkez Bankası'nın mevcut son referans kurunu ({date}, 1 MYR = {rate} EUR) esas alır ve bilgi amaçlıdır. Ödeyeceğiniz tutar siparişinizle birlikte teyit edilir.",
    vatNote: "Teslimat masrafları ve olası ithalat ücretleri ödeme öncesinde size teyit edilir.",
  },
  disclaimer:
    "enerG+ bir wellness giyim ürünüdür: tıbbi cihaz değil, giysidir. Herhangi bir hastalığı teşhis etmek, tedavi etmek, iyileştirmek veya önlemek amacı taşımaz. Bir sağlık sorununuz varsa doktorunuza danışın.",
  /** Alt texts for the wide landscape photographs used in parallax bands. */
  sceneAlts: {
    "coastMorning": "Yumuşak sabah ışığında bir Baltık plajında yan yana yürüyen bir çift",
    "sleep": "Aydınlık, beyaz bir yatak odasında uyanıp gerinen bir kadın",
    "airport": "Kabin bagajıyla havalimanında rahatça yürüyen bir adam",
    "kitchenDance": "Güneşli bir mutfakta çoraplarıyla dans eden bir çift",
    "greenhouse": "Işıl ışıl bir serada bitkilerin arasında gülen bir kadın",
    "forestFriends": "Sonbahar ormanında birlikte yürüyüş yapan üç arkadaş",
    "lakeStretch": "Gün doğarken göl kenarındaki iskelede kollarını açan bir kadın",
    "riverBike": "Taze bir sabahta Riga nehir kıyısında bisiklet süren bir adam"
  },
  hygiene: "Hijyen nedeniyle giyilmiş ürünler iade alınamaz. Kusurlu veya yanlış ürünleri teslimattan itibaren 7 gün içinde bize bildirin.",
  careList,
  hub: {
    launch: { badge: "Avrupa ve ABD'de yeni", title: "Asya'dan yeni geldi. İlk giyenlerden biri olun.", lead: "enerG+ Malezya, Singapur ve Endonezya'da şimdiden pek çok kişinin gönlünü kazandı. Şimdi ilk kez Avrupa ve ABD'ye geliyor ve Nordora Vital onu bulabileceğiniz ilk yerlerden biri.",
      points: [{"title": "Erken erişim", "body": "enerG+ her yerde bulunmadan önce Avrupa ve ABD'de onu ilk giyenlerden olun."}, {"title": "Asya'da hızlı büyüme", "body": "ECentra iki yıldan kısa sürede, talebe yetişmek için Singapur ve Cakarta'da ofis açtı."}, {"title": "İlk günden kişisel", "body": "Asya dışındaki ilk iş ortaklarından biri olarak siparişi sizinle birlikte veriyor, bedeninizi bulmanıza yardım ediyoruz."}],
      cta: "İlk sahiplerden olun" },
    meta: {
      title: "enerG+ grafen giysi: çorap, tayt ve tişört",
      description:
        "ECentra'dan grafenli ve terahertz yamalı wellness giyim: gün boyu enerjik, hafif ve ferah hissedin. Çorap, tayt ve tişört; AB genelinde teslimat ile sipariş.",
    },
    eyebrow: "ECentra'dan enerG+ · Avrupa'da Nordora Vital aracılığıyla",
    title: "Siz çalışırken o da çalışan kumaş.",
    lead: "İpliğinde grafen olan, gün boyu iyi hissettiren wellness giyim. Vücudunuzun kendi sıcaklığını koruyan, sizinle birlikte nefes alan ve dahili terahertz yamaları taşıyan çoraplar, tayt ve tişört; günün ilk kahvesinden akşamın son sayfasına kadar.",
    primaryCta: "Koleksiyonu keşfedin",
    secondaryCta: "Sipariş talebi gönderin",
    activeTitle: "İyi bir tişört ve bir çift çoraptan fazlası",
    activeLead:
      "Çoğu giysi sadece teninizin üzerinde durur. enerG+ ise aktif bir kumaştan üretilir: grafen doğrudan ipliğin içine işlenmiştir; böylece tekstil, giysilerinizin gün boyu nasıl hissettirdiğine katkıda bulunur.",
    activePoints: [
      {
        "title": "Güne daha fazla enerjiyle",
        "body": "Sabah yürüyüşünüz daha hafif gelir. Çoraplar yumuşak, esnek ve nefes alır; siz de yürümeye devam edersiniz.",
        "cta": "Power Socks Plus'ı keşfedin",
        "product": "power-socks-plus"
      },
      {
        "title": "Gevşeyen omuzlar",
        "body": "Masada uzun bir gün mü? İki yumuşak terahertz yaması tam omuzlarda, yakanın altında durur. Birçok kişi boyun ve omuzlarının gevşek ve hafif hissettiğini söylüyor.",
        "cta": "Power Shirt'ü keşfedin",
        "product": "power-shirt"
      },
      {
        "title": "Uzun bir uçuştan sonra bile hafif bacaklar",
        "body": "Grafen bölgeleri ve bel arkasında iki yaması olan ipeksi, destekleyici tayt. Uçaktan hafif hissederek inin.",
        "cta": "Power Pants'i keşfedin",
        "product": "power-pants"
      },
      {
        "title": "İçinde uyuyun. Tazelenmiş uyanın.",
        "body": "Yumuşak ve sıkmayan, bütün gece giyilmek için tasarlandı. Kendi vücudunuzdan gelen dengeli, hoş bir sıcaklık ve ferah bir sabah.",
        "cta": "Power Socks Plus'ınızı bulun",
        "product": "power-socks-plus"
      },
      {
        "title": "Spor salonundan son trene kadar ferah",
        "body": "İpeksi serin dokunuşlu, antibakteriyel ve kokuya dirençli kumaş. Hareket ederken nefes alır, dinlenirken ferah kalır.",
        "cta": "Power Shirt'ü keşfedin",
        "product": "power-shirt"
      },
      {
        "title": "Terahertz yamaları, tam gereken yerde",
        "body": "Küçük, yumuşak terahertz yamaları kendinizi en iyi hissetmek istediğiniz yerlerde durur: tişörtte yakanın altında omuzlarda, taytta bel arkasında, çorapta tabanda. Terahertz, kızılötesi ile mikrodalgalar arasındaki yumuşak, görünmez banttır. Grafen kumaşla birlikte enerG+'yı sıcak bir katmandan fazlası yapar. Çoğu kişi sadece daha hafif, daha rahat ve daha enerjik hissettiğini fark eder.",
        "cta": "Teknoloji nasıl çalışır",
        "product": "technology"
      }
    ],
    rangeTitle: "Koleksiyon",
    rangeLead: "Tek başına da işini gören, birlikte daha da iyi olan üç parça.",
    dayTitle: "enerG+ ile bir gün",
    dayLead: "Özel günlere saklamak için değil, giymek için tasarlandı.",
    day: [
      {
        "time": "07:00",
        "title": "Sabah",
        "body": "İlk kahveden önce çoraplar ayakta. Güne ferah ve hafif bir başlangıç."
      },
      {
        "time": "09:00",
        "title": "İş",
        "body": "Masa, toplantılar, ayakta geçen bir gün: omuzlar rahat hisseder, kesim saatlerce konforlu kalır."
      },
      {
        "time": "13:00",
        "title": "Seyahat",
        "body": "Uzun uçuşlar ve yolculuklar: ayakkabılar çıkar, çorap ve tayt giyilir; vardığınızda bacaklarınız hafif hisseder."
      },
      {
        "time": "18:00",
        "title": "Hareket",
        "body": "Deniz kenarında yürüyüş, spor salonu, yoga matı. Tişört ve tayt nefes alır, sizinle hareket eder."
      },
      {
        "time": "22:00",
        "title": "Akşam",
        "body": "Üzerinizde kalacak kadar yumuşak. Birçok kişi çorapları gece de giyer ve dinlenmiş uyanır."
      }
    ],
    techTitle: "Grafen kumaşta ne yapar?",
    techBody:
      "Sıradan sıcak giysiler yalnızca yalıtır. Grafen katkılı iplik vücut ısınızı emer ve uzak kızılötesi olarak cildinize geri yayar; omuzlarda, bel arkasında ya da tabanda yumuşak terahertz yamaları bulunur. İşte bilim, sade bir dille ve kaynaklarıyla.",
    techCta: "Teknoloji nasıl çalışır?",
    trustTitle: "Neden Nordora Vital üzerinden satın almalısınız?",
    trust: [
      { title: "Kişisel danışmanlık", body: "Beden, renk ve ne zaman ne giyileceği: İngilizce, Almanca, Letonca ve Türkçe yanıt veriyoruz." },
      { title: "Şeffaf fiyatlar", body: "ECentra fiyatları, AMB kuruyla euroya çevrilmiş halde ve üzerine gizli bir kâr marjı eklenmeden." },
      { title: "Dürüst bilgi", body: "Kumaşın ne yaptığını ve neyi vaat edemeyeceğimizi açıkça söylüyoruz. Mucize iddiaları yok." },
    ],
    orderTitle: "Sipariş nasıl işler?",
    orderBody:
      "Bir online mağaza işletmiyoruz. Bize bedenleriniz ve renklerinizle bir sipariş talebi gönderin; kısa bir online görüşme için size ulaşır ve siparişi sizinle birlikte ECentra'ya veririz.",
    faqTitle: "Kısa yanıtlar",
    faq: [
      {
        q: "enerG+ nedir?",
        a: "enerG+, Malezyalı ECentra şirketinin wellness giyim serisidir: grafen katkılı iplikle örülmüş ve küçük terahertz yamalarıyla donatılmış çoraplar, tayt ve tişört. Letonya'daki Letonya'daki Nordora Vital bağımsız bir ECentra üyesidir: size danışmanlık yapar ve siparişinizi AB'nin her yerinden sizin adınıza ECentra'ya iletiriz.",
      },
      {
        q: "enerG+ tıbbi bir ürün mü?",
        a: "Hayır. enerG+ bir giysidir. Konfor, sıcaklık ve aktif bir günlük yaşam için tasarlanmıştır; herhangi bir hastalığı teşhis etmek, tedavi etmek veya önlemek amacı taşımaz.",
      },
      {
        q: "Nasıl sipariş verebilirim?",
        a: "İstediğiniz ürünler, bedenler ve renklerle sipariş talep formunu doldurun. Ardından size ulaşır ve siparişi kısa bir online görüşmede sizinle birlikte veririz. Nihai fiyatı ödeme yapmadan önce görürsünüz.",
      },
      {
        q: "Fiyatlar neden Malezya ringgiti cinsinden?",
        a: "ECentra'nın merkezi Kuala Lumpur'dadır ve fiyatlarını ringgit cinsinden belirler. Ne ödeyeceğinizi her zaman bilmeniz için euro karşılığını Avrupa Merkez Bankası'nın güncel kuruyla gösteriyoruz.",
      },
      {
        "q": "enerG+ giyince nasıl hissettirir?",
        "a": "Hafif, ipeksi ve ferah. Birçok kullanıcı kendini daha enerjik hissettiğini, Power Shirt ile omuzlarının rahat olduğunu, Power Pants ve çoraplarla bacaklarının hafif hissettiğini ve gecelerin daha dinlendirici geçtiğini söylüyor. Deneyimler kişiseldir; enerG+ bir giysidir, tıbbi bir ürün değildir."
      }
    ],
    journalTitle: "Blogdan",
    journalLead: "Grafen giysiler, uzak kızılötesi, terahertz, uyku, seyahat ve aktif yaşam üzerine sade rehberler.",
    heroAlt: "Bir çift, gün batımında enerG+ Power Shirt ve Power Pants giyerek bir Baltık plajında tempolu yürüyor",
    eveningAlt: "Akşam saatlerinde enerG+ çoraplarıyla kanepede dinlenen bir çift",
    parkAlt: "Riga'da sonbahar parkında tempolu yürüyen, enerG+ giyen bir çift",
  },
  products: {
    "power-socks-plus": {
      name: "Power Socks Plus",
      tagline: "Sabahtan geceye hafif adımlar ve ferah ayaklar.",
      answer: "enerG+ Power Socks Plus, ECentra'nın grafen çorabıdır (%80 naylon, %20 LYCRA®); tabanında ince bir terahertz yaması ve antibakteriyel, kokuya dirençli bir apre bulunur. Gece gündüz giyilmek için tasarlanmıştır; ayaklar hafif, ferah ve hoş bir sıcaklıkta hisseder. Siyah veya gri, M–XL beden; AB'de Nordora Vital aracılığıyla satılır.",
      summary: "Tabanında terahertz yaması bulunan, antibakteriyel apreli, grafen katkılı çoraplar.",
      meta: {
        title: "Terahertz yamalı grafen çorap | enerG+ Power Socks Plus",
        description:
          "enerG+ Power Socks Plus: tabanında terahertz yaması olan LYCRA® grafen çorap. Gece gündüz hafif adımlar ve ferah ayaklar. M–XL beden, AB genelinde teslimat.",
      },
      intro: [
        "Çoğu kişinin ilk tercih ettiği ve bir daha çıkarmak istemediği parça. Power Socks Plus, ayaklarınızın yaydığı sıcaklığı koruyan ve eşit şekilde dağıtan grafen katkılı naylon ve LYCRA® iplikten örülür.",
        "Her ayağın altında küçük bir terahertz yaması bulunur. Antibakteriyel apre, çorapların uzun günler, uçuşlar ve geceler boyunca ferah kalmasına yardımcı olur.",
      ],
      moments: [
        {
          "title": "Her gün, gün boyu",
          "body": "İlk kahveden son işe kadar: hafif, yaylı adımlar ve ferah hisseden ayaklar."
        },
        {
          "title": "Ayakta geçen uzun günler",
          "body": "Mağaza, hastane koridoru, sınıf: konforlu kalan, saran ve destekleyen bir örgü."
        },
        {
          "title": "Uçuşlar ve uzun yolculuklar",
          "body": "Ayakkabılar çıkar, çoraplar giyilir. Hafif hisseden ayak ve bacaklarla varın."
        },
        {
          "title": "Dinlendirici bir gece",
          "body": "İçinde uyuyacak kadar yumuşak ve sıkmayan. Tazelenmiş uyanın."
        }
      ],
      features: [
        { title: "Grafen katkılı iplik", body: "%80 naylon, %20 LYCRA®; life işlenmiş grafen, vücudunuzdan gelen uzak kızılötesi sıcaklığı emer ve yeniden yayar." },
        { title: "Ayak altında terahertz yaması", body: "Her çorabın tabanına küçük bir yama entegre edilmiştir." },
        { title: "Antibakteriyel apre", body: "Uzun süreli kullanımda çorapların ferah kalmasına yardımcı olur." },
        { title: "Saran, esnek kalıp", body: "LYCRA®, parmak uçlarından baldır ortasına kadar sıkmadan tene oturan bir kalıp sağlar." },
      ],
      feel: [
        "Hafif",
        "Ferah",
        "Saran",
        "Nefes alan",
        "Sıcacık"
      ],
      wear: [
        "Sabah giyin ve gün boyu üzerinizde tutun.",
        "Yatakta sıcak ayakları seviyorsanız gece de giyebilirsiniz.",
        "Her günlük kullanımdan sonra yıkayın; aşağıdaki bakım bilgilerine bakın.",
      ],
      imageAlts: [
        "Bir kadın, siyah enerG+ Power Socks Plus giyerek aydınlık bir mutfakta çay hazırlıyor",
        "Uzun bir uçuşta ayakkabılarını çıkarıp bacaklarını uzatmış, siyah enerG+ çoraplarıyla kitap okuyan bir adam",
        "Siyah enerG+ çoraplı ayakların yakın çekimi; tabandaki terahertz yaması görünüyor",
        "Evde masasında siyah enerG+ çoraplarla çalışan bir adam; tabandaki yama görünüyor",
        "Tabandaki yamasıyla bir enerG+ Power Sock Plus'ın ECentra ürün fotoğrafı",
      ],
      packAlt: "enerG+ Power Socks Plus ambalajı",
      faq: [
        { q: "Hangi bedene ihtiyacım var?", a: "M, UK 4–7 (ayak 23–27 cm), L, UK 7–11 (26–30 cm), XL, UK 10–13 (28–31 cm) numaralara uyar. İki beden arasında kalırsanız ayak uzunluğuna göre seçin." },
        { q: "Onlarla uyuyabilir miyim?", a: "Evet. Yumuşaktırlar ve sıkmazlar; ECentra gece kullanımını önerilen kullanım şekillerinden biri olarak belirtiyor." },
        { q: "Bunlar kompresyon çorabı mı?", a: "Hayır. Saran ve destekleyen bir kalıpları vardır, ancak kademeli basınçlı tıbbi kompresyon çorapları değildir." },
        { q: "Çamaşır makinesinde yıkayabilir miyim?", a: "Yumuşak bir deterjanla soğuk, hassas program uygundur. Yumuşatıcı ve kurutma makinesi kullanmayın." },
      ],
    },
    "power-pants": {
      name: "Power Pants",
      tagline: "İpeksi, serin ve destekleyici. Gün boyu hafif hisseden bacaklar.",
      answer: "enerG+ Power Pants, ECentra'nın Silky Cool kumaştan (%75 naylon, %25 elastan) uzun grafen taytıdır; dizlerde ve basende güçlendirilmiş grafen bölgeleri ve bel arkasında iki terahertz yaması vardır. Saran, destekleyici kesimi sayesinde bacaklar işte, antrenmanda ve seyahatte hafif ve ferah hisseder. Siyah, M–5XL beden.",
      summary: "Dizlerde ve basende güçlendirilmiş grafen bölgeleri ile iki terahertz yaması bulunan grafen katkılı tayt.",
      meta: {
        title: "Terahertz yamalı grafen tayt | enerG+ Power Pants",
        description:
          "enerG+ Power Pants: güçlendirilmiş bölgeleri ve iki terahertz yaması olan ipeksi-serin grafen tayt. Bacaklar hafif hisseder. M–5XL beden, AB genelinde teslimat.",
      },
      intro: [
        "Power Pants, ECentra'nın \"Silky Cool\" kumaşından tam boy taytlardır: grafen katkılı %75 naylon ve %25 elastan. Tende serin ve pürüzsüz hissettirir, vücuda oturan, şekillendirici bir kalıp sunar.",
        "İç tarafta, en çok hareket ettiğiniz dizleri ve basen bölgesini güçlendirilmiş bir grafen baskı kaplar. Bel arkasında iki terahertz yaması bulunur.",
      ],
      moments: [
        {
          "title": "Her gün, gün boyu",
          "body": "İşte, evde, dışarıda: rahat ve özgürce hareket etmenizi sağlayan ikinci bir ten gibi."
        },
        {
          "title": "Yürüyüş, yoga ve antrenman",
          "body": "Her harekette esner ve yerinde kalır; bedeniniz gevşek ve rahat hisseder."
        },
        {
          "title": "Seyahat günleri",
          "body": "Uzun uçuş ya da yolculukta bol pantolonun altında. Vardığınızda bacaklarınız hafif hisseder."
        },
        {
          "title": "Akşamlar ve geceler",
          "body": "Bütün akşam giyecek kadar ipeksi, gece de rahat. Tazelenmiş uyanın."
        }
      ],
      features: [
        { title: "Silky Cool grafen kumaş", body: "Grafen katkılı naylon ve elastan: pürüzsüz, dokunuşta serin ve nefes alan." },
        { title: "Güçlendirilmiş grafen bölgeleri", body: "İç tarafta dizlerde ve basen boyunca bal peteği desenli grafen baskı." },
        { title: "Terahertz yamaları", body: "Bel arkasında iki ince yama." },
        { title: "Şekillendirici kalıp", body: "Pürüzsüz bir siluet için yüksek bel ve sıkı esneklik." },
      ],
      feel: [
        "Hafif",
        "Serin dokunuş",
        "İpeksi",
        "Destekleyici",
        "Rahat hareket"
      ],
      wear: [
        "Bedeninizi basen ölçünüze göre seçin; kalıp vücuda oturacak şekilde tasarlanmıştır.",
        "Tek başına veya iç katman olarak giyin.",
      ],
      imageAlts: [
        "Bir kadın, siyah enerG+ Power Pants ile aydınlık bir stüdyoda alçak hamle pozisyonunda duruyor",
        "Siyah enerG+ Power Pants ile çam ormanında bir patikada yürüyen kadın",
        "Ayazlı bir kıyı sabahında şortun altına siyah enerG+ Power Pants giyerek Nordic walking yapan adam",
        "Masada katlanmış siyah enerG+ Power Pants; aşağı kıvrılmış bel bandı arkada içteki iki terahertz yamasını gösteriyor",
      ],
      packAlt: "enerG+ Power Pants ambalajı",
      faq: [
        { q: "Power Pants nasıl bir kalıba sahip?", a: "Vücuda oturan ve şekillendirici. Baseninizi en geniş noktasından ölçün ve bedeninizi basen tablosundan seçin (M 88–95 cm'den 5XL 141–150 cm'ye kadar)." },
        { q: "Sadece kadınlar için mi?", a: "Hayır. Kesim uniseks; pek çok erkek bunları yürüyüş ve koşu için ya da kışın pantolon altında tayt olarak giyiyor." },
        { q: "Bunlar kompresyon taytı mı?", a: "Sıkı, şekillendirici bir kalıpları vardır, ancak tıbbi kompresyon giysisi değildir." },
      ],
    },
    "power-shirt": {
      name: "Power Shirt",
      tagline: "Rahat omuzlar, gün boyu ferahlık, her şeye hazır.",
      answer: "enerG+ Power Shirt, ECentra'nın Silky Cool kumaştan (%87 naylon, %13 elastan) grafen tişörtüdür; antibakteriyel grafen petek astarı ve yakanın altında, omuz noktalarında iki terahertz yaması bulunur. Hafif, nefes alan ve kokuya dirençli; antrenmandan uzun iş gününe kadar ferah bir his ve rahat omuzlar. Graphite Black veya Celadon Green, S–3XL.",
      summary: "Antibakteriyel bal peteği astarlı ve yakasının altında iki terahertz yaması bulunan grafen katkılı tişört.",
      meta: {
        title: "Terahertz yamalı grafen tişört | enerG+ Power Shirt",
        description:
          "enerG+ Power Shirt: antibakteriyel petek astarlı, yakanın altında iki terahertz yaması olan grafen tişört; omuzlar rahat hisseder. S–3XL beden, AB'ye teslimat.",
      },
      intro: [
        "Dışarıdan bakıldığında sade, iyi kesimli bir tişört. İç tarafta ise grafenli ve antibakteriyel bal peteği astar önü ve sırtın üst kısmını kaplar; yakanın hemen altında, omuz noktalarında iki yumuşak terahertz yaması yer alır.",
        "Kumaş, ECentra'nın Silky Cool örgüsüdür: grafen katkılı %87 naylon ve %13 elastan. Koşu, spor salonu veya iş yerinde geçen uzun bir gün için hafif, esnek ve nefes alan.",
      ],
      moments: [
        {
          "title": "Her gün, gün boyu",
          "body": "Masa, bahçe, işler: her sabah uzanacağınız hafif bir tişört. Omuzlar rahat hisseder."
        },
        {
          "title": "Koşu, spor salonu ve antrenman",
          "body": "Hafif, nefes alan ve çabuk kuruyan. Her harekette esner."
        },
        {
          "title": "Seyahat ve uzun günler",
          "body": "İlk toplantıdan eve dönen son trene kadar ferah ve kokuya dirençli."
        },
        {
          "title": "Dinlendirici geceler",
          "body": "İçinde uyuyacak kadar yumuşak ve pürüzsüz. Tazelenmiş uyanın."
        }
      ],
      features: [
        { title: "Silky Cool grafen kumaş", body: "İpliğinde grafen bulunan %87 naylon ve %13 elastan." },
        { title: "Bal peteği astar", body: "Önde ve sırtın üst kısmında, iç tarafta güçlendirilmiş grafen ve antibakteriyel kaplama." },
        {"title": "Omuzlarda iki terahertz yaması", "body": "Yakanın altında, omuz noktalarına içten yerleştirilmiştir. Birçok kişi boyun ve omuzlarının gevşek ve rahat hissettiğini söylüyor."},
        { title: "İki renk", body: "Grafit Siyahı ve Seladon Yeşili; göğüste küçük bir ECentra logosuyla." },
      ],
      feel: [
        "Rahat",
        "Hafif",
        "Ferah",
        "Esnek",
        "Nefes alan"
      ],
      wear: [
        "Tişörtler UK bedenlerini kullanır ve dar kalıplıdır: göğsünüzü ölçün ve özellikle erkekler için bir veya iki beden büyük seçin.",
        "Dış katman veya iç katman olarak giyin.",
        "Astarı korumak için ters çevirerek hassas programda yıkayın.",
      ],
      imageAlts: [
        "Bir adam, grafit renkli enerG+ Power Shirt ile kıyı yolunda koşuyor",
        "Seladon yeşili enerG+ Power Shirt ile göl kenarındaki bir terasta esneme yapan kadın",
        "Grafit renkli enerG+ Power Shirt ile spor salonunda setler arasında dinlenen adam",
        "Seladon yeşili enerG+ Power Shirt ile Riga'nın eski şehrinde bisiklet süren kadın",
        "Ters çevrilmiş seladon yeşili enerG+ Power Shirt; bal peteği grafen astar ve yakanın altındaki iki yama görünüyor",
        "Seladon Yeşili Power Shirt'ün bal peteği astarını ve yamalarını gösteren ECentra ürün görselleri",
        "Grafit Siyahı Power Shirt'ün astarını ve yamalarını gösteren ECentra ürün görselleri",
      ],
      packAlt: "enerG+ Power Shirt ambalajı",
      faq: [
        { q: "Power Shirt nasıl bir kalıba sahip?", a: "Normal, vücuda yakın atletik bir kalıp. S bedende yarım göğüs 48 cm, 3XL'de 58 cm. Tablonun tamamını beden rehberinde bulabilirsiniz." },
        { q: "Yamaları hissedebilir miyim?", a: "Küçük, yumuşak ve düzdürler; yakanın altında, omuz noktalarında iç taraftadırlar. Çoğu kişi tişörtü giyerken onları fark etmez." },
        { q: "Astar yıkamayla çıkar mı?", a: "Astar giysinin bir parçasıdır. Yumuşatıcı kullanmadan, soğuk suda ve hassas şekilde yıkadığınızda bozulmadan kalır." },
        { q: "Uniseks mi?", a: "Evet, kesimi hem erkeklere hem kadınlara uygundur." },
      ],
    },
  },
  technology: {
    meta: {
      title: "Giyimde grafen, uzak kızılötesi ve terahertz",
      description:
        "enerG+ nasıl çalışır: vücut ısısını uzak kızılötesi olarak geri veren grafen iplik, yumuşak terahertz yamaları ve ferah antibakteriyel kumaş, kaynaklarıyla.",
    },
    eyebrow: "Teknoloji",
    title: "Aktif kumaş, abartısız anlatımla.",
    lead: "enerG+ üç unsuru bir araya getirir: grafen katkılı iplik, ipeksi serin bir örgü ve dahili terahertz yamaları. Her birinin ne olduğunu, bir giyside ne yaptığını ve kanıtların nerede sona erdiğini burada bulabilirsiniz.",
    sections: [
      {
        "id": "graphene",
        "title": "Grafen nedir ve kumaşta ne yapar?",
        "answer": "Grafen, petek örgüsünde dizilmiş tek bir karbon atomu katmanıdır: son derece ince, güçlü, esnek ve bilinen en iyi ısı iletkenlerinden biri. enerG+'da doğrudan ipliğe işlenmiştir; yani yıkandıkça çıkan bir kaplama değil, kumaşın kendisinin bir parçasıdır.",
        "body": [
          "Grafen ilk kez 2004'te Manchester Üniversitesi'nde izole edildi; bu çalışma 2010 Nobel Fizik Ödülü'nü kazandı. O günden bu yana laboratuvardan bataryalara, spor ekipmanlarına ve tekstile taşındı.",
          "Giyimde üç özelliği bir araya getirir: ısıyı hızlı ve eşit dağıtır, vücudunuzla ısındığında uzak kızılötesi enerji yayar ve kumaşın nefes almaya devam ederken koku yapan bakterilere direnmesine yardımcı olur."
        ]
      },
      {
        "id": "far-infrared",
        "title": "Uzak kızılötesi nedir ve sıradan sıcak giysilerden farkı ne?",
        "answer": "Uzak kızılötesi (FIR), kızılötesi spektrumun yaklaşık 3–1.000 µm arasındaki uzun dalga bölümüdür. Vücudunuz bu aralıkta sürekli enerji yayar; çoğunlukla yaklaşık 4–14 µm arasında, zirvesi 9–10 µm civarındadır. Sıradan sıcak spor giysileri yalnızca yalıtır, bir hava katmanını hapseder. Grafen katkılı kumaş ise vücut ısısını emer ve uzak kızılötesi olarak cilde geri yayar.",
        "body": [
          "enerG+'yı sıradan sıcak bir iç katmandan ayıran tam olarak budur: yalnızca yalıtım değil, aktif ve yayıcı bir tekstildir.",
          "Kumaş kendi başına ısı üretmez; pil ya da kablo yoktur. Vücudunuzun zaten yaydığı sıcaklıkla çalışır; bu yüzden kullanıcılar hissi sıcak değil, yumuşak, dengeli ve doğal olarak tarif eder."
        ]
      },
      {
        "id": "terahertz",
        "title": "Terahertz nedir ve yamalar nerede?",
        "answer": "Terahertz (THz) ışınımı, mikrodalgalar ile kızılötesi arasındaki banttır: 0,1–10 THz, dalga boyları yaklaşık 30 µm ile 3 mm arası. İyonlaştırıcı değildir; havalimanı vücut tarayıcılarında, malzemeleri tanımlamak için spektroskopide ve geleceğin 6G ağlarına yönelik araştırmalarda kullanılır.",
        "body": [
          "enerG+'daki terahertz yamaları, giysiye belirli noktalarda düz biçimde yerleştirilmiş ince, yumuşak, baskılı yamalardır: Power Shirt'te yakanın altında omuz noktalarında iki, Power Pants'te bel arkasında iki ve her Power Socks Plus çorabının tabanında bir adet.",
          "Terahertz bilimi genç ve aktif bir araştırma alanıdır. ECentra yamaları günlük iyi oluşu desteklemek için tasarlar; biz ne olduklarını ve nerede durduklarını anlatırız, onlara sağlık vaatleri yüklemeyiz."
        ]
      },
      {
        "id": "warmth-and-movement",
        "title": "enerG+ günlük hayatta nasıl hissettirir",
        "answer": "Kullanıcılar enerG+'yı hissettirdikleriyle anlatır: gün boyu daha fazla enerji, rahatlamış boyun ve omuzlar, uzun saatlerin ardından hafif bacaklar, daha dinlendirici hissettiren geceler ve ferah kalan bir kumaş. Bunlar kişisel konfor ve iyi oluş deneyimleridir, tıbbi etkiler değildir.",
        "body": [
          "İnsanları hareket halinde tutan şey konfordur. Nefes alan, ferah kalan ve sıkmayan bir kumaş bir kilometre daha yürümeyi, uzun bir uçuşun tadını çıkarmayı ya da güzel bir uykuya dalmayı kolaylaştırır.",
          "enerG+ bir giysidir. Nasıl hissettirdiğini ve içinde ne olduğunu anlatırız; deneyimler kişiden kişiye değişir."
        ]
      }
    ],
    research: {
      "title": "Araştırmalar uzak kızılötesi hakkında ne diyor",
      "lead": "Bilim insanları uzak kızılötesi ile vücut arasındaki ilişkiyi onlarca yıldır inceliyor. Aşağıdaki çalışmalar enerG+ ile değil, genel olarak uzak kızılötesi ışınım ve uzak kızılötesi tekstillerle ilgilidir; bulgular erken aşamadadır ve karışıktır.",
      "items": [
        {
          "title": "Termal ve termal olmayan etkiler",
          "body": "Vatansever ve Hamblin'in 2012 tarihli derlemesi, uzak kızılötesi üzerine laboratuvar ve klinik çalışmaları özetler; hem hafif ısınmayı hem de araştırmacılara göre yalnızca ısıyla açıklanamayabilecek etkileri tanımlar."
        },
        {
          "title": "Cilt kan akışı ve mikrodolaşım",
          "body": "Araştırmacılar uzak kızılötesine maruz kalma sırasında cilt kan akışını ölçmüştür; örneğin 1987'de önkol üzerinde (Ise ve ark.). Hayvan çalışmaları (Yu ve ark., 2006) ise cilt mikrodolaşımını ve nitrik oksit sinyalleşmesini incelemiştir."
        },
        {
          "title": "Uzak kızılötesi tekstiller",
          "body": "Birçok araştırma grubu seramik ve grafen gibi uzak kızılötesi yayan malzemeler içeren kumaşları test etmiş, ne kadar uzak kızılötesi yaydıklarını ve kullanıcıların konfor ve sıcaklık değerlendirmelerini ölçmüştür."
        },
        {
          "title": "Grafenin özellikleri",
          "body": "Grafen ilk kez 2004'te izole edildi (Novoselov ve ark.); olağanüstü ısıl iletkenliği 2008'de ölçüldü (Balandin ve ark.)."
        },
        {
          "title": "Terahertz",
          "body": "Terahertz teknolojisi mühendislik literatüründe ayrıntılı olarak ele alınmıştır (Siegel, 2002); görüntüleme, spektroskopi ve iletişimde kullanılır."
        }
      ],
      "disclaimer": "Bu, genel araştırmaların bir özetidir, enerG+ hakkında bir iddia değildir. enerG+ bir giysidir, tıbbi cihaz değildir; herhangi bir hastalığı teşhis etmek, tedavi etmek veya önlemek amacı taşımaz.",
      "sourcesTitle": "Kaynaklar",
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
      "title": "Neden seveceksiniz",
      "items": [
        {
          "title": "Doğal hissettiren sıcaklık",
          "body": "Kendi vücudunuzdan gelen, hacim ve boğuculuk yaratmayan yumuşak, dengeli bir sıcaklık."
        },
        {
          "title": "Hafif hisseden bacaklar",
          "body": "Gün sonunda hafif hisseden bacak ve ayaklar için destekleyici grafen bölgeleri ve yamalar."
        },
        {
          "title": "Rahat omuzlar",
          "body": "Gevşek ve rahat hisseden boyun ve omuzlar için omuz noktalarında yamalar."
        },
        {
          "title": "Daha fazla enerji",
          "body": "Sabahtan itibaren enerjik hissetmeniz için sizinle tempo tutan hafif, nefes alan bir kesim."
        },
        {
          "title": "Dinlendirici akşamlar",
          "body": "İçinde uyuyacak kadar yumuşak; daha derin hissettiren geceler ve ferah sabahlar için."
        },
        {
          "title": "Gün boyu ferahlık",
          "body": "Spor salonundan eve dönen son trene kadar ferah kalan antibakteriyel, kokuya dirençli kumaş."
        }
      ]
    },
    difference: {
      "title": "enerG+ mi, sıradan sıcak bir iç katman mı?",
      "plain": "Sıradan sıcak iç katman",
      "energ": "enerG+",
      "rows": [
        {
          "label": "Nasıl ısıtır",
          "plain": "Yalıtır: bir hava katmanını hapseder",
          "energ": "Vücut ısısını emer ve uzak kızılötesi olarak geri yayar"
        },
        {
          "label": "Sıcaklık",
          "plain": "Dengesiz ya da boğucu hissedebilir",
          "energ": "Grafen sıcaklığı örgü boyunca eşit dağıtır"
        },
        {
          "label": "Ferahlık",
          "plain": "Çoğu zaman ek işlemlere bağlıdır",
          "energ": "Antibakteriyel, kokuya dirençli kumaş ve astar"
        },
        {
          "label": "İçinde",
          "plain": "Hiçbir şey",
          "energ": "Omuzlarda, belde ya da tabanda ince terahertz yamaları"
        },
        {
          "label": "His",
          "plain": "Değişken",
          "energ": "İpeksi, serin, nefes alan ve hafif"
        }
      ]
    },
    made: { eyebrow: "Tayvan'da üretildi", title: "Grafitten kumaşa", lead: "enerG+'daki grafen püskürtülmez ya da baskıyla eklenmez. İplik eğrilmeden önce lifin içine katılır; bu yüzden yıkamalardan sonra da kumaşta kalır.",
      steps: [{"title": "Doğal grafit", "body": "Ham madde yüksek kaliteli doğal grafittir."}, {"title": "Grafen tozu", "body": "Saflaştırılır ve ince, yüksek saflıkta grafen tozuna ayrıştırılır."}, {"title": "Kompozit lif", "body": "Toz, polimer liflere eşit şekilde karıştırılır."}, {"title": "Fonksiyonel iplik", "body": "Liflerden, grafenin baştan sona dağıldığı bir iplik eğrilir."}, {"title": "Grafen kumaş", "body": "İplik yumuşak, nefes alan bir kumaşa örülür. Grafen yapının bir parçasıdır ve yıkamayla çıkmaz."}],
      origin: "enerG+, teknik tekstilde dünyanın önde gelen merkezlerinden biri olan Tayvan'da üretilir. 2022'de Tayvan Tekstil Araştırma Enstitüsü (TTRI) lifi elektron mikroskobuyla (SEM, 800 kat büyütme) inceledi ve yapısını belgeledi." },
    tested: { title: "Test edildi, raporlarıyla", lead: "ECentra kumaşı bağımsız laboratuvarlarda test ettiriyor. Raporlardan ikisi:",
      reports: [{"label": "Antibakteriyel performans", "title": "AAAAA sınıfı", "body": "Antibakteriyel kumaşlar için Çin tekstil standardı GB/T 35263-2017'ye göre en yüksek sınıf; testi Ağustos 2025'te CTI laboratuvarı yaptı.", "facts": ["Rapor no. QD25000915", "Düzenlenme: 8 Ağustos 2025"]}, {"label": "Lif yapısı", "title": "TTRI mikroskop analizi", "body": "Tayvan Tekstil Araştırma Enstitüsü lifi taramalı elektron mikroskobuyla inceledi ve yapısını belgeledi.", "facts": ["Düzenlenme: 15 Eylül 2022", "SEM, 800 kat"]}],
      note: "Raporları görmek isterseniz bize sorun. Sonuçlar kumaşı tanımlar, sağlık üzerindeki etkileri değil." },
    researchCta: "Dergide daha fazlası",
    glossaryTitle: "Sözlük",
    glossary: [
      { term: "Grafen", definition: "Bal peteği örgüsünde, bir atom kalınlığında karbon tabakası; çok iyi bir ısı iletkeni." },
      { term: "Uzak kızılötesi (FIR)", definition: "İnsan vücudu dahil tüm sıcak cisimlerin yaydığı uzun dalga boylu kızılötesi ışınım (yaklaşık 3–1000 µm)." },
      { term: "Terahertz (THz)", definition: "Mikrodalgalar ile kızılötesi arasında yer alan elektromanyetik dalgalar, 0.1–10 THz." },
      { term: "LYCRA®", definition: "The LYCRA Company'nin esneklik ve eski formuna dönme için kullanılan markalı elastan lifi." },
    ],
    notTitle: "Neyi iddia etmiyoruz",
    notList: [
      "enerG+ herhangi bir hastalığı veya rahatsızlığı tedavi etmez, iyileştirmez veya önlemez.",
      "Tıbbi bir kompresyon giysisi değildir.",
      "Tıbbi tavsiyenin, ilacın veya tedavinin yerini tutmaz.",
      "Kişisel deneyimler farklılık gösterir; belirli sonuçlar vaat etmiyoruz.",
    ],
    macroAlt: "Bir Power Shirt'ün iç kısmının makro fotoğrafı: bal peteği grafen astar ve küçük, altın renkli bir terahertz yaması",
  },
  howToWear: {
    meta: {
      title: "enerG+ nasıl giyilir: gündüz, gece, spor, seyahat",
      description:
        "enerG+ grafen giysilerden en iyi şekilde yararlanın: iş, antrenman, uçuş ve uyku için rutinler, ilk haftanız, katmanlama ve kumaşı ferah tutan nazik bakım.",
    },
    eyebrow: "Kullanım",
    title: "Her gün giyin. Asıl amaç bu.",
    lead: "enerG+ çekmecenin dibinde beklemek için değil, günlük yaşam için tasarlandı. İnsanların onu günlerine nasıl kattığını ve iyi durumda nasıl tutacağınızı burada bulabilirsiniz.",
    routinesTitle: "Günlük rutinler",
    routines: [
      {
        "title": "Uzun iş günü",
        "product": "Power Socks Plus + Power Shirt",
        "body": "Sabah giyin, akşama kadar çıkarmayın. Masada da ayakta da ayaklar ferah, omuzlar rahat hisseder."
      },
      {
        "title": "Uçak, tren ya da uzun yolculuk",
        "product": "Power Socks Plus + Power Pants",
        "body": "Bol pantolonun altında tayt, ayakta çorap; oturunca ayakkabıları çıkarın ve ayaklarınızı ara sıra hareket ettirin. Vardığınızda bacaklarınız hafif hisseder."
      },
      {
        "title": "Sabah antrenmanı",
        "product": "Power Shirt + Power Pants",
        "body": "Koşu, yürüyüş, spor salonu ya da yoga için tam set. Kumaş nefes alır, ferah kalır ve sizinle hareket eder."
      },
      {
        "title": "Dinlendirici gece",
        "product": "Power Socks Plus",
        "body": "Akşam yürüyüşünden sonra giyin ve gece boyunca çıkarmayın. Tazelenmiş uyanın."
      }
    ],
    firstWeekTitle: "İlk haftanız",
    firstWeek: [
      "Tam bir gün giyerek başlayın ve akşam bacak ve ayaklarınızın ne kadar hafif hissettiğine dikkat edin.",
      "Çorapları ya da tişörtü bir gece deneyin ve sabah ne kadar dinlenmiş hissettiğinizi fark edin.",
      "Tişörtü uzun bir masa başı gününde giyin ve omuzlarınızın nasıl hissettiğine dikkat edin.",
      "Her tam günlük kullanımdan sonra yıkayın.",
      "En çok neyi sevdiğinizi not edin. Herkesin deneyimi kişiseldir."
    ],
    layeringTitle: "Katmanlama",
    layering: [
      { title: "İç katman", body: "Power Pants ve Power Shirt günlük kıyafetlerin altında giyilebilir." },
      { title: "Tek başına", body: "Yazın veya spor yaparken seti dış katman olarak giyin." },
      { title: "Kışın", body: "Kayak veya doğa yürüyüşü kıyafetinin altında grafen örgü, hacim yaratmadan sıcaklık katar." },
    ],
    careTitle: "Yıkama ve bakım",
    careLead: "ECentra'nın bakım etiketinden alınmıştır. Bu şekilde bakıldığında kumaş, dokusunu ve işlevini korur.",
    patchTip: { title: "Çoraplarınızdaki yamayı koruyun", body: "Grafen ipliğin içindedir ve çorabınıza iyi baktığınız sürece kalır. Tabandaki terahertz yaması dar spor veya golf ayakkabılarında sürtünmeyle aşınabilir; bu yüzden orada Power Socks Plus'ın üzerine ince bir patik çorap giyin. En nazik yöntem akşam elde yıkamaktır: gece boyunca, doğrudan güneş almadan süzülerek kurusun, sabah hazır olur." },
    whenNotTitle: "Ne zaman önce doktorunuza danışmalısınız?",
    whenNot: [
      "Teşhis edilmiş bir dolaşım, damar veya kalp rahatsızlığınız varsa.",
      "Diyabetiniz varsa ve ayaklarınızda his azalması yaşıyorsanız.",
      "Yaralı, tahriş olmuş veya iyileşmekte olan ciltte.",
      "Hamileyseniz ve emin değilseniz.",
    ],
    travelAlt: "Katlanmış enerG+ tişörtleri, Power Pants, çoraplar ve bir pasaporttan oluşan seyahat düzenlemesi",
    winterAlt: "Karlı bir pencerenin önünde çay ve enerG+ çoraplarıyla bir kadın",
  },
  sizes: {
    meta: {
      title: "enerG+ beden rehberi: grafen çorap, tayt, tişört",
      description:
        "enerG+ bedeninizi bulun: Power Socks Plus ayak uzunluğuna (M–XL), Power Pants kalça ölçüsüne (M–5XL), Power Shirt göğüs genişliğine (S–3XL) göre. Ölçüler cm.",
    },
    eyebrow: "Beden rehberi",
    title: "Bedeninizi bulun.",
    lead: "Tüm tablolar ECentra'ya aittir. Ölçüler santimetre cinsindendir. Emin değilseniz ölçülerinizi sipariş talebinizle birlikte gönderin, size önerimizi iletelim.",
    socksTitle: "Power Socks Plus",
    socksHow: "Bir kâğıdın üzerine basın, topuğunuzu ve en uzun parmağınızı işaretleyin ve aradaki mesafeyi ölçün.",
    pantsTitle: "Power Pants",
    pantsHow: "Ayaklarınız bitişikken basenlerinizin en geniş kısmının çevresini ölçün.",
    shirtTitle: "Power Shirt",
    shirtHow: "Size iyi oturan bir tişörtü düz bir yere serin ve göğüs hizasından, koltuk altından koltuk altına düz şekilde ölçün. ECentra tişörtleri UK bedenlerini kullanır ve dar kalıplıdır; bu yüzden çoğu kişi, özellikle de erkekler, bir veya iki beden büyük seçer.",
    between: "İki beden arasında mı kaldınız? Daha sıkı ve destekleyici bir his için küçük bedeni, rahat bir kalıp için büyük bedeni seçin.",
    wearers: {
      title: "Kullanıcılar kalıp hakkında ne diyor",
      lead: "ABD ve Kanada'daki ilk kullanıcılarımızdan gelen ilk geri bildirimler. Yukarıdaki tablolarla birlikte kullanın.",
      items: [
        "Power Shirt ve Power Pants dar kalıplıdır. Kullanıcıların çoğu, normal giydikleri bedene göre iki ila üç beden büyük seçti.",
        "Özellikle erkekler bedeni cömertçe büyütmeli: Normalde L giyen bir erkek XL tişörtü çok dar buldu ve bir dahaki sefere 3XL seçerdi.",
        "Vücuda oturan bir kalıp mı seviyorsunuz? Normal bedeninizin bir büyüğü, gün boyu rahat kalan sıkı bir kalıp verir.",
        "Çoraplar: ayak uzunluğuna göre seçin. Ayağınız bir bedenin üst yarısındaysa bir büyük bedeni alın.",
        "Power Pants: çoğu kişi normal bedeninden bir ya da iki beden büyük sipariş eder.",
        "Çoraplar, boya göre kabaca: kadınların çoğu M giyer, 1,75 m civarındaki erkeklere M veya L olur, yaklaşık 1,83 m ve üzerindeki erkekler genelde XL giyer. Belirleyici olan ayak uzunluğudur.",
        "Hâlâ emin değil misiniz? Ölçülerinizi sipariş talebinizle birlikte gönderin, size yardımcı olalım.",
      ],
    },
    headers: {
      size: "Beden",
      uk: "UK ayakkabı",
      eu: "AB ayakkabı",
      foot: "Ayak uzunluğu",
      hip: "Basen",
      chest: "Yarım göğüs",
      length: "Boy",
      armhole: "Kol oyuntusu",
      sleeve: "Kol",
    },
    unitToggle: { label: "Birim", cm: "cm", inch: "inç" },
    unit: "cm",
  },
  faq: {
    meta: {
      title: "enerG+ SSS: grafen giysiler hakkında yanıtlar",
      description:
        "enerG+ grafen giysiler hakkında net yanıtlar: nasıl hissettirir, terahertz yamaları, gece giyim, bedenler, yıkama, EUR ve MYR fiyatları ve AB içinde sipariş.",
    },
    eyebrow: "SSS",
    title: "Sorularınızın yanıtları.",
    lead: "Sorunuzu bulamadınız mı? Bize sorun, kişisel olarak yanıt veriyoruz.",
    groups: [
      {
        title: "Ürün",
        items: [
          { q: "enerG+ nedir?", a: "ECentra'nın (Malezya) wellness giyim serisi: grafen katkılı iplikle örülmüş ve terahertz yamalarıyla donatılmış Power Socks Plus, Power Pants ve Power Shirt. Ürünler Tayvan'da üretilmektedir." },
          { q: "ECentra kimdir?", a: "ECentra Sdn Bhd, enerG+'nın arkasındaki Malezya şirketidir. 1 Haziran 2024'te Kuala Lumpur'da kuruldu; Singapur ve Cakarta'da ofisleri var. CEO'su Marcus Saw'dur. Nordora Vital bağımsız bir ECentra iş ortağıdır." },
          { q: "Kumaş test edildi mi?", a: "Evet. Ağustos 2025'te CTI laboratuvarı bir enerG+ kumaş numunesine, GB/T 35263-2017 standardına göre antibakteriyel tekstiller için en yüksek sınıf olan AAAAA sınıfını verdi. 2022'de Tayvan Tekstil Araştırma Enstitüsü lif yapısını elektron mikroskobuyla belgeledi." },
          { q: "Grafen giysilerde ne yapar?", a: "Isıyı çok iyi iletir, böylece sıcaklık kumaşa eşit şekilde yayılır; ayrıca vücudunuzla ısındığında uzak kızılötesi enerji yayar." },
          { q: "Terahertz yaması nedir?", a: "Her giysiye yerleştirilmiş küçük, düz bir yama: çoraplarda tabanda, taytta bel bandında ve tişörtte yakanın altında." },
          { q: "enerG+ tıbbi bir cihaz mı?", a: "Hayır. Konfor ve aktif bir günlük yaşam için tasarlanmış bir giysidir. Herhangi bir hastalığı teşhis etmek, tedavi etmek veya önlemek amacı taşımaz." },
          { q: "enerG+ kendi kendine ısınır mı?", a: "Hayır. Pil veya kablo yoktur. Kumaş, vücudunuzun kendi ürettiği sıcaklıkla çalışır." },
          {
            "q": "enerG+ giyince nasıl hissettirir?",
            "a": "Hafif, ipeksi ve ferah. Birçok kullanıcı kendini daha enerjik hissettiğini, Power Shirt ile omuzlarının rahat olduğunu, Power Pants ve çoraplarla bacaklarının hafif hissettiğini ve gecelerin daha dinlendirici geçtiğini söylüyor. Deneyimler kişiseldir; enerG+ bir giysidir, tıbbi bir ürün değildir."
          },
          {
            "q": "Kumaş antibakteriyel mi?",
            "a": "Evet. Çoraplarda antibakteriyel bir apre, Power Shirt'te antibakteriyel petek astar bulunur; böylece giysiler uzun günlerde de ferah kalır ve kokuya karşı dirençlidir."
          }
        ],
      },
      {
        title: "Kullanım ve bakım",
        items: [
          { q: "enerG+'yı gece giyebilir miyim?", a: "Evet. Özellikle çoraplar içinde uyuyabileceğiniz kadar yumuşaktır ve ECentra gece kullanımını önerilen kullanım şekilleri arasında sayar." },
          { q: "enerG+ nasıl yıkanır?", a: "Yumuşak bir deterjanla soğuk, hassas yıkama; yumuşatıcı, çamaşır suyu, uzun süre bekletme, kurutma makinesi ve ütü yok. Gölgede kurutun." },
          { q: "Grafen yıkamayla çıkar mı?", a: "Hayır. Grafen, iplik eğrilmeden önce life katılır; yani bir kaplama değil, kumaşın bir parçasıdır. Yumuşatıcısız hassas yıkama kumaşın performansını uzun süre korur." },
          { q: "Çorap tabanındaki yamayı nasıl korurum?", a: "Dar spor veya golf ayakkabılarında Power Socks Plus'ın üzerine ince bir patik çorap giyin. Böylece yama ayakkabıya sürtünmez ve daha uzun süre yeni gibi kalır." },
          { q: "Hassas ciltler için uygun mu?", a: "Kumaşlar pürüzsüz naylon karışımlarıdır. Sentetik liflere veya elastana tepki veriyorsanız önce kısa bir süre deneyin ve yaralı ciltte kullanmayın." },
        ],
      },
      {
        title: "Fiyatlar ve sipariş",
        items: [
          { q: "Fiyatlar neden ringgit cinsinden gösteriliyor?", a: "ECentra'nın merkezi Malezya'dadır ve fiyatları MYR cinsinden belirler. Bunları günlük AMB referans kuruyla euroya çeviriyor, tarihi ve kuru da gösteriyoruz." },
          { q: "ECentra üyesi olabilir miyim?", a: "Evet, herkes üye olabilir. Nasıl işlediğini iş ortaklığı sayfasında bulabilirsiniz; kaydınızda size yardımcı oluyoruz." },
          { q: "Doğrudan bu web sitesinden satın alabilir miyim?", a: "Henüz değil. Bir sipariş talebi gönderin; ardından siparişi kısa bir online görüşmede sizinle birlikte ECentra'ya veririz." },
          { q: "enerG+ ürünlerini iade edebilir miyim?", a: "Hijyen nedeniyle giyilmiş ürünler iade alınamaz; bu yüzden sipariş vermeden önce beden rehberine bakın veya bize sorun. Bir ürün kusurlu ya da yanlış beden veya renkte gelirse, teslimattan itibaren 7 gün içinde fotoğrafla birlikte bize bildirin; ECentra üzerinden değişimini ayarlayalım." },
          { q: "Letonya dışına teslimat yapıyor musunuz?", a: "Evet. AB'nin her yerindeki müşteriler için sipariş verebiliriz. Teslimat süresi ve ücreti siparişinizle birlikte teyit edilir." },
        ],
      },
    ],
  },
  order: {
    meta: {
      title: "enerG+ grafen giysi satın alın: Avrupa'da sipariş",
      description:
        "enerG+ grafen çorap, tayt ve tişörtleri Nordora Vital üzerinden sipariş edin: kısa kişisel görüşme, euro fiyatlar, AB genelinde teslimat. Ödeme yalnızca onayınızdan sonra.",
    },
    eyebrow: "Sipariş",
    title: "Siparişinizi talep edin.",
    lead: "Online mağaza üzerinden satış yapmıyoruz. Ne istediğinizi bize iletin; size ulaşır ve siparişinizi kısa bir online görüşmede sizinle birlikte ECentra'ya veririz. Siz onaylamadan hiçbir ücret alınmaz.",
    steps: [
      { title: "1. Talebinizi gönderin", body: "Ürünler, renkler, bedenler ve iletişim bilgileriniz." },
      { title: "2. Kısa bir görüşme ayarlıyoruz", body: "Genellikle bir iş günü içinde, size uygun bir saatte." },
      { title: "3. Birlikte sipariş veriyoruz", body: "Görüşmede bedenleri, nihai euro fiyatını ve teslimatı konuşur, siparişinizi veririz. Yalnızca her şey içinize sindiğinde ödersiniz." },
      { title: "4. Kapınıza teslim", body: "Siparişi takip ediyor ve sorularınız için muhatabınız olmaya devam ediyoruz." },
    ],
    pricesTitle: "Fiyatlar",
    pricesLead: "Malezya ringgiti cinsinden ECentra liste fiyatları ve bugünkü AMB kuruyla euro karşılıkları.",
    packageOffer: {
      eyebrow: "En avantajlı seçim",
      title: "enerG+ Performance Wear Paketi",
      lead: "enerG+'yı sabahtan akşama giymek için her şey: iki Power Shirt, iki Power Pants ve üç çift Power Socks Plus; çoraplar hediye.",
      items: ["2 × Power Shirt, istediğiniz renklerde", "2 × Power Pants", "3 çift Power Socks Plus, hediye"],
      why: "Her üründen iki tane olunca biri yıkanırken diğeri giymeye hazırdır; böylece enerG+'nın keyfini her gün ve her gece çıkarırsınız. Üstelik aynı ürünleri tek tek almaya göre yaklaşık %30 daha az ödersiniz.",
      priceLabel: "Paket fiyatı",
      singles: "Tek tek alındığında: {amount}",
      save: "{amount} tasarruf edersiniz, yaklaşık %{pct}.",
      registration: "ECentra kaydınız pakete dahildir. Görüşmemizde sizinle birlikte kişisel olarak yaparız.",
      cta: "Paketi seçin",
    },
    form: {
      title: "Sipariş talebi",
      itemsTitle: "Ürünleriniz",
      product: "Ürün",
      colour: "Renk",
      size: "Beden",
      quantity: "Adet",
      addItem: "Başka bir ürün ekle",
      removeItem: "Ürünü kaldır",
      choose: "Seçin…",
      bundle: "İkili set",
      memberStatus: "ECentra üyeliği",
      memberOptions: {
        none: "Üye değilim",
        member: "Zaten ECentra üyesiyim",
        join: "Üyelik hakkında bilgi almak istiyorum",
      },
      memberId: "Üye numarası (varsa)",
      address: "Teslimat adresi",
      addressHelp: "Yalnızca bu sipariş için kullanırız.",
      summary: "Tahmini toplam",
      estimate: "Bugünkü AMB kuruyla, teslimat hariç, bilgi amaçlıdır. Nihai fiyat birlikte sipariş verirken teyit edilir.",
      sizeUnsure: "Emin değilim, önerin",
      sizeUnsureValue: "emin değil",
      sizeGuide: "Beden rehberi",
      memberToggle: "Zaten ECentra üyesi misiniz, ya da üyelik mi ilginizi çekiyor?",
      package: {
        title: "Performance Wear Paketi",
        summary: "2 Power Shirt · 2 Power Pants · 3 çift Power Socks Plus hediye",
        add: "Performance Wear Paketini ekle",
        remove: "Paketi kaldır",
        shirtColours: "Tişört renkleri",
        shirtSize: "Tişört bedeni",
        pantsSize: "Pantolon bedeni",
        socksSize: "Çorap bedeni",
        socksColour: "Çorap rengi",
        error: "Lütfen paketiniz için tişört, pantolon ve çorap bedenlerini seçin.",
      },
      firstName: "Ad",
      lastName: "Soyad",
      email: "E-posta",
      phone: "Telefon (isteğe bağlı)",
      country: "Ülke",
      addressFields,
      message: "Eklemek istediğiniz bir şey var mı? (isteğe bağlı)",
      messagePlaceholder: "Bedenler, teslimat tarihi, hediye paketi hakkında sorular…",
      consent: "Nordora Vital'in bilgilerimi bu sipariş talebini işlemek ve bununla ilgili benimle iletişime geçmek için kullanmasını kabul ediyorum.",
      privacyLink: "Gizlilik politikası",
      submit: "Sipariş talebini gönder",
      sending: "Gönderiliyor…",
      successTitle: "Teşekkür ederiz, talebiniz bize ulaştı.",
      successBody: "Kısa bir online görüşme ayarlamak için genellikle bir iş günü içinde size ulaşacağız. Görüşmede siparişinizi birlikte vereceğiz. Siz onaylamadan hiçbir sipariş verilmez ve ücret alınmaz.",
      errorBody: "Talebiniz gönderilemedi. Lütfen tekrar deneyin veya bize info@nordoravital.com adresinden e-posta gönderin.",
      required: "zorunlu",
      errors: {
        firstName: "Lütfen adınızı girin.",
        lastName: "Lütfen soyadınızı girin.",
        email: "Lütfen geçerli bir e-posta adresi girin.",
        ...addressErrors,
        consent: "Talebinizi işleyebilmemiz için lütfen onay verin.",
        items: "Lütfen her ürün için ürün, renk ve beden seçin.",
      },
    },
    afterTitle: "Bilmeniz gerekenler",
    after: [
      "Herhangi bir sipariş verilmeden önce siparişinizi kısa bir online görüşmede birlikte gözden geçiririz.",
      "Giyilmiş ürünler hijyen nedeniyle iade alınamaz; önce beden konusunda bize danışın.",
      "Nordora Vital SIA bağımsız bir ECentra üyesidir. enerG+, ECentra'nın ticari markasıdır.",
    ],
    sellerNote: "Satıcı ve sipariş yönetimi: Nordora Vital SIA, Ādaži, Letonya.",
  },
  membership: {
    about: { title: "ECentra hakkında", lead: "enerG+'yı, 1 Haziran 2024'te kurulan Malezya şirketi ECentra Sdn Bhd geliştirir ve satar. Nordora Vital, Avrupa'da bağımsız bir ECentra iş ortağıdır.", facts: [{"label": "Kuruluş", "value": "1 Haziran 2024"}, {"label": "Merkez", "value": "Kuala Lumpur, Malezya"}, {"label": "CEO", "value": "Marcus Saw"}, {"label": "Ofisler", "value": "Singapur ve Cakarta"}, {"label": "Üretim yeri", "value": "Tayvan"}] },
    meta: {
      title: "enerG+'yı paylaşın ve kazanın: iş ortağı olun",
      description:
        "enerG+'nın hissini seviyor musunuz? Nordora Vital aracılığıyla ECentra iş ortağı olun, arkadaşlarınıza, ailenize ve müşterilerinize önerin ve kazanın.",
    },
    eyebrow: "İş ortağı olun",
    title: "enerG+'nın keyfini paylaşın.",
    lead: "enerG+'nın hissini seviyor musunuz? Arkadaşlarınıza, ailenize ve müşterilerinize önerin ve ECentra iş ortağı olarak bununla kazanın. Kaydınızı bizzat yapıyor, başlarken yanınızda oluyoruz.",
    cta: "Daha fazla bilgi alın",
    howTitle: "Nasıl işler?",
    how: [
      { title: "Kaydınızı biz yaparız", body: "Bizzat, ECentra'ya, sponsorunuz Nordora Vital olarak." },
      { title: "Muhatabınız biz oluruz", body: "Sorular, ilk siparişler, başlangıç: kendi dilinizde konuşabileceğiniz tek bir kişi." },
      { title: "Sevdiğinizi paylaşırsınız", body: "Sevdiğiniz giysileri çevrenizdeki insanlara kendi temponuzda anlatın." },
    ],
    askTitle: "Daha fazla bilgi alın",
    askLead: "Bize birkaç bilgi gönderin; rahat ve yükümlülüksüz bir sohbet için sizinle iletişime geçelim.",
    form: {
      title: "İş ortaklığı hakkında bilgi alın",
      interest: "İstediğim",
      interestOptions: {
        prices: "enerG+'yı arkadaşlarım ve ailemle paylaşmak",
        business: "Müşterilerime de önermek",
        unsure: "Şimdilik sadece daha fazla bilgi almak",
      },
      sponsorNote: "Nordora Vital SIA, ECentra'da sponsorunuz olarak kaydedilecektir.",
      address: "Adresiniz",
      addressHelp: "ECentra kaydınız için gereklidir.",
      birthYear: "Doğum yılı (isteğe bağlı)",
      birthYearHelp: "ECentra yalnızca yetişkinleri kaydeder.",
      languagesLabel: "Görüşmemiz için tercih ettiğiniz dil",
      firstName: "Ad",
      lastName: "Soyad",
      email: "E-posta",
      phone: "Telefon",
      country: "Ülke",
      addressFields,
      message: "Sorular veya yorumlar (isteğe bağlı)",
      messagePlaceholder: "",
      consent: "Nordora Vital'in ECentra iş ortaklığı hakkında benimle iletişime geçmek için bilgilerimi kullanmasını kabul ediyorum.",
      privacyLink: "Gizlilik politikası",
      submit: "Daha fazla bilgi alın",
      sending: "Gönderiliyor…",
      successTitle: "Teşekkür ederiz, sizinle iletişime geçeceğiz.",
      successBody: "Size daha fazlasını anlatmak için bir veya iki iş günü içinde sizinle iletişime geçeceğiz. Onayınız olmadan hiçbir kayıt yapılmaz.",
      errorBody: "Talebiniz gönderilemedi. Lütfen tekrar deneyin veya bize info@nordoravital.com adresinden e-posta gönderin.",
      required: "zorunlu",
      errors: {
        firstName: "Lütfen adınızı girin.",
        lastName: "Lütfen soyadınızı girin.",
        email: "Lütfen geçerli bir e-posta adresi girin.",
        ...addressErrors,
        consent: "Sizinle iletişime geçebilmemiz için lütfen onay verin.",
        items: "",
      },
    },
    note: "Nordora Vital SIA bağımsız bir ECentra üyesidir. Ne kadar kazanacağınız kendi paylaşımınıza bağlıdır ve garanti edilmez. Kayıttan itibaren 10 iş günü içinde iptal edebilirsiniz.",
  },
  journal: {
    meta: {
      title: "Dergi: grafen giysi, uzak kızılötesi ve iyi oluş",
      description:
        "Grafen giysiler, uzak kızılötesi tekstiller, terahertz, uyku, seyahat ve aktif yaşam üzerine sade rehberler; Avrupa'da enerG+ sunan Nordora Vital'den.",
    },
    eyebrow: "Blog",
    title: "Wellness giyim hakkında net yanıtlar.",
    lead: "Grafenli giysiler yeni bir konu ve hakkında sade bir dille pek az şey yazılmış. Bu rehberler malzemeleri, bilimi ve günlük yaşamdaki yerini dürüstçe anlatıyor.",
    minutes: "dk okuma",
    published: "Yayınlanma",
    updated: "Güncellenme",
    sources: "Kaynaklar",
    keyTakeaways: "Kısaca",
    related: "Okumaya devam edin",
    backToJournal: "Tüm yazılar",
    productsTitle: "enerG+ koleksiyonundan",
  },
};
