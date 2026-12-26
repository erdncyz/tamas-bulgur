import { useEffect, useRef, useState } from "react";
import { useDragControls } from "motion/react";
import * as m from "motion/react-m";
import { ArrowLeft, ArrowRight, Check, MessageCircle, Phone, X } from "lucide-react";
import { useLanguage, useText } from "../contexts";
import type { Product } from "../data/products";
import { mainPhone, whatsappLink } from "../data/site";
import Picture from "./Picture";

export default function ProductSheet({ product, onClose }: { product: Product; onClose: () => void }) {
  const { language } = useLanguage();
  const tr = useText();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const dragControls = useDragControls();
  const [slide, setSlide] = useState(0);
  const [isDesktop] = useState(() => window.matchMedia("(min-width: 64rem)").matches);

  const image = product.images[slide];
  const ink = image.ink ?? product.ink;
  const number = new Intl.NumberFormat(language === "tr" ? "tr-TR" : "en-GB");
  const { nutrition } = product;
  const whatsapp = whatsappLink(
    tr(
      `Merhaba, ${product.name.tr} hakkında bilgi almak istiyorum.`,
      `Hello, I would like information about ${product.name.en}.`,
    ),
  );

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => {
      dialog?.close();
      opener?.focus({ preventScroll: true });
    };
  }, []);

  const goTo = (index: number) => {
    const gallery = galleryRef.current;
    gallery?.scrollTo({ left: index * gallery.clientWidth, behavior: "smooth" });
  };

  const nutritionRows: [string, string][] = [
    [tr("Enerji", "Energy"), `${nutrition.kcal} kcal / ${number.format(nutrition.kj)} kJ`],
    [tr("Yağ", "Fat"), `${number.format(nutrition.fat)} g`],
    [tr("Doymuş yağ", "Saturated fat"), `${number.format(nutrition.saturatedFat)} g`],
    [tr("Karbonhidrat", "Carbohydrates"), `${number.format(nutrition.carbohydrates)} g`],
    [tr("Şekerler", "Sugars"), `${number.format(nutrition.sugars)} g`],
    [tr("Protein", "Protein"), `${number.format(nutrition.protein)} g`],
    [tr("Tuz", "Salt"), `${number.format(nutrition.salt)} g`],
  ];

  const hidden = isDesktop ? { opacity: 0, y: 32 } : { y: "100%" };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="product-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="fixed inset-0 z-[60] m-0 h-dvh max-h-none w-full max-w-none overflow-clip bg-transparent text-ink backdrop:bg-transparent"
    >
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
        className="absolute inset-0 bg-bark/75"
      />

      <m.div
        initial={hidden}
        animate={{ opacity: 1, y: 0 }}
        exit={{ ...hidden, transition: { duration: 0.22, ease: "easeIn" } }}
        transition={{ type: "spring", stiffness: 320, damping: 36 }}
        drag={isDesktop ? false : "y"}
        dragListener={false}
        dragControls={dragControls}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.9 }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 120 || info.velocity.y > 600) onClose();
        }}
        className="absolute inset-x-0 bottom-0 flex h-[94dvh] flex-col overflow-hidden rounded-t-[1.75rem] bg-paper lg:inset-0 lg:m-auto lg:h-[min(46rem,90dvh)] lg:w-[min(70rem,92vw)] lg:flex-row lg:rounded-[1.75rem]"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-20 inline-flex size-12 items-center justify-center rounded-full bg-white text-bark shadow-lg lg:top-4 lg:right-4"
          aria-label={tr("Kapat", "Close")}
        >
          <X size={24} />
        </button>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain lg:flex lg:overflow-hidden">
          <div
            className="relative h-[46dvh] min-h-[19rem] shrink-0 transition-colors duration-500 lg:h-full lg:w-[46%]"
            style={{ backgroundColor: ink }}
          >
            <div
              onPointerDown={(event) => dragControls.start(event)}
              className="absolute inset-x-0 top-0 z-10 flex h-9 touch-none justify-center pt-3 lg:hidden"
            >
              <span className="h-1.5 w-12 rounded-full bg-white/60" />
            </div>

            <div
              ref={galleryRef}
              onScroll={(event) => {
                const { scrollLeft, clientWidth } = event.currentTarget;
                setSlide(Math.min(product.images.length - 1, Math.max(0, Math.round(scrollLeft / clientWidth))));
              }}
              className="no-scrollbar flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
            >
              {product.images.map((item, index) => (
                <div key={item.file} className="h-full w-full shrink-0 snap-center">
                  <Picture
                    name={item.file}
                    sizes={item.kind === "sack" ? "(min-width: 64rem) 26rem, 12rem" : "(min-width: 64rem) 30rem, 70vw"}
                    eager
                    fetchPriority={index === 0 ? "high" : "low"}
                    alt={`${product.name[language]}, ${item.label[language]}`}
                    className={
                      item.kind === "sack"
                        ? `sack-shadow h-full w-full object-contain px-6 pt-10 ${product.images.length > 1 ? "pb-20" : "pb-8"}`
                        : "h-full w-full object-cover object-[50%_35%]"
                    }
                  />
                </div>
              ))}
            </div>

            {product.images.length > 1 && (
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between lg:inset-x-5 lg:bottom-5">
                <button
                  type="button"
                  onClick={() => goTo(slide - 1)}
                  disabled={slide === 0}
                  className="inline-flex size-12 items-center justify-center rounded-full bg-white text-bark transition-opacity disabled:opacity-40"
                  aria-label={tr("Önceki görsel", "Previous image")}
                >
                  <ArrowLeft size={20} />
                </button>
                <span className="rounded-full bg-bark/80 px-4 py-2 text-[0.95rem] font-semibold text-white" aria-live="polite">
                  {image.label[language]}
                </span>
                <button
                  type="button"
                  onClick={() => goTo(slide + 1)}
                  disabled={slide === product.images.length - 1}
                  className="inline-flex size-12 items-center justify-center rounded-full bg-white text-bark transition-opacity disabled:opacity-40"
                  aria-label={tr("Sonraki görsel", "Next image")}
                >
                  <ArrowRight size={20} />
                </button>
              </div>
            )}
          </div>

          <div className="px-5 pt-7 pb-8 lg:flex-1 lg:overflow-y-auto lg:px-10 lg:pt-12">
            <h2 id="product-title" className="display text-[2rem] lg:pr-14 lg:text-[2.75rem]">
              {product.name[language]}
            </h2>
            <p className="mt-3 leading-relaxed text-muted">{product.longDescription[language]}</p>

            <dl className="mt-6 divide-y divide-line border-y border-line">
              {product.variants && (
                <div className="grid grid-cols-[6.5rem_1fr] gap-4 py-3.5">
                  <dt className="text-muted">{tr("Çeşitler", "Types")}</dt>
                  <dd className="font-semibold">{product.variants[language].join(", ")}</dd>
                </div>
              )}
              <div className="grid grid-cols-[6.5rem_1fr] gap-4 py-3.5">
                <dt className="text-muted">{tr("Paketler", "Pack sizes")}</dt>
                <dd className="font-semibold">{product.packages.join(", ")}</dd>
              </div>
              <div className="grid grid-cols-[6.5rem_1fr] gap-4 py-3.5">
                <dt className="text-muted">{tr("Kullanım", "Good for")}</dt>
                <dd className="font-semibold">
                  {product.usage[language]
                    .map((item, index) => (index ? item.toLocaleLowerCase(language) : item))
                    .join(", ")}
                </dd>
              </div>
              <div className="grid grid-cols-[6.5rem_1fr] gap-4 py-3.5">
                <dt className="text-muted">{tr("Saklama", "Storage")}</dt>
                <dd className="font-semibold">
                  {tr("Serin ve kuru yerde, üretimden itibaren 2 yıl", "Cool and dry, 2 years from production")}
                </dd>
              </div>
              <div className="grid grid-cols-[6.5rem_1fr] gap-4 py-3.5">
                <dt className="text-muted">{tr("Alerjen", "Allergen")}</dt>
                <dd className="font-semibold">{tr("Gluten içerir", "Contains gluten")}</dd>
              </div>
            </dl>

            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {product.features[language].map((feature) => (
                <li key={feature} className="flex items-center gap-2.5 font-medium">
                  <span
                    className="inline-flex size-6 shrink-0 items-center justify-center rounded-full text-white"
                    style={{ backgroundColor: product.ink }}
                  >
                    <Check size={14} strokeWidth={3} />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            <h3 className="mt-9 text-xl font-bold">
              {tr("Besin değerleri", "Nutrition facts")}{" "}
              <span className="text-base font-normal text-muted">{tr("100 g için", "per 100 g")}</span>
            </h3>
            <table className="mt-3 w-full text-base tabular-nums">
              <tbody>
                {nutritionRows.map(([label, value]) => (
                  <tr key={label} className="border-b border-line">
                    <th scope="row" className="py-2.5 text-left font-normal text-muted">
                      {label}
                    </th>
                    <td className="py-2.5 text-right font-semibold">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-8 hidden gap-3 lg:flex">
              <OrderButtons whatsapp={whatsapp} />
            </div>
          </div>
        </div>

        <div className="flex gap-2.5 border-t border-line bg-paper px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
          <OrderButtons whatsapp={whatsapp} />
        </div>
      </m.div>
    </dialog>
  );
}

function OrderButtons({ whatsapp }: { whatsapp: string | null }) {
  const tr = useText();
  return (
    <>
      <a href={mainPhone.href} className="btn flex-1 bg-wheat text-bark hover:bg-wheat-soft lg:flex-none lg:px-8">
        <Phone size={19} />
        {whatsapp ? tr("Hemen ara", "Call us") : tr("Sipariş için ara", "Call to order")}
      </a>
      {whatsapp && (
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="btn flex-1 bg-[#0d6a43] text-white hover:bg-[#0a5a38] lg:flex-none lg:px-8"
        >
          <MessageCircle size={19} />
          WhatsApp
        </a>
      )}
    </>
  );
}
