import type { Lang } from "@/lib/dictionary";

export type InfoKind = "about" | "terms" | "refund" | "privacy";

export type InfoCopy = {
  eyebrow: string;
  title: string;
  lede: string;
  sections: { heading: string; paragraphs: string[] }[];
};

const az: Record<InfoKind, InfoCopy> = {
  about: {
    eyebrow: "Haqqımızda",
    title: "Səyahəti rəfə qoyuruq.",
    lede: "Dumpchik səyahət şəkilləri üçün bərk üzlü albomdur. Telefon qovluğunda itib gedən kadrları bir əşyaya yığırıq — rəfdə duran, əldə açılan alboma.",
    sections: [
      {
        heading: "Nə edirik",
        paragraphs: [
          "Siz örtüyün rəngini və başlığı seçirsiniz. Üzə səyahətin adını yazırıq, onurğada da eyni ad qalır. İçində sizin fotolarınız durur.",
          "İyirmi örtük rəngi var. Ölçü və səhifə düzümü saytda seçilmir — onu albomunuza görə WhatsApp-da danışırıq.",
        ],
      },
      {
        heading: "Necə başlayır",
        paragraphs: [
          "Sifariş formasını doldurursunuz və mesaj WhatsApp-da açılır. Sifarişi təsdiqləyəndən sonra şəkilləri siz göndərirsiniz. Saytda yükləmə yoxdur.",
          "Albom 40 AZN-dən başlayır və adətən 3–5 gün çəkir. Dəqiq məbləğ örtüyə və şəkil sayına görə WhatsApp-da dəqiqləşir.",
        ],
      },
      {
        heading: "Harada",
        paragraphs: [
          "İndi sifarişləri Azərbaycan üzrə qəbul edirik. Yazmaq üçün WhatsApp, Instagram və dumpchik@gmail.com açıqdır.",
        ],
      },
    ],
  },
  terms: {
    eyebrow: "Şərtlər",
    title: "Sifariş necə bağlanır.",
    lede: "Dumpchik-dən albom sifariş etmək bu şərtlərlə başlayır. Səhifə 2026-cı il üçündür.",
    sections: [
      {
        heading: "Sifariş",
        paragraphs: [
          "Sifariş saytdakı forma ilə başlayır və WhatsApp mesajı ilə davam edir. Mesajı göndərmək hələ ödəniş deyil. Sifariş biz təsdiqləyəndə və şəkillər gələndə bağlanır.",
          "Örtük rəngi, başlıq, onurğa yazısı və təxmini şəkil sayı mesajda görünür. Sonradan birlikdə dəqiqləşdirə bilərik.",
        ],
      },
      {
        heading: "Şəkillər",
        paragraphs: [
          "Şəkilləri sifariş təsdiqlənəndən sonra siz göndərirsiniz. Onlar yalnız sizin albomunuzu hazırlamaq üçündür.",
          "Albom sizin materialınızla yığılır. Başqa birinin albomuna çevrilmir.",
        ],
      },
      {
        heading: "Qiymət və çatdırılma",
        paragraphs: [
          "Albom 40 AZN-dən başlayır. Çatdırılma Bakıda əldəndir: Elmlər Akademiyası, Gənclik və Xalqlar dostluğu. Azərbaycanın qalan yerlərinə kuryer gedir. Adətən 3–5 gün çəkir.",
        ],
      },
      {
        heading: "Geri qaytarma",
        paragraphs: [
          "Hazır albom geri alınmır. Səbəbini Geri qaytarma səhifəsində yazmışıq. Bizim buraxdığımız səhvi isə düzəldirik.",
        ],
      },
    ],
  },
  refund: {
    eyebrow: "Geri qaytarma",
    title: "Hazır albomu geri almırıq.",
    lede: "Dumpchik-də geri qaytarma yoxdur. Albom sizin şəkillərinizdən və sizin başlığınızla hazırlanır, onu başqasına satmaq olmur.",
    sections: [
      {
        heading: "Niyə",
        paragraphs: [
          "Örtük, başlıq və içindəki fotolar sizə məxsusdur. Fikriniz dəyişsə, rəngi bəyənməsəniz və ya albomu artıq istəməsəniz, pulu qaytarmırıq və albomu geri götürmürük.",
          "Sifarişi şəkillər bizə çatmamışdan əvvəl dayandırmaq olar. Bunu WhatsApp-da yazın. İş başladıqdan sonra dayandırma yoxdur.",
        ],
      },
      {
        heading: "Bizim səhv",
        paragraphs: [
          "Əgər albomda bizim səhvimiz varsa — söz səhv yazılıbsa, rəng sifarişdəkindən başqadır, şəkillər qarışıbsa — onu düzəldirik. Bu, geri qaytarma deyil. Düzəlişdir.",
          "Səhvi alan kimi WhatsApp-la yazın və albomun şəklini göndərin.",
        ],
      },
    ],
  },
  privacy: {
    eyebrow: "Məxfilik",
    title: "Sifarişdən artıq heç nə saxlamırıq.",
    lede: "Dumpchik adınızı, WhatsApp nömrənizi və albom üçün göndərdiyiniz şəkilləri yalnız sifarişi hazırlamaq üçün işlədir.",
    sections: [
      {
        heading: "Nə gəlir",
        paragraphs: [
          "Formada ad və WhatsApp nömrəsi yazırsınız. Mesaj açılınca söhbətə örtük, başlıq və səyahətin adı da düşür. Şəkillər sonra, təsdiqdən sonra gəlir.",
          "Bu məlumatı reklam üçün satmırıq və başqa xidmətə vermirik.",
        ],
      },
      {
        heading: "Cihazınızda qalan",
        paragraphs: [
          "Sayt dil və mövzu seçimini brauzerinizdə saxlayır ki, növbəti dəfə eyni görünsün. Bu seçim bizə göndərilmir.",
        ],
      },
      {
        heading: "Yazın",
        paragraphs: [
          "Məlumatınız barədə sual üçün dumpchik@gmail.com ünvanına və ya WhatsApp-a yaza bilərsiniz.",
        ],
      },
    ],
  },
};

