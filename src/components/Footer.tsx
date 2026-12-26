import { useText } from "../contexts";

export default function Footer() {
  const tr = useText();

  return (
    <footer className="bg-bark pb-8 text-white lg:pb-10">
      <div className="shell">
        <div className="flex flex-col gap-6 border-t border-white/20 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-5">
            <a href="#" aria-label={tr("Başa dön", "Back to top")}>
              <span className="logo-mark w-24" />
            </a>
            <p className="max-w-[17rem] text-[0.95rem] leading-snug text-white/80">
              {tr("Malatya Yeşilyurt'tan sofranıza, 1994'ten beri.", "From Yeşilyurt, Malatya to your table since 1994.")}
            </p>
          </div>
          <div className="text-[0.95rem] text-white/80 lg:text-right">
            <p>
              © {new Date().getFullYear()} Tamaş Bulgur. {tr("Tüm hakları saklıdır.", "All rights reserved.")}
            </p>
            <a
              href="https://erdincyilmaz.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-2 underline decoration-white/40 underline-offset-4 hover:text-white"
            >
              Developed by Erdinç Yılmaz
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
