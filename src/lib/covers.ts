export const COVERS = [
  {
    id: "coral",
    hex: "#FF5A36",
    ink: "#2A1410",
    names: { az: "Mərcan", en: "Coral", ru: "Коралл" },
  },
  {
    id: "amber",
    hex: "#F5A524",
    ink: "#2A1410",
    names: { az: "Kəhrəba", en: "Amber", ru: "Янтарь" },
  },
  {
    id: "peach",
    hex: "#FFB08A",
    ink: "#2A1410",
    names: { az: "Şaftalı", en: "Peach", ru: "Персик" },
  },
  {
    id: "terracotta",
    hex: "#C65A3E",
    ink: "#2A1410",
    names: { az: "Terrakota", en: "Terracotta", ru: "Терракота" },
  },
  {
    id: "fuchsia",
    hex: "#E23B78",
    ink: "#2A1410",
    names: { az: "Fuşya", en: "Fuchsia", ru: "Фуксия" },
  },
  {
    id: "rose",
    hex: "#E7A0B4",
    ink: "#2A1410",
    names: { az: "Gül", en: "Rose", ru: "Роза" },
  },
  {
    id: "pomegranate",
    hex: "#7C2344",
    ink: "#FFF6F1",
    names: { az: "Nar", en: "Pomegranate", ru: "Гранат" },
  },
  {
    id: "sky",
    hex: "#A8D4F0",
    ink: "#2A1410",
    names: { az: "Səma", en: "Sky", ru: "Небо" },
  },
  {
    id: "azure",
    hex: "#4A90D9",
    ink: "#2A1410",
    names: { az: "Mavi", en: "Azure", ru: "Лазурь" },
  },
  {
    id: "sea",
    hex: "#1F6E8A",
    ink: "#FFF6F1",
    names: { az: "Dəniz", en: "Sea", ru: "Море" },
  },
  {
    id: "cobalt",
    hex: "#2C4C9A",
    ink: "#FFF6F1",
    names: { az: "Göy", en: "Cobalt", ru: "Кобальт" },
  },
  {
    id: "navy",
    hex: "#1A2F55",
    ink: "#FFF6F1",
    names: { az: "Lacivərd", en: "Navy", ru: "Тёмно-синий" },
  },
  {
    id: "forest",
    hex: "#1B4332",
    ink: "#FFF6F1",
    names: { az: "Meşə", en: "Forest", ru: "Лес" },
  },
  {
    id: "emerald",
    hex: "#0F7668",
    ink: "#FFF6F1",
    names: { az: "Zümrüd", en: "Emerald", ru: "Изумруд" },
  },
  {
    id: "sand",
    hex: "#E4C59A",
    ink: "#2A1410",
    names: { az: "Qum", en: "Sand", ru: "Песок" },
  },
  {
    id: "gold",
    hex: "#C6922E",
    ink: "#2A1410",
    names: { az: "Qızıl", en: "Gold", ru: "Золото" },
  },
  {
    id: "lilac",
    hex: "#C6B0DC",
    ink: "#2A1410",
    names: { az: "Yasəmən", en: "Lilac", ru: "Сирень" },
  },
  {
    id: "plum",
    hex: "#5C2D5C",
    ink: "#FFF6F1",
    names: { az: "Gavalı", en: "Plum", ru: "Слива" },
  },
  {
    id: "cream",
    hex: "#F6E7D4",
    ink: "#2A1410",
    names: { az: "Krem", en: "Cream", ru: "Крем" },
  },
  {
    id: "night",
    hex: "#2B2926",
    ink: "#FFF6F1",
    names: { az: "Gecə", en: "Night", ru: "Ночь" },
  },
] as const;

export type Cover = (typeof COVERS)[number];
export type CoverId = Cover["id"];
