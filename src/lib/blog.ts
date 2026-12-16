import type { Lang } from "@/lib/dictionary";

export type BlogPost = {
  slug: string;
  date: string;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  paragraphs: Record<Lang, string[]>;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "nece-sekil-secmeli",
    date: "2026-03-02",
    title: {
      az: "Bir alboma neçə şəkil düşür",
      en: "How many photographs fit in one album",
      ru: "Сколько фотографий помещается в один альбом",
    },
    description: {
      az: "Adətən 20-dən 60-a qədər. Artığını saxla, təkrarını burax.",
      en: "Usually 20 to 60. Keep the extra, leave the repeats.",
      ru: "Обычно от 20 до 60. Лишнее оставь, повторы убери.",
    },
    paragraphs: {
      az: [
        "Dumpchik albomuna adətən 20-dən 60-a qədər şəkil düşür. Bu, bir səyahətin axınıdır: gediş, bir neçə gün, qayıdış.",
        "Eyni kadrın üç variantı varsa, birini saxla. Üz-üzə duran, küçəni, süfrəni və bir axşamı seç. Albom telefon lentinin surəti olmasın.",
        "Sifarişdə təxmini say kifayətdir. Dəqiq siyahını şəkilləri göndərəndə birlikdə yığırıq.",
      ],
      en: [
        "A Dumpchik album usually holds 20 to 60 photographs. That is the length of one trip: the departure, a few days, the return.",
        "If you have three versions of the same frame, keep one. Choose a face, a street, a table, and one evening. The album should not be a copy of the camera roll.",
        "An approximate count is enough in the order. We settle the exact list together when you send the photographs.",
      ],
      ru: [
        "В альбом Dumpchik обычно входит от 20 до 60 фотографий. Это длина одной поездки: выезд, несколько дней, возвращение.",
        "Если один кадр есть в трёх вариантах, оставь один. Выбери лицо, улицу, стол и один вечер. Альбом не должен быть копией ленты телефона.",
        "В заказе хватает примерного числа. Точный список собираем вместе, когда ты пришлёшь снимки.",
      ],
    },
  },
  {
    slug: "bakida-catdirilma",
    date: "2026-03-09",
    title: {
      az: "Bakıda əldən, qalanına kuryer",
      en: "By hand in Baku, by courier beyond it",
      ru: "В Баку из рук в руки, дальше курьером",
    },
    description: {
      az: "Üç metro stansiyası və 3–5 gün.",
      en: "Three metro stations, and 3–5 days.",
      ru: "Три станции метро и 3–5 дней.",
    },
    paragraphs: {
      az: [
        "Bakıda albomu əldən veririk. Görüş nöqtələri Elmlər Akademiyası, Gənclik və Xalqlar dostluğu stansiyalarıdır.",
        "Azərbaycanın qalan ünvanlarına kuryer gedir. Başlanğıc qiymət 40 AZN-dir. Adətən albom 3–5 günə hazır olur.",
        "Dəqiq günü və məbləği sifarişi təsdiqləyəndə WhatsApp-da yazırıq.",
      ],
      en: [
        "In Baku we hand the album over in person. The meeting points are the Elmlər Akademiyası, Gənclik, and Xalqlar Dostluğu metro stations.",
        "For the rest of Azerbaijan, a courier brings it. Albums start at 40 AZN. They are usually ready in 3–5 days.",
        "We write the exact day and amount on WhatsApp when the order is confirmed.",
      ],
      ru: [
        "В Баку альбом отдаём лично. Точки встречи — станции метро Elmlər Akademiyası, Gənclik и Xalqlar Dostluğu.",
        "По остальному Азербайджану везёт курьер. Альбом начинается от 40 AZN. Обычно он готов за 3–5 дней.",
        "Точный день и сумму пишем в WhatsApp, когда заказ подтверждён.",
      ],
    },
  },
  {
    slug: "uze-ne-yazmaq",
    date: "2026-03-16",
    title: {
      az: "Üzə nə yazmaq olar",
      en: "What to write on the cover",
      ru: "Что написать на обложке",
    },
    description: {
      az: "Bir şəhər, bir il, ya da iki ad.",
      en: "A city, a year, or two names.",
      ru: "Город, год или два имени.",
    },
    paragraphs: {
      az: [
        "Ən sakit başlıq qısadır. Roma · 2026. Elnur & Ayan · 2026. Ad günü · 25.",
        "Onurğa da həmin sətirdən gəlir. Uzun cümlə orada sıxılır, ona görə bir yer və bir il kifayət edir.",
        "Başlıq sifarişdə özü dolur. İstəsən sonra dəyişirsən. Boş qoysan da, WhatsApp-da birlikdə qərarlaşdırarıq.",
      ],
      en: [
        "The calmest title is short. Rome · 2026. Elnur & Ayan · 2026. Birthday · 25.",
        "The spine is built from that same line. A long sentence gets cramped there, so a place and a year are enough.",
        "The title fills itself in the order. You can change it afterwards. If you leave it empty, we settle it together on WhatsApp.",
      ],
      ru: [
        "Самое спокойное название короткое. Рим · 2026. Elnur & Ayan · 2026. День рождения · 25.",
        "Корешок собирается из той же строки. Длинная фраза там теснится, поэтому хватает места и года.",
        "В заказе название заполняется само. Потом его можно поменять. Если оставить пустым, решим вместе в WhatsApp.",
      ],
    },
  },
];

export function getPost(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug) ?? null;
}