const en: Record<InfoKind, InfoCopy> = {
  about: {
    eyebrow: "About",
    title: "We put the trip on a shelf.",
    lede: "Dumpchik is a hardcover album for travel photographs. We turn the frames that get lost in a phone into one object you can hold.",
    sections: [
      {
        heading: "What we make",
        paragraphs: [
          "You choose the cover color and the title. We put the name of the trip on the front and on the spine. Your photographs stay inside.",
          "There are twenty cover colors. Size and page layout are not chosen on the site. We settle those on WhatsApp, for your album.",
        ],
      },
      {
        heading: "How it starts",
        paragraphs: [
          "You fill in the order form and the message opens on WhatsApp. After we confirm the order, you send the photographs. There is no upload on the site.",
          "Albums start at 40 AZN and usually take 3–5 days. The exact amount depends on the cover and the number of photographs, and we confirm it on WhatsApp.",
        ],
      },
      {
        heading: "Where",
        paragraphs: [
          "Orders are open across Azerbaijan for now. You can reach us on WhatsApp, Instagram, and at dumpchik@gmail.com.",
        ],
      },
    ],
  },
  terms: {
    eyebrow: "Terms",
    title: "How an order is made.",
    lede: "Ordering an album from Dumpchik starts with these terms. This page is for 2026.",
    sections: [
      {
        heading: "The order",
        paragraphs: [
          "An order begins with the form on the site and continues in WhatsApp. Sending the message is not yet a payment. The order is set when we confirm it and the photographs arrive.",
          "The cover color, title, spine line, and approximate photo count appear in the message. We can still settle details together afterwards.",
        ],
      },
      {
        heading: "Photographs",
        paragraphs: [
          "You send the photographs after the order is confirmed. They are used only to make your album.",
          "The album is built from your material. It is not turned into someone else’s book.",
        ],
      },
      {
        heading: "Price and delivery",
        paragraphs: [
          "Albums start at 40 AZN. In Baku we hand them over at Elmlər Akademiyası, Gənclik, and Xalqlar Dostluğu. The rest of Azerbaijan is delivered by courier. It usually takes 3–5 days.",
        ],
      },
      {
        heading: "Returns",
        paragraphs: [
          "A finished album is not taken back. The reason is on the Refund page. If we make a mistake, we correct it.",
        ],
      },
    ],
  },
  refund: {
    eyebrow: "Refunds",
    title: "We do not take a finished album back.",
    lede: "Dumpchik has no refunds. The album is made from your photographs and with your title, so it cannot be sold to anyone else.",
    sections: [
      {
        heading: "Why",
        paragraphs: [
          "The cover, the title, and the photographs belong to you. If you change your mind, dislike the color, or no longer want the album, we do not return the money and we do not take the album back.",
          "You can stop an order before the photographs reach us. Write on WhatsApp. Once the work has started, it is not stopped.",
        ],
      },
      {
        heading: "Our mistake",
        paragraphs: [
          "If the album has our mistake — a word is wrong, the color is not the one you ordered, the photographs are mixed up — we correct it. That is not a refund. It is a correction.",
          "Write on WhatsApp as soon as you see it, and send a photograph of the album.",
        ],
      },
    ],
  },
  privacy: {
    eyebrow: "Privacy",
    title: "We keep only what the order needs.",
    lede: "Dumpchik uses your name, your WhatsApp number, and the photographs you send only to make the album.",
    sections: [
      {
        heading: "What arrives",
        paragraphs: [
          "The form asks for your name and WhatsApp number. When the message opens, the cover, title, and trip go into the chat. Photographs come later, after confirmation.",
          "We do not sell this information for advertising, and we do not pass it to another service.",
        ],
      },
      {
        heading: "What stays on your device",
        paragraphs: [
          "The site stores your language and theme in the browser so the next visit looks the same. That choice is not sent to us.",
        ],
      },
      {
        heading: "Write to us",
        paragraphs: [
          "For a question about your information, write to dumpchik@gmail.com or on WhatsApp.",
        ],
      },
    ],
  },
};

