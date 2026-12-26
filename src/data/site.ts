export const phones = [
  { label: "(0422) 238 39 22", href: "tel:+904222383922", tr: "İşyeri", en: "Office" },
  { label: "0533 570 65 92", href: "tel:+905335706592", tr: "Cep", en: "Mobile" },
  { label: "0537 418 27 62", href: "tel:+905374182762", tr: "Cep", en: "Mobile" },
];

/** Telefonla sipariş butonlarının aradığı numara. */
export const mainPhone = phones[0];

/**
 * WhatsApp kullanılan numarayı ülke koduyla yazın (ör. "905335706592").
 * Boş kaldığı sürece sitede hiçbir WhatsApp butonu görünmez.
 */
export const whatsappNumber: string = "905335706592";

export const whatsappLink = (message: string) =>
  whatsappNumber ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}` : null;

export const email = "tamasbulgur@gmail.com";
export const instagramUrl = "https://www.instagram.com/tamasbulgur/";
export const websiteUrl = "https://tamaşbulgur.com";
export const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=%C3%96zsan+Sanayi+Sitesi+36.+Blok+No:+22+Ye%C5%9Filyurt+Malatya";
export const mapsEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1578.4716766442654!2d38.257608!3d38.337189!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4076378e9f50e82f%3A0xe54e334a9e59d4!2s%C3%96zsan%20Sanayi%20Sitesi!5e0!3m2!1str!2str!4v1716138601192!5m2!1str!2str";
