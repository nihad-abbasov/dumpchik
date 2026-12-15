import type { CoverId } from "@/lib/covers";

export type Lang = "az" | "en" | "ru";

export const LANGS: { id: Lang; label: string; name: string }[] = [
  { id: "az", label: "AZ", name: "Azərbaycan dili" },
  { id: "en", label: "EN", name: "English" },
  { id: "ru", label: "RU", name: "Русский" },
];

export type Dictionary = {
  nav: {
    album: string;
    gallery: string;
    products: string;
    contact: string;
    order: string;
    cta: string;
    menu: string;
    close: string;
  };
  hero: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    body: string;
    primary: string;
    secondary: string;
  };
  placesLabel: string;
  places: string[];
  how: {
    eyebrow: string;
    title: string;
    steps: { title: string; body: string }[];
  };
  features: {
    eyebrow: string;
    title: string;
    body: string;
    imageAlt: string;
    items: { title: string; body: string }[];
  };
  styles: {
    eyebrow: string;
    title: string;
    body: string;
    colorLabel: string;
    titleLabel: string;
    placeholder: string;
    hint: string;
    cta: string;
    selected: string;
    catalog: string;
    full: string;
  };
  studio: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    body: string;
    spineLabel: string;
    spinePlaceholder: string;
    imageLabel: string;
    imageButton: string;
    imageChange: string;
    imageRemove: string;
    imageHint: string;
    imageError: string;
  };
  products: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    body: string;
    note: string;
    lines: Record<CoverId, string>;
  };
  proof: {
    eyebrow: string;
    title: string;
    facts: { value: string; label: string }[];
    quotesTitle: string;
    quotesNote: string;
    quoteMark: string;
    quotes: { text: string }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    items: { q: string; a: string }[];
  };
  cta: {
    title: string;
    body: string;
    button: string;
    imageAlt: string;
  };
  galleryPage: {
    eyebrow: string;
    title: string;
    body: string;
    shelf: string;
    note: string;
    cta: string;
  };
  contactPage: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    body: string;
    mailNote: string;
    instagramNote: string;
    whatsappNote: string;
    bring: string;
    imageAlt: string;
  };
  footer: {
    blurb: string;
    contact: string;
    instagram: string;
    whatsapp: string;
    placeLabel: string;
    place: string;
    note: string;
    rights: string;
  };
  a11y: {
    skip: string;
    themeToDark: string;
    themeToLight: string;
    lang: string;
    home: string;
  };
  whatsapp: {
    plain: string;
    withTitle: string;
    noTitle: string;
    spineLine: string;
    photoLine: string;
    spineMissing: string;
    photoReady: string;
    photoMissing: string;
  };
};

