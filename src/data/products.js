export const FREE_SHIPPING_THRESHOLD = 1500;

export const WHATSAPP_NUMBER = "905380940149";

export const SIZES = ["S", "M", "L", "XL"];

const tryFormat = (value, minimumFractionDigits) =>
  new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    minimumFractionDigits,
    maximumFractionDigits: minimumFractionDigits,
  }).format(value);

const COLOR = {
  siyah: { name: "Siyah", hex: "#17181A", image: "products/outdoor-black-2.png" },
  kirmizi: { name: "Kırmızı", hex: "#B01F2E", image: "products/outdoor-red-2.png" },
  lacivert: { name: "Lacivert", hex: "#1B2A52", image: "products/outdoor-navy-2.png" },
  antrasit: { name: "Antrasit", hex: "#3F4247", image: "products/outdoor-graphite-2.png" },
};

const colorwaysFor = (first) => {
  const all = [COLOR[first], COLOR.siyah, COLOR.kirmizi, COLOR.lacivert, COLOR.antrasit];
  const seen = new Set();
  return all.filter((color) => {
    if (seen.has(color.name)) return false;
    seen.add(color.name);
    return true;
  });
};

const PANTS_COLOR = {
  lacivert: { name: "Lacivert", hex: "#22304A", image: "products/pants-navy-2.png" },
  antrasit: { name: "Antrasit", hex: "#3A3C40", image: "products/pants-graphite-2.png" },
  siyah: { name: "Siyah", hex: "#141416", image: "products/pants-black-2.png" },
};

const pantsColorwaysFor = (first) => {
  const all = [PANTS_COLOR[first], PANTS_COLOR.lacivert, PANTS_COLOR.antrasit, PANTS_COLOR.siyah];
  const seen = new Set();
  return all.filter((color) => {
    if (seen.has(color.name)) return false;
    seen.add(color.name);
    return true;
  });
};

const DETAILS =
  "Rüzgarı ve soğuğu geçirmeyen teknik kumaş; motosiklet kullanırken boyun ve göğsü korur. Yüksek yaka, çapraz ön fermuar, fermuarlı ön cep ve ayarlanabilir yan bant. İnce ve hafif yapısıyla ceketin altına ya da üstüne giyilebilir.";

const PANTS_DETAILS =
  "Rüzgarı ve suyu iten softshell kumaş; hareketli diz yapısı, fermuarlı yan ve bacak cepleri, ayarlanabilir bel. Trekking ve günlük kullanım için esnek, nefes alabilen outdoor pantolon.";

const SHIPPING =
  "1.500 TL üzeri siparişlerde kargo ücretsizdir. 24 saat içinde kargoya verilir, kapıya kadar takip edilir. Etiketleri sökülmemiş ve giyilmemiş ürünlerde 30 gün içinde ücretsiz iade.";

export const products = [
  {
    id: "yagiz-black",
    name: "Rüzgar Yeleği — Siyah",
    price: 1290,
    category: "MOTOSİKLET / RÜZGAR KORUYUCU",
    colorways: colorwaysFor("siyah"),
    details: DETAILS,
    shipping: SHIPPING,
  },
  {
    id: "yagiz-red",
    name: "Rüzgar Yeleği — Kırmızı",
    price: 1290,
    category: "MOTOSİKLET / RÜZGAR KORUYUCU",
    colorways: colorwaysFor("kirmizi"),
    details: DETAILS,
    shipping: SHIPPING,
  },
  {
    id: "yagiz-navy",
    name: "Rüzgar Yeleği — Lacivert",
    price: 1290,
    category: "MOTOSİKLET / RÜZGAR KORUYUCU",
    colorways: colorwaysFor("lacivert"),
    details: DETAILS,
    shipping: SHIPPING,
  },
  {
    id: "yagiz-graphite",
    name: "Rüzgar Yeleği — Antrasit",
    price: 1290,
    category: "MOTOSİKLET / RÜZGAR KORUYUCU",
    colorways: colorwaysFor("antrasit"),
    details: DETAILS,
    shipping: SHIPPING,
  },
  {
    id: "softshell-navy",
    name: "Softshell Pantolon — Lacivert",
    price: 1400,
    category: "OUTDOOR / SOFTSHELL PANTOLON",
    colorways: pantsColorwaysFor("lacivert"),
    details: PANTS_DETAILS,
    shipping: SHIPPING,
  },
  {
    id: "softshell-graphite",
    name: "Softshell Pantolon — Antrasit",
    price: 1400,
    category: "OUTDOOR / SOFTSHELL PANTOLON",
    colorways: pantsColorwaysFor("antrasit"),
    details: PANTS_DETAILS,
    shipping: SHIPPING,
  },
  {
    id: "softshell-black",
    name: "Softshell Pantolon — Siyah",
    price: 1400,
    category: "OUTDOOR / SOFTSHELL PANTOLON",
    colorways: pantsColorwaysFor("siyah"),
    details: PANTS_DETAILS,
    shipping: SHIPPING,
  },
];

export const money = (value) => tryFormat(value, 0);

export const moneyDetailed = (value) => tryFormat(value, 2);
