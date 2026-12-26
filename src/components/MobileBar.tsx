import { useEffect, useState } from "react";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { useText } from "../contexts";
import { mainPhone, mapsUrl, whatsappLink } from "../data/site";

/** Telefonda, giriş ekranı geçilince beliren ve iletişim bölümünde gizlenen arama çubuğu. */
export default function MobileBar() {
  const tr = useText();
  const [visible, setVisible] = useState(false);
  const whatsapp = whatsappLink(tr("Merhaba, ürünleriniz hakkında bilgi almak istiyorum.", "Hello, I would like information about your products."));

  useEffect(() => {
    const onScroll = () => {
      const contactTop = document.getElementById("contact")?.getBoundingClientRect().top ?? Infinity;
      setVisible(window.scrollY > window.innerHeight * 0.75 && contactTop > window.innerHeight * 0.6);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-30 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300 ease-out lg:hidden ${
        visible ? "translate-y-0" : "translate-y-[130%]"
      }`}
    >
      <div className="flex gap-2 rounded-full bg-bark p-1.5 shadow-[0_10px_30px_rgb(0_0_0/0.35)] ring-1 ring-white/10">
        <a href={mainPhone.href} className="btn flex-1 bg-wheat text-bark">
          <Phone size={19} />
          {tr("Hemen ara", "Call us")}
        </a>
        {whatsapp ? (
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn flex-1 px-4 text-white">
            <MessageCircle size={19} />
            WhatsApp
          </a>
        ) : (
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn flex-1 px-4 text-white">
            <MapPin size={19} />
            {tr("Yol tarifi", "Directions")}
          </a>
        )}
      </div>
    </div>
  );
}