const az: Dictionary = {
  nav: {
    album: "Albom",
    gallery: "Nümunələr",
    products: "Məhsullar",
    contact: "Əlaqə",
    order: "Sifariş",
    cta: "WhatsApp",
    menu: "Menyu",
    close: "Bağla",
  },
  hero: {
    eyebrow: "Səyahət şəkilləri üçün albom",
    titleBefore: "Səfər bitəndə də ",
    titleAccent: "yanında",
    titleAfter: " qalsın.",
    body: "Dumpchik səyahət şəkillərinizi bərk üzlü alboma yığır. Siz örtüyün rəngini və üzündəki başlığı seçirsiniz — albom isə əldə qalır.",
    primary: "Sifarişə başla",
    secondary: "Necə hazırlanır",
  },
  placesLabel: "Xaric səfərindən sonra üzə yaza biləcəyiniz adlar",
  places: ["Avropa", "Çin", "Asiya", "İtaliya", "Yaponiya", "Paris", "İstanbul", "Misir"],
  how: {
    eyebrow: "Necə hazırlanır",
    title: "Üç addım, sonra rəf.",
    steps: [
      {
        title: "Örtüyü seçin",
        body: "Bir rəng seçin və albomun üzərinə səfərin adını yazın.",
      },
      {
        title: "Şəkilləri göndərin",
        body: "Səyahətdən qalan kadrları WhatsApp-la bizə göndərin.",
      },
      {
        title: "Rəfə qoyun",
        body: "Albom hazır olanda onu əldə saxlayırsınız.",
      },
    ],
  },
  features: {
    eyebrow: "Albom",
    title: "Rəfdə duran səfər.",
    body: "Dumpchik klassik bərk üzlü albomdur. İçində sizin səfəriniz qalır. Bu səhifədə iki seçim var: örtüyün rəngi və başlıq.",
    imageAlt: "Açıq bərk üzlü albom və üzərinə qoyulmuş səfər şəkilləri",
    items: [
      {
        title: "Bərk üz",
        body: "Klassik bərk üz. Rəfdə durur, əldə açılır.",
      },
      {
        title: "Rənglər",
        body: "İsti tonlar, göy rənglər, meşə, qum, yasəmən və gecə.",
      },
      {
        title: "Sizin başlığınız",
        body: "Üzə səfərin adını yazırıq. Bir şəhər, bir il, ya da bir adam.",
      },
      {
        title: "İçində şəkillər",
        body: "Albom səyahətin fotolarını saxlamaq üçündür.",
      },
      {
        title: "Hədiyyə də olur",
        body: "Öz səfəriniz üçün, ya da birinə vermək üçün.",
      },
      {
        title: "Azərbaycan",
        body: "İndi sifarişləri Azərbaycan üzrə qəbul edirik.",
      },
    ],
  },
  styles: {
    eyebrow: "Örtüklər",
    title: "Üzünü siz seçirsiniz.",
    body: "Rəngi seçin, başlığı yazın. Albom seçiminizi göstərir. Bəyəndinizsə, həmin seçimlə bizə yazın.",
    colorLabel: "Örtük rəngi",
    titleLabel: "Başlıq",
    placeholder: "Avropa — 2026",
    hint: "Başlıq boş qalsa da yaza bilərsiniz. Sonra birlikdə dəqiqləşdirərik.",
    cta: "Bu albomla yazın",
    selected: "Seçildi",
    catalog: "Bütün örtüklərə baxın",
    full: "Albomu düzəldin",
  },
  studio: {
    eyebrow: "Albom",
    titleBefore: "Üzü, onurğası ",
    titleAccent: "və şəkli",
    titleAfter: " sizindir.",
    body: "Rəngi seçin. Üzə başlığı yazın. Belə səfərin adını qoyun. Başlığın altına səfərdən bir şəkil qoyun.",
    spineLabel: "Onurğa",
    spinePlaceholder: "Amsterdam",
    imageLabel: "Üz şəkli",
    imageButton: "Şəkil seçin",
    imageChange: "Şəkli dəyişin",
    imageRemove: "Sil",
    imageHint: "Şəkil başlığın altında durur. Səfərinizdən bir kadr seçin.",
    imageError: "Bu fayl açılmadı. Başqa şəkil seçin.",
  },
  products: {
    eyebrow: "Məhsullar",
    titleBefore: "Bir albom. ",
    titleAccent: "Çox rəng.",
    titleAfter: "",
    body: "Dumpchik klassik bərk üzlü albomdur. Səfərin şəkilləri içində qalır. Siz örtüyün rəngini və başlığı seçirsiniz.",
    note: "Qiymət saytda yoxdur. Seçdiyiniz üz və başlıq WhatsApp mesajına düşür. Çatdırılma indi Azərbaycan üzrədir.",
    lines: {
      coral: "Axşam işığı kimi isti.",
      amber: "Qızıl saatın rəngi.",
      peach: "Yumşaqdır, hədiyyə üçün də.",
      terracotta: "Torpaq və gün batımı.",
      fuchsia: "Bazar axşamı, bir gül.",
      rose: "Yumşaq çəhrayı, açıq bir üz.",
      pomegranate: "Dərin qırmızı. Başlıq açıq durur.",
      sky: "Açıq göy, səhər işığı.",
      azure: "Təmiz mavi.",
      sea: "Dənizin dərin rəngi.",
      cobalt: "Dolu göy.",
      navy: "Gecə göyü. Başlıq açıq durur.",
      forest: "Sıx meşə.",
      emerald: "Dərin yaşıl.",
      sand: "İsti qum.",
      gold: "Qızıl saatdan bir az sonra.",
      lilac: "Açıq yasəmən.",
      plum: "Tünd meyvə rəngi.",
      cream: "Sakit, demək olar ki, kağız.",
      night: "Ən tünd üz. Başlıq işıq saçır.",
    },
  },
  proof: {
    eyebrow: "Qısa",
    title: "İndidən bəlli olanlar.",
    facts: [
      { value: "20", label: "örtük rəngi" },
      { value: "Aa", label: "sizin başlığınız" },
      { value: "1", label: "bərk üzlü forma" },
      { value: "AZ", label: "çatdırılma indi" },
    ],
    quotesTitle: "Nümunə sözlər",
    quotesNote:
      "Bunlar real müştəri rəyi deyil. Albomdan necə danışa biləcəyimizi göstərən nümunələrdir.",
    quoteMark: "Nümunə",
    quotes: [
      { text: "Səfərdən sonra telefonu qarışdırmadım. Albomu açdım." },
      {
        text: "Anama hədiyyə idi. Rəngi o seçdi, başlığı mən yazdım.",
      },
      { text: "Şəkillər qovluqda itib gedirdi. İndi bir dənə əşya var." },
    ],
  },
  faq: {
    eyebrow: "Suallar",
    title: "Yazmazdan əvvəl.",
    items: [
      {
        q: "Dumpchik nədir?",
        a: "Səyahət şəkillərini saxlamaq üçün hazırlanan bərk üzlü albomdur.",
      },
      {
        q: "Nəyi seçə bilərəm?",
        a: "Örtüyün rəngini, üzdəki başlığı, beldəki səfər adını və başlığın altındakı şəkli. Ölçü və səhifə düzümü bu saytda yoxdur.",
      },
      {
        q: "Şəkillər içində necə durur?",
        a: "Albom sizin səfər fotolarınız üçündür. Neçə şəkil sığacağı və içinin düzümü barədə WhatsApp-da danışırıq.",
      },
      {
        q: "Qiymət niyə görünmür?",
        a: "Qiyməti hələ saytda göstərmirik. Yazın, albomunuza görə danışaq.",
      },
      {
        q: "Hara çatdırırsınız?",
        a: "İndi Azərbaycan üzrə.",
      },
      {
        q: "Necə sifariş edim?",
        a: "Sifariş səhifəsində formu doldur. “WhatsApp-da göndər” seçdiyin üzü mesaja qoyur. Örtüyü ayrıca seçmisənsə, “Bu albomla yazın” da işləyir.",
      },
    ],
  },
  cta: {
    title: "Bir səfəri rəfə qoyun.",
    body: "Örtüyü və başlığı seçin, sonra bizə yazın. Dumpchik qalanını sizinlə danışır.",
    button: "Sifarişə başla",
    imageAlt: "Mərcan, kəhrəba və fuşya rəngli üç bərk üzlü albom",
  },
  galleryPage: {
    eyebrow: "Nümunələr",
    title: "Rəfdən birini aç.",
    body: "Bir səfəri seç. Həmin üz irəli gəlir, qalanı rəfdə qalır.",
    shelf: "Səfərlər",
    note: "Bunlar nümunə üzlərdir. Sənin albomun sənin şəkillərindən hazırlanacaq.",
    cta: "Sifarişə başla",
  },
  contactPage: {
    eyebrow: "Əlaqə",
    titleBefore: "Məktub ",
    titleAccent: "albomun",
    titleAfter: " başlanğıcıdır.",
    body: "Hansı yolla yazsanız, eyni söhbət başlayır. Örtüyü, başlığı və səfəri bir neçə cümlə ilə göndərin.",
    mailNote: "Məktub bu ünvana gəlir.",
    instagramNote: "Albomlar və səfər şəkilləri.",
    whatsappNote: "Sifariş üçün ən qısa yol.",
    bring: "Örtüyün rəngi, üz başlığı və səfərin adı kifayətdir. Qiymət və çatdırılma burada danışılır. Çatdırılma indi Azərbaycan üzrədir.",
    imageAlt: "Dənizə baxan pəncərənin yanında səhər qəhvəsi və səfər şəkilləri",
  },
  footer: {
    blurb: "Səyahət şəkilləri üçün bərk üzlü albom.",
    contact: "Əlaqə",
    instagram: "Instagram",
    whatsapp: "WhatsApp",
    placeLabel: "Harada",
    place: "Azərbaycan",
    note: "Qiymət və çatdırılma detallarını WhatsApp-da dəqiqləşdiririk.",
    rights: "© 2026 Dumpchik",
  },
  a11y: {
    skip: "Məzmuna keç",
    themeToDark: "Qaranlıq mövzu",
    themeToLight: "İşıqlı mövzu",
    lang: "Dil",
    home: "Dumpchik, yuxarı qayıt",
  },
  whatsapp: {
    plain: "Salam Dumpchik! Səfər albomu haqqında məlumat almaq istəyirəm.",
    withTitle:
      "Salam Dumpchik! Səfər albomu istəyirəm.\nÖrtük: {cover}\nBaşlıq: {title}",
    noTitle:
      "Salam Dumpchik! Səfər albomu istəyirəm.\nÖrtük: {cover}\nBaşlıq hələ yoxdur.",
    spineLine: "Onurğa: {spine}",
    photoLine: "Üz şəkli: {photo}",
    spineMissing: "hələ yoxdur",
    photoReady: "seçildi, söhbətdə göndərəcəyəm",
    photoMissing: "hələ yoxdur",
  },
};

