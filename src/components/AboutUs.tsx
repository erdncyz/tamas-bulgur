import { useText } from "../contexts";
import Picture, { type ImageName } from "./Picture";

const journey: { file: ImageName; tr: string; en: string; position: string }[] = [
  { file: "tarla", tr: "Tarla", en: "Field", position: "50% 50%" },
  { file: "hasat", tr: "Hasat", en: "Harvest", position: "75% 50%" },
  { file: "harman", tr: "Harman", en: "Threshing", position: "25% 50%" },
  { file: "bugday", tr: "Buğday", en: "Wheat", position: "45% 50%" },
  { file: "bulgur", tr: "Bulgur", en: "Bulgur", position: "55% 50%" },
];

export default function AboutUs() {
  const tr = useText();

  return (
    <section id="about" className="py-16 lg:py-28">
      <div className="shell grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <Picture
          name="elek"
          sizes="(min-width: 64rem) 38rem, 75vw"
          alt={tr("Elekten dökülen buğday taneleri", "Wheat grains falling through a sieve")}
          className="aspect-[4/5] h-auto w-full rounded-[1.75rem] bg-line object-cover"
        />
        <div>
          <h2 className="display display-lg">
            {tr("1994'ten beri kaliteden taviz vermiyoruz", "No compromise on quality since 1994")}
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            <p>
              {tr(
                "Malatya'nın Yeşilyurt ilçesinde başlayan yolculuğumuzda, geleneksel tadı günümüz teknolojisiyle harmanlıyoruz.",
                "On a journey that began in Malatya's Yeşilyurt district, we blend traditional flavor with modern technology.",
              )}
            </p>
            <p>
              {tr(
                "Taş değirmen usulüyle yaptığımız üretimde, buğdayın özündeki doğallığı ve lezzeti korumayı ilke edindik. Değişmeyen kalitemiz ve müşteri odaklı hizmet anlayışımızla bölgenin öncü üreticilerinden biri olduk.",
                "In our stone mill production, our principle is to preserve the natural essence and flavor of wheat. With unwavering quality and a customer-first approach, we have become one of the region's leading producers.",
              )}
            </p>
          </div>
          <blockquote className="mt-8 border-t border-line pt-7 text-[1.35rem] leading-snug font-semibold text-balance lg:text-2xl">
            {tr(
              "“Bizim için üretim sadece bir iş değil, bir geleneğin devamıdır.”",
              "“For us, production is not just a business, it is the continuation of a tradition.”",
            )}
          </blockquote>
        </div>
      </div>

      <ul
        className="no-scrollbar mt-14 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 lg:mx-auto lg:mt-24 lg:max-w-[80rem] lg:gap-4 lg:px-10"
        aria-label={tr("Tarladan bulgura", "From field to bulgur")}
      >
        {journey.map((step) => (
          <li
            key={step.file}
            className="relative h-[22rem] w-[68vw] max-w-[18rem] shrink-0 snap-start overflow-hidden bg-line rounded-[1.75rem] transition-[flex-grow] duration-500 ease-out lg:h-[28rem] lg:w-0 lg:max-w-none lg:shrink lg:grow lg:hover:grow-[2.2]"
          >
            <Picture
              name={step.file}
              sizes="(min-width: 64rem) 22rem, 14rem"
              alt=""
              style={{ objectPosition: step.position }}
              className="h-full w-full object-cover"
            />
            <span className="display absolute inset-x-0 bottom-0 bg-gradient-to-t from-bark/85 to-transparent px-5 pt-20 pb-5 text-2xl text-white">
              {tr(step.tr, step.en)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
