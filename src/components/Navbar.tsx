import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ArrowUpRight, Instagram, Menu, Moon, Phone, Sun, X } from "lucide-react";
import { useLanguage, useText, useTheme } from "../contexts";
import { instagramUrl, mainPhone, phones } from "../data/site";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage } = useLanguage();
  const tr = useText();

  const links = [
    { name: tr("Ürünler", "Products"), href: "#products" },
    { name: tr("Ne pişiyor?", "What's cooking?"), href: "#dishes" },
    { name: tr("Hakkımızda", "About"), href: "#about" },
    { name: tr("İletişim", "Contact"), href: "#contact" },
  ];

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => setIsOpen(false);
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && close();
    document.documentElement.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", close);
    return () => {
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", close);
    };
  }, [isOpen]);

  const nextLanguage = language === "tr" ? "en" : "tr";
  const solid = isScrolled && !isOpen;
  const iconButton = `inline-flex size-11 items-center justify-center rounded-full transition-colors ${
    solid ? "hover:bg-ink/8" : "hover:bg-bark/10"
  }`;

  const languageButton = (
    <button
      type="button"
      onClick={() => setLanguage(nextLanguage)}
      className={`${iconButton} text-[0.95rem] font-semibold`}
      aria-label={language === "tr" ? "Switch to English" : "Türkçe'ye geç"}
    >
      {nextLanguage.toUpperCase()}
    </button>
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-colors duration-300 ${
          solid ? "bg-paper text-ink shadow-[0_1px_0_var(--line)]" : isOpen ? "text-white" : "text-bark"
        }`}
      >
        <div
          className={`shell flex items-center justify-between transition-[height] duration-300 ${
            solid ? "h-16" : "h-20 lg:h-24"
          }`}
        >
          <a href="#" onClick={() => setIsOpen(false)} aria-label={tr("Tamaş Bulgur, ana sayfa", "Tamaş Bulgur, home")}>
            <span className={`logo-mark transition-[width] duration-300 ${solid ? "w-17" : "w-22 lg:w-27"}`} />
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label={tr("Ana menü", "Main menu")}>
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2.5 text-base font-medium transition-colors ${
                  solid ? "hover:bg-ink/8" : "hover:bg-bark/10"
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-1 lg:flex">
            {languageButton}
            <button
              type="button"
              onClick={toggleTheme}
              className={iconButton}
              aria-label={theme === "light" ? tr("Koyu tema", "Dark theme") : tr("Açık tema", "Light theme")}
            >
              {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className={iconButton} aria-label="Instagram">
              <Instagram size={20} />
            </a>
            <a href={mainPhone.href} className={`btn ml-3 min-h-11 px-5 ${solid ? "bg-wheat text-bark hover:bg-wheat-soft" : "bg-bark text-white hover:bg-[#46382c]"}`}>
              <Phone size={18} />
              {mainPhone.label}
            </a>
          </div>

          <div className="-mr-2 flex items-center lg:hidden">
            {languageButton}
            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              className={iconButton}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? tr("Menüyü kapat", "Close menu") : tr("Menüyü aç", "Open menu")}
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-bark pt-24 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-white lg:hidden"
          >
            <nav className="shell" aria-label={tr("Mobil menü", "Mobile menu")}>
              {links.map((link, index) => (
                <m.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + index * 0.04, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="display flex items-center justify-between border-b border-white/15 py-4 text-[1.75rem] active:text-wheat"
                >
                  {link.name}
                  <ArrowUpRight size={24} className="text-wheat" />
                </m.a>
              ))}
            </nav>

            <div className="shell mt-auto pt-8">
              <div className="grid gap-2">
                {phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="flex min-h-13 items-center gap-3 rounded-2xl bg-white/10 px-4 text-lg font-semibold active:bg-white/20"
                  >
                    <Phone size={20} className="text-wheat" />
                    {phone.label}
                  </a>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-13 items-center justify-center gap-2.5 rounded-2xl border border-white/20 font-medium"
                >
                  <Instagram size={20} />
                  Instagram
                </a>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="flex min-h-13 items-center justify-center gap-2.5 rounded-2xl border border-white/20 font-medium"
                >
                  {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
                  {theme === "light" ? tr("Koyu tema", "Dark theme") : tr("Açık tema", "Light theme")}
                </button>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