const en: Dictionary = {
  nav: {
    album: "Album",
    gallery: "Samples",
    products: "Products",
    contact: "Contact",
    order: "Order",
    cta: "WhatsApp",
    menu: "Menu",
    close: "Close",
  },
  hero: {
    eyebrow: "An album for travel photos",
    titleBefore: "Let the trip stay ",
    titleAccent: "with you",
    titleAfter: ".",
    body: "Dumpchik gathers the photos from a trip into a hardcover album you can hold. You choose the cover color and the title on the front.",
    primary: "Start an order",
    secondary: "How it is made",
  },
  placesLabel: "Names you could write on the cover after a trip abroad",
  places: ["Europe", "China", "Asia", "Italy", "Japan", "Paris", "Istanbul", "Egypt"],
  how: {
    eyebrow: "How it is made",
    title: "Three steps, then a shelf.",
    steps: [
      {
        title: "Choose the cover",
        body: "Pick a color and put the name of the trip on the front.",
      },
      {
        title: "Send the photos",
        body: "Share the frames from the journey with us on WhatsApp.",
      },
      {
        title: "Keep it close",
        body: "When the album is ready, it stays with you.",
      },
    ],
  },
  features: {
    eyebrow: "The album",
    title: "A trip that stands on a shelf.",
    body: "Dumpchik is a classic hardcover album. Your trip stays inside it. Two choices live on this page: the cover color and the title.",
    imageAlt: "An open hardcover album with travel photographs resting on the page",
    items: [
      {
        title: "Hardcover",
        body: "A classic solid cover. It stands on a shelf and opens in your hands.",
      },
      {
        title: "Many colors",
        body: "Warm tones, blues, forest, sand, lilac, and night.",
      },
      {
        title: "Your title",
        body: "We put the name of the trip on the cover. A city, a year, or a person.",
      },
      {
        title: "Photos inside",
        body: "The album is for keeping the photographs from a journey.",
      },
      {
        title: "A gift, too",
        body: "For your own trip, or to give to someone.",
      },
      {
        title: "Azerbaijan",
        body: "Orders are open across Azerbaijan for now.",
      },
    ],
  },
  styles: {
    eyebrow: "Covers",
    title: "You choose the face of it.",
    body: "Pick a color and write a title. The album shows your choice. If you like it, write to us with that same choice.",
    colorLabel: "Cover color",
    titleLabel: "Title",
    placeholder: "Europe — 2026",
    hint: "You can write to us with the title still empty. We will settle it together.",
    cta: "Write with this album",
    selected: "Selected",
    catalog: "See every cover",
    full: "Shape your album",
  },
  studio: {
    eyebrow: "Album",
    titleBefore: "The face, the spine, ",
    titleAccent: "and the photograph",
    titleAfter: " are yours.",
    body: "Choose the color. Write the title on the front. Put the trip name on the spine. Place a photograph from the trip under the title.",
    spineLabel: "Spine",
    spinePlaceholder: "Amsterdam",
    imageLabel: "Cover photograph",
    imageButton: "Choose a photograph",
    imageChange: "Change the photograph",
    imageRemove: "Remove",
    imageHint: "The photograph sits under the title. Choose a frame from your trip.",
    imageError: "This file did not open. Choose another photograph.",
  },
  products: {
    eyebrow: "Products",
    titleBefore: "One album. ",
    titleAccent: "Many colors.",
    titleAfter: "",
    body: "Dumpchik is a classic hardcover album. The photographs from a trip stay inside. You choose the cover color and the title.",
    note: "There is no price on the site. The cover and title you choose go into the WhatsApp message. Shipping is across Azerbaijan for now.",
    lines: {
      coral: "Warm, like evening light.",
      amber: "The color of golden hour.",
      peach: "Soft enough to give as a gift.",
      terracotta: "Earth and sunset.",
      fuchsia: "An evening market, one flower.",
      rose: "A soft pink, an open face.",
      pomegranate: "A deep red. The title sits in a light color.",
      sky: "A light blue, morning light.",
      azure: "A clear blue.",
      sea: "The deep color of the sea.",
      cobalt: "A full blue.",
      navy: "Night blue. The title sits light.",
      forest: "A dense forest.",
      emerald: "A deep green.",
      sand: "Warm sand.",
      gold: "A step past golden hour.",
      lilac: "A pale lilac.",
      plum: "A dark fruit color.",
      cream: "Quiet, almost paper.",
      night: "The darkest face. The title reads bright.",
    },
  },
  proof: {
    eyebrow: "In short",
    title: "What is already clear.",
    facts: [
      { value: "20", label: "cover colors" },
      { value: "Aa", label: "your title" },
      { value: "1", label: "hardcover form" },
      { value: "AZ", label: "shipping for now" },
    ],
    quotesTitle: "Sample lines",
    quotesNote:
      "These are not real customer reviews. They are samples of how we might talk about the album.",
    quoteMark: "Sample",
    quotes: [
      { text: "After the trip I stopped scrolling. I opened the album." },
      { text: "It was a gift for my mother. She picked the color. I wrote the title." },
      { text: "The photos were lost in folders. Now there is one object." },
    ],
  },
  faq: {
    eyebrow: "Questions",
    title: "Before you write.",
    items: [
      {
        q: "What is Dumpchik?",
        a: "A hardcover album made to keep travel photographs.",
      },
      {
        q: "What can I choose?",
        a: "The cover color, the title on the front, the trip name on the spine, and a photograph under the title. Size and page layout are not chosen on this site.",
      },
      {
        q: "How do the photos sit inside?",
        a: "The album is for your travel photographs. How many fit, and how they are arranged, is something we talk through on WhatsApp.",
      },
      {
        q: "Why is there no price?",
        a: "The price is not on the site yet. Write to us and we will talk about your album.",
      },
      {
        q: "Where do you ship?",
        a: "Across Azerbaijan, for now.",
      },
      {
        q: "How do I order?",
        a: "Fill in the form on the Order page. It opens WhatsApp with your choices. If you picked a cover on its own, “Write with this album” still sends that choice.",
      },
    ],
  },
  cta: {
    title: "Put one trip on a shelf.",
    body: "Choose the cover and the title, then write to us. Dumpchik talks through the rest with you.",
    button: "Start an order",
    imageAlt: "Three hardcover albums in coral, amber, and fuchsia",
  },
  galleryPage: {
    eyebrow: "Samples",
    title: "Open one from the shelf.",
    body: "Pick a trip. That cover comes forward, and the rest stay on the shelf.",
    shelf: "Trips",
    note: "These covers are samples. Your album will be made from your own photographs.",
    cta: "Start an order",
  },
  contactPage: {
    eyebrow: "Contact",
    titleBefore: "A note is ",
    titleAccent: "where the album",
    titleAfter: " begins.",
    body: "Whichever way you write, the same conversation begins. Send the cover, the title, and the trip in a few lines.",
    mailNote: "A letter comes to this address.",
    instagramNote: "Albums and travel photographs.",
    whatsappNote: "The shortest way to order.",
    bring: "The cover color, the title, and the name of the trip are enough to start. Price and delivery are settled in the conversation. Shipping is across Azerbaijan for now.",
    imageAlt: "Morning coffee and travel photographs on a table by a window facing the sea",
  },
  footer: {
    blurb: "A hardcover album for travel photographs.",
    contact: "Contact",
    instagram: "Instagram",
    whatsapp: "WhatsApp",
    placeLabel: "Where",
    place: "Azerbaijan",
    note: "Price and shipping details are settled on WhatsApp.",
    rights: "© 2026 Dumpchik",
  },
  a11y: {
    skip: "Skip to content",
    themeToDark: "Dark theme",
    themeToLight: "Light theme",
    lang: "Language",
    home: "Dumpchik, back to top",
  },
  whatsapp: {
    plain: "Hi Dumpchik! I would like to know more about a travel album.",
    withTitle:
      "Hi Dumpchik! I would like a travel album.\nCover: {cover}\nTitle: {title}",
    noTitle:
      "Hi Dumpchik! I would like a travel album.\nCover: {cover}\nI have not chosen a title yet.",
    spineLine: "Spine: {spine}",
    photoLine: "Cover photograph: {photo}",
    spineMissing: "not chosen yet",
    photoReady: "chosen, I will send it in the chat",
    photoMissing: "not chosen yet",
  },
};

