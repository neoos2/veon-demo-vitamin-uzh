// Facts: veon/client.json and the public price list (checked 2026-12-08). Nothing here is invented.
export const phones = [
  { href: "tel:+380506203300", text: "050 620 33 00" },
  { href: "tel:+380676203300", text: "067 620 33 00" },
] as const;
export const address = "м. Ужгород, вул. Новака, 44";
export const mapUrl = "https://goo.gl/maps/shZBq6Ga5vDQSw9G7";
export const emails = [
  { href: "mailto:mail@vitamin.uz.ua", text: "mail@vitamin.uz.ua", note: "" },
  { href: "mailto:office@vitamin.uz.ua", text: "office@vitamin.uz.ua", note: "адміністрація" },
] as const;
export const socials = [
  { href: "https://www.instagram.com/vitamin_medcentr_uzh/", text: "Instagram" },
  { href: "https://www.facebook.com/vitamin.medcentr.uzh/", text: "Facebook" },
  { href: "https://www.youtube.com/@vitamin_medcentr_uzh", text: "YouTube" },
] as const;
export const nav = [
  { href: "#diagnostyka", text: "Діагностика" },
  { href: "#napryamy", text: "Напрями" },
  { href: "#likari", text: "Лікарі" },
  { href: "#tsentr", text: "Центр" },
  { href: "#kontakty", text: "Контакти" },
] as const;

export const heroPrices = [
  { tab: "mrt", label: "МРТ", from: true, value: "1000" },
  { tab: "kt", label: "КТ", from: true, value: "1300" },
  { tab: "uzd", label: "УЗД", from: true, value: "500" },
  { tab: "rentgen", label: "Рентген", from: true, value: "700" },
  { tab: "mamografiya", label: "Мамографія", from: true, value: "1100" },
  { tab: "funkts", label: "ЕКГ", from: false, value: "200" },
] as const;

