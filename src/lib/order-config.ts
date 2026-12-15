import { COVERS, type CoverId } from "@/lib/covers";

/**
 * Order form copy, occasions, and the WhatsApp message.
 * Cover swatches reuse the shared list in `covers.ts` (Azerbaijani names).
 * Spine samples: "ROMA · 2026", "ELNUR & AYAN · 2026", "AD GÜNÜ · 25", "MƏZUN · 2026".
 * Birthday and graduation titles use a fixed lead; the name and school still go in the message.
 * The title stays editable, and the spine follows it.
 */

const INK_DARK = "#2A1410";
const INK_LIGHT = "#FFF6F1";

function channel(value: number) {
  const srgb = value / 255;
  return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string) {
  const red = channel(parseInt(hex.slice(1, 3), 16));
  const green = channel(parseInt(hex.slice(3, 5), 16));
  const blue = channel(parseInt(hex.slice(5, 7), 16));
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(left: number, right: number) {
  const [hi, lo] = left > right ? [left, right] : [right, left];
  return (hi + 0.05) / (lo + 0.05);
}

export function inkForHex(hex: string) {
  const base = luminance(hex);
  const onDark = contrast(base, luminance(INK_DARK));
  const onLight = contrast(base, luminance(INK_LIGHT));
  return onDark >= onLight ? INK_DARK : INK_LIGHT;
}

export const ORDER_COVERS = COVERS.map((cover) => ({
  id: cover.id,
  hex: cover.hex,
  name: cover.names.az,
}));

export type OrderCoverId = CoverId;

export type OrderField = {
  id: string;
  label: string;
  placeholder: string;
  input: "text" | "number";
  numeric?: boolean;
  maxLength: number;
  defaultYear?: boolean;
};

export type OccasionId = "travel" | "couple" | "birthday" | "graduation" | "other";

export type Occasion = {
  id: OccasionId;
  label: string;
  fields: readonly OrderField[];
  suggestedTitle: (values: Record<string, string>) => string;
};

function clean(value: string | undefined) {
  return value?.trim() ?? "";
}

function dot(...parts: string[]) {
  return parts.filter(Boolean).join(" · ");
}

export const OCCASIONS: readonly Occasion[] = [
  {
    id: "travel",
    label: "Səyahət",
    fields: [
      {
        id: "place",
        label: "Şəhər və ya ölkə",
        placeholder: "Roma",
        input: "text",
        maxLength: 40,
      },
      {
        id: "year",
        label: "İl",
        placeholder: "2026",
        input: "number",
        maxLength: 4,
        defaultYear: true,
      },
    ],
    suggestedTitle(values) {
      return dot(clean(values.place), clean(values.year));
    },
  },
  {
    id: "couple",
    label: "Toy / Cütlük",
    fields: [
      {
        id: "first",
        label: "Birinci ad",
        placeholder: "Elnur",
        input: "text",
        maxLength: 24,
      },
      {
        id: "second",
        label: "İkinci ad",
        placeholder: "Ayan",
        input: "text",
        maxLength: 24,
      },
      {
        id: "year",
        label: "İl",
        placeholder: "2026",
        input: "number",
        maxLength: 4,
        defaultYear: true,
      },
    ],
    suggestedTitle(values) {
      const names = [clean(values.first), clean(values.second)].filter(Boolean).join(" & ");
      return dot(names, clean(values.year));
    },
  },
  {
    id: "birthday",
    label: "Ad günü / Ailə",
    fields: [
      {
        id: "name",
        label: "Ad və ya ailə adı",
        placeholder: "Ayla",
        input: "text",
        maxLength: 40,
      },
      {
        id: "when",
        label: "Yaş və ya il",
        placeholder: "25",
        input: "text",
        numeric: true,
        maxLength: 4,
      },
    ],
    suggestedTitle(values) {
      const when = clean(values.when);
      if (when) return dot("Ad günü", when);
      return clean(values.name);
    },
  },
  {
    id: "graduation",
    label: "Məzun",
    fields: [
      {
        id: "school",
        label: "Məktəb və ya universitet",
        placeholder: "ADNSU",
        input: "text",
        maxLength: 48,
      },
      {
        id: "year",
        label: "İl",
        placeholder: "2026",
        input: "number",
        maxLength: 4,
        defaultYear: true,
      },
    ],
    suggestedTitle(values) {
      const year = clean(values.year);
      if (year) return dot("Məzun", year);
      return clean(values.school);
    },
  },
  {
    id: "other",
    label: "Başqa",
    fields: [
      {
        id: "note",
        label: "Qısa təsvir",
        placeholder: "Yay evi",
        input: "text",
        maxLength: 48,
      },
    ],
    suggestedTitle(values) {
      return clean(values.note);
    },
  },
];

export const ORDER_STEPS = [
  { id: "memory", label: "Hansı xatirə?", heading: "Hansı xatirədir?" },
  { id: "cover", label: "Albomun üzü", heading: "Albomun üzünü seç" },
  { id: "contact", label: "Əlaqə", heading: "Sənə necə yazaq?" },
] as const;

export const PHOTO_COUNTS = [
  { id: "20", label: "20-yə qədər" },
  { id: "45", label: "~45" },
  { id: "75", label: "~75" },
  { id: "100", label: "100+" },
  { id: "unknown", label: "Bilmirəm" },
] as const;

export type PhotoCountId = (typeof PHOTO_COUNTS)[number]["id"];

export const orderCopy = {
  eyebrow: "Sifariş",
  title: "Albomunu üç addımda seç.",
  body: "Xatirəni yaz, üzü seç, sonra mesajı WhatsApp-a göndər.",
  previewTitle: "Üzü belə görünəcək.",
  previewBody: "Rəngi və başlığı seçəndə albomun üzü və onurğası dəyişir. Sifarişi üç addımda ayrıca səhifədə yığırsan.",
  previewCta: "Sifarişə başla",
  previewSampleTitle: "Roma · 2026",
  stepsLabel: "Sifariş addımları",
  back: "Geri",
  next: "Növbəti",
  submit: "WhatsApp-da göndər",
  titleLabel: "Başlıq",
  titleHint: "Özü dolur. İstəsən dəyiş — onurğa da bununla gedir.",
  titlePlaceholder: "Roma · 2026",
  titleMaxLength: 42,
  colorLabel: "Üz rəngi",
  selected: "Seçildi",
  photosLabel: "Təxmini şəkil sayı",
  nameLabel: "Adın",
  namePlaceholder: "Adın",
  phoneLabel: "WhatsApp nömrən",
  phonePlaceholder: "+994 50 123 45 67",
  giftLabel: "Hədiyyədir?",
  giftYes: "Bəli",
  giftNo: "Xeyr",
  photoNote: "Şəkilləri sifarişi təsdiqlədikdən sonra göndərəcəksən.",
  photoHint: "Adətən bir alboma 20-dən 60-a qədər şəkil düşür.",
  priceLine: "Başlanğıc qiymət 40 AZN-dir. Adətən 3–5 gün çəkir.",
  giftNoteLabel: "Hədiyyə qeydi",
  giftNotePlaceholder: "Ad günün mübarək",
  giftNoteHint: "İstəsən albomun içinə qoyacağımız qısa sətir.",
  previewEmpty: "Başlıq",
  wordmark: "Dumpchik",
  errors: {
    occasion: "Birini seç.",
    required: "Bunu yaz.",
    photos: "Şəkil sayını seç.",
    title: "Başlıq yaz.",
    name: "Adını yaz.",
    phone: "Nömrəni +994 və ya 0XX formatında yaz.",
  },
} as const;

export function occasionById(id: OccasionId) {
  return OCCASIONS.find((item) => item.id === id) ?? OCCASIONS[0];
}

export function buildSuggestedTitle(occasion: Occasion, values: Record<string, string>) {
  return occasion.suggestedTitle(values);
}

export function formatDetails(occasion: Occasion, values: Record<string, string>) {
  return occasion.fields
    .map((field) => {
      const value = clean(values[field.id]);
      return value ? `${field.label}: ${value}` : "";
    })
    .filter(Boolean)
    .join(", ");
}

export function isAzerbaijanPhone(value: string) {
  const compact = value.replace(/[\s().-]/g, "");
  if (!/^\+?\d+$/.test(compact)) return false;
  const normalized = compact.replace(/^(?:\+|00)?9940?/, "994");
  return /^(?:994|0)(?:10|50|51|55|60|70|77|99)\d{7}$/.test(normalized);
}

export type OrderMessage = {
  occasion: string;
  details: string;
  title: string;
  colorName: string;
  photoCount: string;
  gift: string;
  giftNote?: string;
  name: string;
};

export function buildOrderMessage(input: OrderMessage) {
  const lines = [
    "Salam! Dumpchik-dən albom sifariş etmək istəyirəm.",
    `Məqsəd: ${input.occasion}`,
    `Detallar: ${input.details}`,
    `Başlıq: ${input.title}`,
    `Üz rəngi: ${input.colorName}`,
    `Təxmini şəkil sayı: ${input.photoCount}`,
    `Hədiyyədir: ${input.gift}`,
  ];
  if (input.giftNote?.trim()) lines.push(`Hədiyyə qeydi: ${input.giftNote.trim()}`);
  lines.push(`Ad: ${input.name}`);
  return lines.join("\n");
}