const ru: Dictionary = {
  nav: {
    album: "Альбом",
    gallery: "Примеры",
    products: "Альбомы",
    contact: "Связь",
    order: "Заказ",
    cta: "WhatsApp",
    menu: "Меню",
    close: "Закрыть",
  },
  hero: {
    eyebrow: "Альбом для фотографий из путешествий",
    titleBefore: "Пусть поездка ",
    titleAccent: "останется",
    titleAfter: " с вами.",
    body: "Dumpchik собирает фотографии из путешествия в альбом с твёрдой обложкой. Вы выбираете цвет обложки и название на ней — альбом остаётся в руках.",
    primary: "Начать заказ",
    secondary: "Как делается",
  },
  placesLabel: "Имена, которые можно написать на обложке после поездки за границу",
  places: ["Европа", "Китай", "Азия", "Италия", "Япония", "Париж", "Стамбул", "Египет"],
  how: {
    eyebrow: "Как делается",
    title: "Три шага, потом полка.",
    steps: [
      {
        title: "Выберите обложку",
        body: "Выберите цвет и напишите на альбоме имя поездки.",
      },
      {
        title: "Пришлите фотографии",
        body: "Отправьте кадры из путешествия нам в WhatsApp.",
      },
      {
        title: "Поставьте на полку",
        body: "Когда альбом готов, он остаётся у вас.",
      },
    ],
  },
  features: {
    eyebrow: "Альбом",
    title: "Поездка, которая стоит на полке.",
    body: "Dumpchik — классический альбом в твёрдой обложке. Внутри остаётся ваша поездка. На этой странице два выбора: цвет обложки и название.",
    imageAlt: "Открытый альбом в твёрдой обложке и фотографии из поездки на странице",
    items: [
      {
        title: "Твёрдая обложка",
        body: "Классическая форма. Стоит на полке и открывается в руках.",
      },
      {
        title: "Много цветов",
        body: "Тёплые тона, синие, лес, песок, сирень и ночь.",
      },
      {
        title: "Ваше название",
        body: "На обложке будет имя поездки. Город, год или человек.",
      },
      {
        title: "Фотографии внутри",
        body: "Альбом нужен, чтобы хранить снимки из путешествия.",
      },
      {
        title: "И как подарок",
        body: "Для своей поездки или чтобы отдать кому-то.",
      },
      {
        title: "Азербайджан",
        body: "Сейчас заказы принимаем по Азербайджану.",
      },
    ],
  },
  styles: {
    eyebrow: "Обложки",
    title: "Лицо альбома выбираете вы.",
    body: "Выберите цвет и напишите название. Альбом показывает ваш выбор. Если он нравится — напишите нам с этим же выбором.",
    colorLabel: "Цвет обложки",
    titleLabel: "Название",
    placeholder: "Европа — 2026",
    hint: "Можно написать и без названия. Потом уточним его вместе.",
    cta: "Написать с этим альбомом",
    selected: "Выбрано",
    catalog: "Смотреть все обложки",
    full: "Собрать свой альбом",
  },
  studio: {
    eyebrow: "Альбом",
    titleBefore: "Лицо, корешок ",
    titleAccent: "и снимок",
    titleAfter: " — ваши.",
    body: "Выберите цвет. Напишите название на лице. На корешок — имя поездки. Под названием — снимок из поездки.",
    spineLabel: "Корешок",
    spinePlaceholder: "Амстердам",
    imageLabel: "Снимок на обложке",
    imageButton: "Выбрать снимок",
    imageChange: "Сменить снимок",
    imageRemove: "Убрать",
    imageHint: "Снимок стоит под названием. Выберите кадр из поездки.",
    imageError: "Файл не открылся. Выберите другой снимок.",
  },
  products: {
    eyebrow: "Альбомы",
    titleBefore: "Один альбом. ",
    titleAccent: "Много цветов.",
    titleAfter: "",
    body: "Dumpchik — классический альбом в твёрдой обложке. Снимки из поездки остаются внутри. Вы выбираете цвет обложки и название.",
    note: "Цены на сайте нет. Выбранная обложка и название уходят в сообщение WhatsApp. Пока отправляем по Азербайджану.",
    lines: {
      coral: "Тёплый, как вечерний свет.",
      amber: "Цвет золотого часа.",
      peach: "Мягкий — и для подарка тоже.",
      terracotta: "Земля и закат.",
      fuchsia: "Вечерний базар, один цветок.",
      rose: "Мягкий розовый, открытое лицо.",
      pomegranate: "Глубокий красный. Название лежит светлым.",
      sky: "Светло-синий, утренний свет.",
      azure: "Чистая лазурь.",
      sea: "Глубокий цвет моря.",
      cobalt: "Насыщенный синий.",
      navy: "Ночной синий. Название светлое.",
      forest: "Густой лес.",
      emerald: "Глубокий зелёный.",
      sand: "Тёплый песок.",
      gold: "Чуть дальше золотого часа.",
      lilac: "Бледная сирень.",
      plum: "Цвет тёмного плода.",
      cream: "Спокойный, почти бумага.",
      night: "Самая тёмная обложка. Название светится.",
    },
  },
  proof: {
    eyebrow: "Коротко",
    title: "Что уже понятно.",
    facts: [
      { value: "20", label: "цветов обложки" },
      { value: "Aa", label: "ваше название" },
      { value: "1", label: "твёрдая форма" },
      { value: "AZ", label: "доставка сейчас" },
    ],
    quotesTitle: "Примеры фраз",
    quotesNote:
      "Это не настоящие отзывы. Так мы показываем, как можно говорить об альбоме.",
    quoteMark: "Пример",
    quotes: [
      { text: "После поездки руки тянутся не к телефону, а к альбому." },
      { text: "Это был подарок маме. Цвет выбрала она, название написал я." },
      { text: "Снимки терялись в папках. Теперь есть одна вещь." },
    ],
  },
  faq: {
    eyebrow: "Вопросы",
    title: "Прежде чем написать.",
    items: [
      {
        q: "Что такое Dumpchik?",
        a: "Альбом в твёрдой обложке, чтобы хранить фотографии из путешествий.",
      },
      {
        q: "Что я могу выбрать?",
        a: "Цвет обложки, название на лицевой стороне, имя поездки на корешке и фотографию под названием. Размер и вёрстку страниц на этом сайте не выбирают.",
      },
      {
        q: "Как фотографии лежат внутри?",
        a: "Альбом для ваших снимков из поездки. Сколько их поместится и как они лягут — об этом говорим в WhatsApp.",
      },
      {
        q: "Почему нет цены?",
        a: "Цены на сайте пока нет. Напишите, и мы поговорим о вашем альбоме.",
      },
      {
        q: "Куда доставляете?",
        a: "Пока по Азербайджану.",
      },
      {
        q: "Как заказать?",
        a: "Заполните форму на странице «Заказ». Она откроет WhatsApp с вашим выбором. Если обложку выбрали отдельно, кнопка «Написать с этим альбомом» тоже отправит её.",
      },
    ],
  },
  cta: {
    title: "Поставьте одну поездку на полку.",
    body: "Выберите обложку и название, потом напишите нам. Остальное Dumpchik обсудит с вами.",
    button: "Начать заказ",
    imageAlt: "Три альбома в твёрдой обложке: коралл, янтарь и фуксия",
  },
  galleryPage: {
    eyebrow: "Примеры",
    title: "Откройте один с полки.",
    body: "Выберите поездку. Эта обложка выходит вперёд, остальные остаются на полке.",
    shelf: "Поездки",
    note: "Это примеры обложек. Ваш альбом соберём из ваших фотографий.",
    cta: "Начать заказ",
  },
  contactPage: {
    eyebrow: "Связь",
    titleBefore: "Письмо — ",
    titleAccent: "начало",
    titleAfter: " альбома.",
    body: "Каким бы путём вы ни написали, разговор начинается один и тот же. Отправьте обложку, название и поездку в нескольких строках.",
    mailNote: "Письмо приходит на этот адрес.",
    instagramNote: "Альбомы и фотографии из поездок.",
    whatsappNote: "Самый короткий путь к заказу.",
    bring: "Достаточно цвета обложки, названия и имени поездки. Цену и доставку обсуждаем в переписке. Пока отправляем по Азербайджану.",
    imageAlt: "Утренний кофе и фотографии из поездки на столе у окна к морю",
  },
  footer: {
    blurb: "Альбом в твёрдой обложке для фотографий из путешествий.",
    contact: "Связь",
    instagram: "Instagram",
    whatsapp: "WhatsApp",
    placeLabel: "Где",
    place: "Азербайджан",
    note: "Цену и доставку уточняем в WhatsApp.",
    rights: "© 2026 Dumpchik",
  },
  a11y: {
    skip: "К содержанию",
    themeToDark: "Тёмная тема",
    themeToLight: "Светлая тема",
    lang: "Язык",
    home: "Dumpchik, наверх",
  },
  whatsapp: {
    plain:
      "Здравствуйте, Dumpchik! Хочу узнать об альбоме для фотографий из путешествий.",
    withTitle:
      "Здравствуйте, Dumpchik! Хочу альбом для путешествия.\nОбложка: {cover}\nНазвание: {title}",
    noTitle:
      "Здравствуйте, Dumpchik! Хочу альбом для путешествия.\nОбложка: {cover}\nНазвание пока не выбрано.",
    spineLine: "Корешок: {spine}",
    photoLine: "Фото на обложке: {photo}",
    spineMissing: "пока нет",
    photoReady: "выбрано, отправлю в переписке",
    photoMissing: "пока нет",
  },
};

export const dictionaries: Record<Lang, Dictionary> = { az, en, ru };

export function isLang(value: string | null): value is Lang {
  return value === "az" || value === "en" || value === "ru";
}
