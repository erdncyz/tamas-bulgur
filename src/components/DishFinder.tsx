import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { useLanguage, useText } from "../contexts";
import { products } from "../data/products";
import Picture from "./Picture";

export default function DishFinder({ onOpen }: { onOpen: (id: string) => void }) {
  const { language } = useLanguage();
  const tr = useText();

  return (
    <section id="dishes" className="overflow-x-clip bg-raised py-16 lg:py-28">
      <div className="shell grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <h2 className="display display-lg">{tr("Bugün ne pişiyor?", "What's cooking today?")}</h2>
          <p className="mt-4 max-w-[26rem] text-lg leading-relaxed text-muted">
            {tr("Yemeğinizi seçin, ona uygun ürünü gösterelim.", "Pick a dish and we'll show you the right product.")}
          </p>
          <Picture
            name="kasik-basak"
            sizes="(min-width: 64rem) 34rem, 24rem"
            alt=""
            className="-ml-5 mt-6 h-auto w-[min(24rem,88vw)] lg:mt-14 lg:-ml-[max(2.5rem,calc((100vw-75rem)/2))] lg:w-[34rem] lg:max-w-none"
          />
        </div>

        <ul className="border-t border-line">
          {products.map((product) => (
            <li key={product.id} className="border-b border-line">
              <button
                type="button"
                onClick={() => onOpen(product.id)}
                aria-haspopup="dialog"
                style={{ "--ink-tone": product.ink } as CSSProperties}
                className="group relative -mx-3 flex w-[calc(100%+1.5rem)] items-center gap-4 rounded-2xl px-3 py-3.5 text-left transition-colors duration-200 hover:bg-(--ink-tone) hover:text-white active:bg-(--ink-tone) active:text-white lg:py-5"
              >
                <Picture
                  name={product.images[0].file}
                  sizes="5rem"
                  alt=""
                  className="h-20 w-15 shrink-0 object-contain transition-transform duration-300 group-hover:scale-115 group-hover:-rotate-3 lg:h-24 lg:w-18"
                />
                <span className="min-w-0 flex-1">
                  <span className="display block text-[1.45rem] lg:text-[2.25rem]">{product.dish[language]}</span>
                  <span className="mt-1.5 flex items-center gap-2 font-medium text-muted group-hover:text-white group-active:text-white">
                    <span className="size-2.5 shrink-0 rounded-full bg-(--ink-tone) group-hover:bg-white group-active:bg-white" />
                    {product.name[language]}
                  </span>
                </span>
                <ArrowRight size={22} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
