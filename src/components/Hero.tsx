import type { CSSProperties } from "react";
import { ArrowDown, Phone } from "lucide-react";
import { useText } from "../contexts";
import { mainPhone } from "../data/site";
import Picture from "./Picture";

/** Saçılmış gerçek buğday taneleri. Mobilde çuvalların üstünde, masaüstünde tüm zeminde. */
const grains: { className: string; style: CSSProperties; turn: number }[] = [
  { className: "lg:hidden", style: { left: "5%", bottom: "75vw", width: "1.25rem" }, turn: 24 },
  { className: "lg:hidden", style: { left: "21%", bottom: "86vw", width: "1rem" }, turn: -64 },
  { className: "lg:hidden", style: { left: "77%", bottom: "87vw", width: "1.1rem" }, turn: 70 },
  { className: "lg:hidden", style: { left: "91%", bottom: "76vw", width: "1.3rem" }, turn: -38 },
  { className: "", style: { left: "93%", top: "13%", width: "1.2rem" }, turn: 15 },
  { className: "hidden lg:block", style: { left: "4%", top: "56%", width: "1.4rem" }, turn: 24 },
  { className: "hidden lg:block", style: { left: "49%", top: "17%", width: "1.5rem" }, turn: -20 },
  { className: "hidden lg:block", style: { left: "60%", top: "25%", width: "1.2rem" }, turn: 48 },
  { className: "hidden lg:block", style: { left: "43%", top: "81%", width: "1.3rem" }, turn: 82 },
  { className: "hidden lg:block", style: { left: "7%", top: "87%", width: "1.6rem" }, turn: -12 },
  { className: "hidden lg:block", style: { left: "28%", top: "91%", width: "1.2rem" }, turn: 36 },
  { className: "hidden lg:block", style: { left: "96%", top: "42%", width: "1.5rem" }, turn: -70 },
];

export default function Hero() {
  const tr = useText();

  return (
    <section className="hero-edge relative z-10 flex min-h-[max(40rem,94svh)] flex-col overflow-x-clip bg-wheat text-bark lg:min-h-[min(97svh,56rem)]">
      <div aria-hidden="true">
        {grains.map((grain, index) => (
          <img
            key={index}
            src={`/img/tane-${(index % 4) + 1}.webp`}
            alt=""
            style={{ ...grain.style, "--turn": `${grain.turn}deg`, animationDelay: `${index * 45}ms` } as CSSProperties}
            className={`hero-grain absolute h-auto ${grain.className}`}
          />
        ))}
      </div>

      <div className="shell relative flex flex-1 flex-col pt-26 lg:grid lg:grid-cols-[1fr_1.05fr] lg:items-center lg:pt-24">
        <div className="relative z-10 text-center lg:pb-16 lg:text-left">
          <h1 className="display display-xl">{tr("Malatya'nın taş değirmen bulguru", "Stone mill bulgur from Malatya")}</h1>
          <p className="mx-auto mt-4 max-w-[30rem] text-[1.0625rem] leading-relaxed font-medium lg:mx-0 lg:mt-6 lg:text-xl">
            {tr(
              "1994'ten beri atalarımızdan kalan usulle öğütüyor, kendi imalatımızı sofranıza ulaştırıyoruz.",
              "Since 1994 we have milled bulgur the way our ancestors did, and brought our own production to your table.",
            )}
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:justify-center lg:mt-9 lg:justify-start">
            <a href="#products" className="btn bg-bark px-4 text-white hover:bg-[#46382c] sm:px-7">
              {tr("Ürünleri gör", "Products")}
              <ArrowDown size={19} />
            </a>
            <a href={mainPhone.href} className="btn bg-white px-4 text-bark hover:bg-paper sm:px-7 dark:hover:bg-white/90">
              <Phone size={18} />
              {tr("Hemen ara", "Call us")}
            </a>
          </div>
        </div>

        <div className="relative mx-auto mt-auto h-[min(92vw,26rem)] w-[min(100vw,30rem)] shrink-0 self-center lg:mt-0 lg:h-[min(80svh,42rem)] lg:w-full lg:self-end">
          <Picture
            name="cuval-orta"
            sizes="(min-width: 64rem) 20rem, 12rem"
            eager
            alt={tr("Tamaş Orta Bulgur çuvalı", "Tamaş Medium Bulgur sack")}
            style={{ "--turn": "-9deg", animationDelay: "120ms" } as CSSProperties}
            className="hero-sack absolute bottom-[5%] left-[1%] h-auto w-[44%]"
          />
          <Picture
            name="cuval-cigkoftelik"
            sizes="(min-width: 64rem) 20rem, 12rem"
            eager
            alt={tr("Tamaş Çiğköftelik Bulgur çuvalı", "Tamaş Çiğ Köfte Bulgur sack")}
            style={{ "--turn": "9deg", animationDelay: "200ms" } as CSSProperties}
            className="hero-sack absolute right-[1%] bottom-[5%] h-auto w-[48%]"
          />
          <Picture
            name="cuval-pilavlik"
            sizes="(min-width: 64rem) 24rem, 15rem"
            eager
            fetchPriority="high"
            alt={tr("Tamaş Pilavlık Bulgur, 25 kg çuval", "Tamaş Pilaf Bulgur, 25 kg sack")}
            style={{ "--turn": "0deg" } as CSSProperties}
            className="hero-sack absolute bottom-0 left-[20%] h-auto w-[60%]"
          />
        </div>
      </div>
    </section>
  );
}
