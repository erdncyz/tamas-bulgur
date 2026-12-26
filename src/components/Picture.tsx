import { useSyncExternalStore, type ImgHTMLAttributes } from "react";

const SACK = [240, 440, 640, 860];
const PHOTO = [400, 640, 860];
const DETAIL = [640, 960];

/** /public/img içindeki görseller: [genişlik, yükseklik, üretilmiş boyutlar] */
const images = {
  "cuval-pilavlik": [1269, 1701, SACK],
  "cuval-pilavlik-5kg": [1107, 1418, SACK],
  "cuval-orta": [1084, 1491, SACK],
  "cuval-cigkoftelik": [1308, 1547, SACK],
  "cuval-yarma-ince": [1213, 1588, SACK],
  "cuval-yarma-orta": [1239, 1598, SACK],
  "cuval-yarma-iri": [1197, 1506, SACK],
  "cuval-asurelik": [1349, 1722, SACK],
  "foto-pilavlik-seffaf": [3, 4, DETAIL],
  "foto-pilavlik-boylar": [3, 4, DETAIL],
  "foto-orta-seffaf": [3, 4, DETAIL],
  "foto-orta-seffaf-buyuk": [3, 4, DETAIL],
  "kasik-basak": [2570, 1867, [480, 800, 1200]],
  elek: [4, 5, [400, 640, 960, 1200]],
  tarla: [4, 5, PHOTO],
  hasat: [4, 5, PHOTO],
  harman: [4, 5, PHOTO],
  bugday: [4, 5, PHOTO],
  bulgur: [4, 5, PHOTO],
} satisfies Record<string, [number, number, number[]]>;

export type ImageName = keyof typeof images;

/**
 * Sayfa ilk açılışını bitirince kalan görseller de arka planda indirilir;
 * böylece aşağı kaydırıldığında hazır olurlar. Veri tasarrufu açıksa beklenir.
 */
let pageReady = false;
const listeners = new Set<() => void>();
const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;

if (!connection?.saveData) {
  const markReady = () =>
    window.setTimeout(() => {
      pageReady = true;
      listeners.forEach((listener) => listener());
    }, 600);
  if (document.readyState === "complete") markReady();
  else window.addEventListener("load", markReady, { once: true });
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "width" | "height"> & {
  name: ImageName;
  sizes: string;
  eager?: boolean;
};

export default function Picture({ name, sizes, eager = false, ...props }: Props) {
  const ready = useSyncExternalStore(subscribe, () => pageReady);
  const [ratioWidth, ratioHeight, widths] = images[name];
  const srcSet = (type: string) => widths.map((width) => `/img/${name}-${width}.${type} ${width}w`).join(", ");
  const width = widths[1];

  return (
    <picture className="contents [&>source]:hidden">
      <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
      <img
        // Safari, loading özniteliği src'den önce gelmezse görseli hemen indirir
        loading={eager || ready ? "eager" : "lazy"}
        decoding="async"
        {...props}
        width={width}
        height={Math.round((width * ratioHeight) / ratioWidth)}
        sizes={sizes}
        srcSet={srcSet("webp")}
        src={`/img/${name}-${width}.webp`}
      />
    </picture>
  );
}