export interface Tab {
  id: string; cta: string; name: string; short: string; model?: string;
  fromPrice: string; fromNote: string;
  rows: { name: string; price: string }[];
  includes?: string;
  photo?: { base: string; alt: string; caption: string; w: number; h: number };
  plate: string;
}
export const tabs: Tab[] = [
  {
    id: "mrt", cta: "МРТ", name: "МРТ", short: "МРТ", fromPrice: "1000", fromNote: "МР-ангіографія, 1 зона",
    plate: "Магнітно-резонансна томографія",
    rows: [
      { name: "МР-ангіографія, 1 зона", price: "1000" },
      { name: "МРТ головного мозку", price: "2600" },
      { name: "МРТ головного мозку з контрастом", price: "4800" },
      { name: "Діагностичний комплекс № 1: мозок + МР-ангіографія артерій", price: "3600" },
      { name: "Діагностичний комплекс № 4: ЦНС (мозок, судини, три відділи хребта)", price: "12 700" },
    ],
    includes: "У вартість входять опис рентгенолога і запис дослідження на диск. Ціна з контрастуванням уже включає контрастну речовину.",
  },
  {
    id: "kt", cta: "КТ", name: "КТ", short: "КТ", model: "Toshiba Aquilion One TSX-301A/2C", fromPrice: "1300", fromNote: "низькодозове КТ грудної клітки",
    plate: "КТ",
    photo: { base: "ct", alt: "Кабінет КТ, комп'ютерний томограф Toshiba Aquilion One", caption: "Кабінет КТ: томограф Toshiba Aquilion One", w: 800, h: 533 },
    rows: [
      { name: "Низькодозове КТ органів грудної клітки (скринінг)", price: "1300" },
      { name: "КТ коронарографія серця", price: "5200" },
      { name: "Комплексне КТ: мозок, шия, груди, живіт, малий таз", price: "5400" },
    ],
    includes: "У вартість входять опис рентгенолога і запис дослідження на диск. Ціна з контрастуванням уже включає контрастну речовину.",
  },
  {
    id: "uzd", cta: "УЗД", name: "УЗД", short: "УЗД", fromPrice: "500", fromNote: "УЗД плевральних синусів",
    plate: "Ультразвукова діагностика",
    rows: [
      { name: "УЗД плевральних синусів", price: "500" },
      { name: "УЗД органів черевної порожнини з пробним сніданком", price: "1000" },
      { name: "Комплексне обстеження для жінок", price: "1900" },
      { name: "Комплексне обстеження для чоловіків", price: "1600" },
      { name: "УЗД вагітності, залежно від терміну", price: "900–1600" },
    ],
  },
  {
    id: "mamografiya", cta: "мамографію", name: "Мамографія", short: "Мамографія", model: "Fuji Amulet FDR MS-2000", fromPrice: "1100", fromNote: "мамографія одностороння, 2 проєкції",
    plate: "Цифровий мамограф Fuji Amulet",
    rows: [
      { name: "Мамографія одностороння, 2 проєкції", price: "1100" },
      { name: "Мамографія двостороння, 2 проєкції", price: "1500" },
    ],
    includes: "У вартість входять опис рентгенолога і запис знімків на диск.",
  },
  {
    id: "rentgen", cta: "рентген", name: "Рентген", short: "Рентген", model: "GE Definium 8000", fromPrice: "700", fromNote: "цифрова рентгенографія",
    plate: "Рентген",
    photo: { base: "xray", alt: "Рентген-кабінет, цифровий апарат GE Definium 8000", caption: "Рентген-кабінет: цифровий апарат GE Definium 8000", w: 800, h: 533 },
    rows: [
      { name: "Рентгенографія кісток носа", price: "700" },
      { name: "Рентгенографія органів грудної клітки, 1 проєкція", price: "700" },
      { name: "Рентгенографія органів грудної клітки, 2 проєкції", price: "750" },
    ],
  },
  {
    id: "endoskopiya", cta: "ендоскопію", name: "Ендоскопія", short: "Ендоскопія", fromPrice: "1900", fromNote: "відеогастроскопія",
    plate: "Відеоендоскопія",
    rows: [
      { name: "Відеоезофагогастродуоденоскопія", price: "1900" },
      { name: "Відеоколоноскопія", price: "2900" },
      { name: "Колоноскопія з поліпектомією EMR і гемостатичною кліпсою (3 категорія складності)", price: "18 500" },
    ],
  },
  {
    id: "funkts", cta: "функціональну діагностику", name: "Функціональна діагностика", short: "Функціональна", fromPrice: "200", fromNote: "ЕКГ",
    plate: "Функціональна діагностика",
    rows: [
      { name: "Електрокардіографія (ЕКГ)", price: "200" },
      { name: "Ехокардіографія (УЗД серця)", price: "900" },
      { name: "Добовий моніторинг ЕКГ за Холтером (1 доба)", price: "1050" },
      { name: "Холтер ЕКГ і артеріального тиску", price: "1400" },
      { name: "Спірографія", price: "400" },
    ],
  },
];
tabs.find((t) => t.id === "funkts")!.fromNote = "ЕКГ";

export const groups = [
  { id: "operatsii", title: "Операції з анестезією", items: ["Оперативна урологія", "ЛОР-хірургія", "Хірургія"] },
  { id: "diagnostika", title: "Діагностика", items: ["Променева діагностика", "Ультразвукова діагностика", "Функціональна діагностика", "Магнітно-резонансна томографія", "Ендоскопія"] },
  { id: "pryyom", title: "Прийом і лікування", items: ["Кардіологія", "Дерматологія", "Гінекологія", "Мамологія", "Терапія", "Отоларингологія", "Урологія", "Онкологія", "Гастроентерологія", "Пульмонологія", "Ревматологія", "Ударно-хвильова терапія"] },
  { id: "estetyka", title: "Естетика", items: ["Естетична медицина", "Лазерна естетика", "Лазерне інтимне омолодження"] },
];

export const visitPrices = [
  { name: "Терапевт", price: "900" },
  { name: "Кардіолог", price: "1100" },
  { name: "Невролог", price: "1100" },
  { name: "Хірург", price: "1100" },
  { name: "Хірург, к.м.н.", price: "1200" },
  { name: "Хірург, провідний спеціаліст", price: "1300" },
];
