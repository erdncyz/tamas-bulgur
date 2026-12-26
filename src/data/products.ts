import type { ImageName } from "../components/Picture";

export type Text = { tr: string; en: string };
export type TextList = { tr: string[]; en: string[] };

type Nutrition = {
  kcal: number;
  kj: number;
  fat: number;
  saturatedFat: number;
  carbohydrates: number;
  sugars: number;
  protein: number;
  salt: number;
};

export type ProductImage = {
  file: ImageName;
  /** "sack": arka planı temizlenmiş çuval, "photo": tam kare fotoğraf. */
  kind: "sack" | "photo";
  label: Text;
  /** Bu görsel gösterilirken panelin alacağı renk (çuvalın baskı rengi). */
  ink?: string;
};

export type Product = {
  id: string;
  /** Çuvalın baskı rengi. */
  ink: string;
  name: Text;
  dish: Text;
  description: Text;
  longDescription: Text;
  features: TextList;
  usage: TextList;
  packages: string[];
  variants?: TextList;
  images: ProductImage[];
  nutrition: Nutrition;
};

// Değerler çuvalların üzerindeki etiketlerden alınmıştır.
const bulgurNutrition: Nutrition = {
  kcal: 326, kj: 1365, fat: 0.93, saturatedFat: 0.2, carbohydrates: 72.73, sugars: 2.89, protein: 11.5, salt: 0.09,
};
const wheatNutrition: Nutrition = {
  kcal: 326, kj: 1365, fat: 1.2, saturatedFat: 0.17, carbohydrates: 72.1, sugars: 2.7, protein: 10.5, salt: 0.1,
};

const BLUE = "#0f66ae";
const RED = "#b8202f";
const GREEN = "#0d6a43";
const ORANGE = "#bf4d0b";
const PETROL = "#0b4a70";