const ru: Record<InfoKind, InfoCopy> = {
  about: {
    eyebrow: "О нас",
    title: "Мы ставим поездку на полку.",
    lede: "Dumpchik — альбом в твёрдой обложке для фотографий из путешествий. Кадры, которые теряются в телефоне, мы собираем в одну вещь.",
    sections: [
      {
        heading: "Что мы делаем",
        paragraphs: [
          "Вы выбираете цвет обложки и название. Имя поездки ставим на лицо и на корешок. Внутри остаются ваши фотографии.",
          "Цветов обложки двадцать. Размер и вёрстку страниц на сайте не выбирают — об этом говорим в WhatsApp, под ваш альбом.",
        ],
      },
      {
        heading: "Как начинается",
        paragraphs: [
          "Вы заполняете форму, и сообщение открывается в WhatsApp. После подтверждения заказа вы присылаете фотографии. На сайте загрузки нет.",
          "Альбом начинается от 40 AZN и обычно готов за 3–5 дней. Точную сумму, по обложке и числу снимков, подтверждаем в WhatsApp.",
        ],
      },
      {
        heading: "Где",
        paragraphs: [
          "Пока принимаем заказы по Азербайджану. Написать можно в WhatsApp, в Instagram и на dumpchik@gmail.com.",
        ],
      },
    ],
  },
  terms: {
    eyebrow: "Условия",
    title: "Как собирается заказ.",
    lede: "Заказ альбома Dumpchik начинается с этих условий. Страница написана на 2026 год.",
    sections: [
      {
        heading: "Заказ",
        paragraphs: [
          "Заказ начинается с формы на сайте и продолжается в WhatsApp. Отправить сообщение — ещё не оплата. Заказ закрепляется, когда мы его подтверждаем и приходят фотографии.",
          "В сообщении видны цвет обложки, название, строка корешка и примерное число снимков. Детали потом можно уточнить вместе.",
        ],
      },
      {
        heading: "Фотографии",
        paragraphs: [
          "Фотографии вы присылаете после подтверждения заказа. Они нужны только для вашего альбома.",
          "Альбом собирается из вашего материала. Чужим он не становится.",
        ],
      },
      {
        heading: "Цена и доставка",
        paragraphs: [
          "Альбом начинается от 40 AZN. В Баку отдаём его на станциях Elmlər Akademiyası, Gənclik и Xalqlar Dostluğu. По остальному Азербайджану везёт курьер. Обычно это 3–5 дней.",
        ],
      },
      {
        heading: "Возврат",
        paragraphs: [
          "Готовый альбом назад не берём. Причина — на странице возврата. Если ошибка наша, мы её исправляем.",
        ],
      },
    ],
  },
  refund: {
    eyebrow: "Возврат",
    title: "Готовый альбом мы не забираем.",
    lede: "У Dumpchik нет возврата. Альбом делается из ваших фотографий и с вашим названием, поэтому продать его другому человеку нельзя.",
    sections: [
      {
        heading: "Почему",
        paragraphs: [
          "Обложка, название и снимки принадлежат вам. Если вы передумали, цвет не понравился или альбом больше не нужен, деньги мы не возвращаем и альбом не забираем.",
          "Заказ можно остановить, пока фотографии до нас не дошли. Напишите в WhatsApp. После начала работы остановка невозможна.",
        ],
      },
      {
        heading: "Наша ошибка",
        paragraphs: [
          "Если в альбоме наша ошибка — слово написано не так, цвет не тот, что в заказе, фотографии перепутаны — мы это исправляем. Это не возврат. Это поправка.",
          "Напишите в WhatsApp, как только увидите, и пришлите снимок альбома.",
        ],
      },
    ],
  },
  privacy: {
    eyebrow: "Конфиденциальность",
    title: "Храним только то, что нужно заказу.",
    lede: "Dumpchik использует ваше имя, номер WhatsApp и фотографии, которые вы присылаете, только чтобы сделать альбом.",
    sections: [
      {
        heading: "Что приходит",
        paragraphs: [
          "В форме вы пишете имя и номер WhatsApp. Когда открывается сообщение, в переписку попадают обложка, название и поездка. Фотографии приходят позже, после подтверждения.",
          "Эти сведения мы не продаём для рекламы и не передаём другому сервису.",
        ],
      },
      {
        heading: "Что остаётся у вас",
        paragraphs: [
          "Сайт хранит язык и тему в браузере, чтобы в следующий раз выглядеть так же. Этот выбор к нам не отправляется.",
        ],
      },
      {
        heading: "Напишите",
        paragraphs: [
          "Вопрос о ваших сведениях можно отправить на dumpchik@gmail.com или в WhatsApp.",
        ],
      },
    ],
  },
};

export const infoPages: Record<Lang, Record<InfoKind, InfoCopy>> = { az, en, ru };
