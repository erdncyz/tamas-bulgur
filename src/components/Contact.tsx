import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useText } from "../contexts";
import { email, instagramUrl, mapsEmbedUrl, mapsUrl, phones, websiteUrl } from "../data/site";

export default function Contact() {
  const tr = useText();

  return (
    <section id="contact" className="sack-edge bg-bark pt-16 pb-14 text-white lg:pt-28 lg:pb-24">
      <div className="shell">
        <h2 className="display display-lg max-w-[18ch]">
          {tr("Sorunuz ve siparişiniz için arayın", "Call us with questions or orders")}
        </h2>

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <ul className="border-t border-white/20">
              {phones.map((phone) => (
                <li key={phone.href} className="border-b border-white/20">
                  <a
                    href={phone.href}
                    className="group flex items-center justify-between gap-4 py-4.5 transition-colors hover:text-wheat active:text-wheat lg:py-6"
                  >
                    <span>
                      <span className="block text-white/75">{tr(phone.tr, phone.en)}</span>
                      <span className="display text-[1.6rem] lg:text-[2.5rem]">{phone.label}</span>
                    </span>
                    <span className="inline-flex size-13 shrink-0 items-center justify-center rounded-full bg-wheat text-bark">
                      <Phone size={22} />
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              <a
                href={`mailto:${email}`}
                className="flex min-h-14 items-center gap-3 rounded-2xl bg-white/10 px-5 font-medium transition-colors hover:bg-white/18"
              >
                <Mail size={20} className="shrink-0 text-wheat" />
                {email}
              </a>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-14 items-center gap-3 rounded-2xl bg-white/10 px-5 font-medium transition-colors hover:bg-white/18"
              >
                <Instagram size={20} className="shrink-0 text-wheat" />
                @tamasbulgur
              </a>
            </div>

            <div className="mt-10 hidden items-center gap-5 lg:flex">
              <span className="rounded-2xl bg-white p-2.5">
                <QRCodeSVG
                  value={websiteUrl}
                  size={112}
                  level="M"
                  bgColor="#ffffff"
                  fgColor="#2b2119"
                  title={tr("Tamaş Bulgur web sitesi QR kodu", "Tamaş Bulgur website QR code")}
                />
              </span>
              <p className="max-w-[17rem] text-white/80">
                {tr(
                  "Siteyi telefonunuzda açmak için kameranızla okutun.",
                  "Scan with your camera to open this site on your phone.",
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-col overflow-hidden rounded-[1.75rem] bg-white/10">
            <iframe
              src={mapsEmbedUrl}
              title={tr("Tamaş Bulgur konumu, Google Haritalar", "Tamaş Bulgur location, Google Maps")}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full border-0 lg:h-auto lg:flex-1"
            />
            <div className="p-5 lg:p-7">
              <address className="text-lg leading-snug not-italic">
                {tr("Özsan Sanayi Sitesi 36. Blok No: 22", "Özsan Industrial Estate, Block 36 No: 22")}
                <br />
                Yeşilyurt / Malatya
              </address>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn mt-4 w-full bg-white text-bark hover:bg-wheat-soft"
              >
                <MapPin size={19} />
                {tr("Yol tarifi al", "Get directions")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