export const products: Product[] = [
  {
    id: "pilavlik-bulgur",
    ink: BLUE,
    name: { tr: "Pilavlık Bulgur", en: "Pilaf Bulgur" },
    dish: { tr: "Pilav", en: "Pilaf" },
    description: {
      tr: "Pişince diri kalan tane.",
      en: "Stays firm when cooked.",
    },
    longDescription: {
      tr: "Pilavlık Bulgur, seçkin Anadolu buğdayından elde edilir ve taş değirmen yöntemiyle düşük sıcaklıkta işlenir. Bu sayede tane bütünlüğünü korur, pişirme sırasında diri kalır ve lezzetini sofraya tam taşır.",
      en: "Pilaf Bulgur is produced from selected Anatolian wheat and processed at low temperature with stone mill methods. This preserves grain integrity, keeps the texture firm while cooking, and delivers full flavor to the table.",
    },
    features: {
      tr: ["Taş değirmen üretimi", "Katkı maddesi içermez", "Diri tane yapısı", "Yüksek lif oranı"],
      en: ["Stone-milled production", "No additives", "Firm grain texture", "High fiber ratio"],
    },
    usage: {
      tr: ["Pilav", "Sebzeli bulgur", "Etli ana yemek yanında"],
      en: ["Pilaf", "Vegetable bulgur", "As a side with meat dishes"],
    },
    packages: ["5 kg", "10 kg", "25 kg"],
    images: [
      { file: "cuval-pilavlik", kind: "sack", label: { tr: "25 kg çuval", en: "25 kg sack" } },
      { file: "cuval-pilavlik-5kg", kind: "sack", label: { tr: "5 kg saplı paket", en: "5 kg handle bag" } },
      { file: "foto-pilavlik-seffaf", kind: "photo", label: { tr: "Şeffaf paket", en: "Clear bag" } },
      { file: "foto-pilavlik-boylar", kind: "photo", label: { tr: "Tüm boylar", en: "All sizes" } },
    ],
    nutrition: bulgurNutrition,
  },
  {
    id: "orta-bulgur",
    ink: RED,
    name: { tr: "Orta Bulgur", en: "Medium Bulgur" },
    dish: { tr: "Tencere yemeği", en: "Stews" },
    description: {
      tr: "Pilavdan tencereye, her yemeğe.",
      en: "From pilaf to stews.",
    },
    longDescription: {
      tr: "Orta Bulgur, tane yapısı ve su emiş dengesi sayesinde hem pilavlarda hem sulu yemeklerde ideal sonuç verir. Geleneksel taş değirmen üretimiyle doğal lezzetini korur.",
      en: "Medium Bulgur delivers ideal results in both pilafs and cooked dishes thanks to its balanced grain texture and water absorption. Traditional stone-mill production preserves its natural flavor.",
    },
    features: {
      tr: ["Dengeli tane boyutu", "Geniş kullanım alanı", "Taş değirmen üretimi", "Doğal aroma"],
      en: ["Balanced grain size", "Wide range of uses", "Stone-milled production", "Natural aroma"],
    },
    usage: {
      tr: ["Bulgur pilavı", "Sebzeli yemekler", "Sulu tencere yemekleri"],
      en: ["Bulgur pilaf", "Vegetable dishes", "Stew-style meals"],
    },
    packages: ["5 kg", "10 kg", "25 kg"],
    images: [
      { file: "cuval-orta", kind: "sack", label: { tr: "25 kg çuval", en: "25 kg sack" } },
      { file: "foto-orta-seffaf", kind: "photo", label: { tr: "Şeffaf paket", en: "Clear bag" } },
      { file: "foto-orta-seffaf-buyuk", kind: "photo", label: { tr: "Şeffaf büyük paket", en: "Large clear bag" } },
    ],
    nutrition: bulgurNutrition,
  },
  {
    id: "cigkoftelik-bulgur",
    ink: GREEN,
    name: { tr: "Çiğköftelik Bulgur", en: "Çiğ Köfte Bulgur" },
    dish: { tr: "Çiğ köfte ve kısır", en: "Çiğ köfte and kısır" },
    description: {
      tr: "Kolay yoğrulan ince tane.",
      en: "Fine grain, easy to knead.",
    },
    longDescription: {
      tr: "Çiğköftelik Bulgur, homojen ince tane yapısıyla yoğurma sürecinde ideal kıvam sağlar. Baharat ve sosları dengeli şekilde emerek lezzeti yükseltir.",
      en: "Çiğ Köfte Bulgur gives ideal consistency during kneading with its uniform fine grain. It absorbs spices and sauces evenly to enhance flavor.",
    },
    features: {
      tr: ["İnce tane yapısı", "Yüksek su tutma", "Kolay yoğurma", "Doğal üretim"],
      en: ["Fine grain structure", "High water retention", "Easy kneading", "Natural production"],
    },
    usage: {
      tr: ["Çiğ köfte", "Kısır", "Soğuk meze tarifleri"],
      en: ["Çiğ köfte", "Kısır", "Cold mezze recipes"],
    },
    packages: ["25 kg"],
    images: [{ file: "cuval-cigkoftelik", kind: "sack", label: { tr: "25 kg çuval", en: "25 kg sack" } }],
    nutrition: bulgurNutrition,
  },
  {
    id: "yarma",
    ink: ORANGE,
    name: { tr: "Yarma", en: "Cracked Wheat" },
    dish: { tr: "Yarma çorbası", en: "Wheat soup" },
    description: {
      tr: "İnce, orta ve iri çeşitleriyle.",
      en: "Fine, medium and coarse.",
    },
    longDescription: {
      tr: "Yarma, Anadolu mutfağının en çok kullanılan tahıl ürünlerinden biridir. Dengeli tane iriliği sayesinde hem çorbalarda hem de tencere yemeklerinde kıvamı korur.",
      en: "Cracked Wheat is one of the most used grain products in Anatolian cuisine. Its balanced grain size helps preserve consistency in both soups and pot dishes.",
    },
    features: {
      tr: ["Taş değirmen kırımı", "Doğal üretim", "Tok tutan yapı", "Lezzet dengesi"],
      en: ["Stone-milled", "Natural production", "Filling texture", "Balanced flavor"],
    },
    usage: {
      tr: ["Yarma çorbası", "Etli yemekler", "Geleneksel ev yemekleri"],
      en: ["Wheat soup", "Meat dishes", "Traditional home meals"],
    },
    packages: ["25 kg"],
    variants: { tr: ["İnce", "Orta", "İri"], en: ["Fine", "Medium", "Coarse"] },
    images: [
      { file: "cuval-yarma-ince", kind: "sack", label: { tr: "İnce yarma", en: "Fine" }, ink: ORANGE },
      { file: "cuval-yarma-orta", kind: "sack", label: { tr: "Orta yarma", en: "Medium" }, ink: RED },
      { file: "cuval-yarma-iri", kind: "sack", label: { tr: "İri yarma", en: "Coarse" }, ink: GREEN },
    ],
    nutrition: wheatNutrition,
  },
  {
    id: "asurelik-dovme",
    ink: PETROL,
    name: { tr: "Aşurelik Dövme", en: "Ashure Wheat" },
    dish: { tr: "Aşure", en: "Ashure" },
    description: {
      tr: "Pişince dolgun kalan buğday.",
      en: "Wheat that cooks up plump.",
    },
    longDescription: {
      tr: "Aşurelik Dövme, geleneksel tatlı ve çorba tarifleri için özel hazırlanır. Tane yapısı pişirme sonrası ideal dolgunluk sağlar, yumuşaklık ve lezzet dengesini korur.",
      en: "Ashure Wheat is specially prepared for traditional desserts and soup recipes. Its grain structure provides ideal fullness after cooking while keeping softness and flavor in balance.",
    },
    features: {
      tr: ["Seçilmiş buğday", "Homojen tane ölçüsü", "Geleneksel işlem", "Yüksek besleyicilik"],
      en: ["Selected wheat", "Uniform grain size", "Traditional processing", "High nutritional value"],
    },
    usage: {
      tr: ["Aşure", "Yarma çorbası", "Geleneksel yöresel tarifler"],
      en: ["Ashure", "Wheat soup", "Traditional local recipes"],
    },
    packages: ["25 kg"],
    images: [{ file: "cuval-asurelik", kind: "sack", label: { tr: "25 kg çuval", en: "25 kg sack" } }],
    nutrition: wheatNutrition,
  },
];
