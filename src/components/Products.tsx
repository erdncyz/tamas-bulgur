import * as m from "motion/react-m";
import { ArrowRight } from "lucide-react";
import { useLanguage, useText } from "../contexts";
import { products, type Product } from "../data/products";
import Picture from "./Picture";

type Props = { onOpen: (id: string) => void };

function ProductCard({ product, large, onOpen }: { product: Product; large: boolean } & Props) {
  const { language } = useLanguage();
  const tr = useText();
  const sack = product.images[0];

  return (
    <m.button
      type="button"
      onClick={() => onOpen(product.id)}
      initial="rest"
      whileInView="shown"
      whileHover="hover"
      whileTap={{ scale: 0.98 }}
      viewport={{ once: true, amount: 0.35 }}
      aria-haspopup="dialog"
      style={{ backgroundColor: product.ink }}
      className={`group relative grid min-h-[15.5rem] w-full grid-cols-[1fr_50%] rounded-[1.75rem] text-left text-white ${
        large ? "lg:col-span-3 lg:min-h-[21rem]" : "lg:col-span-2 lg:min-h-[18rem]"
      }`}
    >
      <span className={`relative z-10 flex flex-col p-5 pr-0 ${large ? "sm:p-8 sm:pr-0" : "sm:p-6 sm:pr-0"}`}>
        <span className={`display max-w-[9.5rem] text-[clamp(1.4rem,6.6vw,1.65rem)] sm:max-lg:max-w-none sm:max-lg:text-[2rem] ${
            large ? "lg:max-w-none lg:text-[2.75rem]" : "lg:max-w-none lg:text-[1.7rem]"
          }`}>
          {product.name[language]}
        </span>
        <span className={`mt-2.5 leading-snug text-white/90 ${large ? "text-base lg:text-lg" : "text-base"}`}>
          {product.description[language]}
        </span>
        <span className="mt-auto flex flex-col items-start gap-3 pt-5">
          <span className="text-[0.95rem] font-semibold">{product.packages.join(", ")}</span>
          <span className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4.5 text-[0.95rem] font-semibold text-bark">
            {tr("İncele", "Details")}
            <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </span>
      </span>

      <m.span
        variants={{
          rest: { y: 36, rotate: 5 },
          shown: { y: 0, rotate: 0 },
          hover: { y: -10, rotate: -2 },
        }}
        transition={{ type: "spring", stiffness: 130, damping: 16 }}
        className={`pointer-events-none absolute -right-2 bottom-4 w-[54%] sm:max-lg:right-8 sm:max-lg:h-[112%] sm:max-lg:w-auto ${
          large ? "lg:right-4 lg:bottom-6 lg:w-[48%]" : ""
        }`}
      >
        <Picture
          name={sack.file}
          sizes={large ? "(min-width: 64rem) 20rem, 12rem" : "(min-width: 64rem) 13rem, 12rem"}
          alt={tr(`Tamaş ${product.name.tr} çuvalı`, `Tamaş ${product.name.en} sack`)}
          className="sack-shadow h-auto w-full sm:max-lg:h-full sm:max-lg:w-auto"
        />
      </m.span>
    </m.button>
  );
}

export default function Products({ onOpen }: Props) {
  const tr = useText();

  return (
    <section id="products" className="shell pt-16 pb-20 lg:pt-28 lg:pb-32">
      <h2 className="display display-lg max-w-[14ch]">{tr("Topraktan sofranıza", "From the soil to your table")}</h2>
      <p className="mt-4 max-w-[38rem] text-lg leading-relaxed text-muted">
        {tr(
          "Özenle seçilmiş tahıllardan, hiçbir katkı maddesi eklemeden ürettiğimiz bulgur, yarma ve dövme çeşitlerimiz.",
          "Our bulgur, cracked wheat and ashure wheat, made from carefully selected grain with nothing added.",
        )}
      </p>
      <div className="mt-14 grid gap-x-5 gap-y-12 lg:mt-20 lg:grid-cols-6 lg:gap-y-16">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} large={index < 2} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
}
