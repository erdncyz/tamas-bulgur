import { useText } from "../contexts";

export default function Features() {
  const tr = useText();

  const features = [
    {
      title: tr("%100 doğal", "100% natural"),
      text: tr(
        "Hiçbir koruyucu veya beyazlatıcı madde içermez. Doğanın saflığı korunur.",
        "No preservatives or bleaching agents. Just wheat, as nature made it.",
      ),
    },
    {
      title: tr("Geleneksel metot", "Traditional method"),
      text: tr(
        "Atalarımızdan kalan eski usul taş değirmenlerle, düşük sıcaklıkta öğütürüz.",
        "Ground at low temperature with the traditional stone mills of our ancestors.",
      ),
    },
    {
      title: tr("Yerel çiftçiden", "From local farmers"),
      text: tr(
        "En kaliteli buğdayı yerel çiftçilerden alır, yerel kalkınmaya destek oluruz.",
        "We buy the finest wheat from local farmers and support the local economy.",
      ),
    },
    {
      title: tr("Besin değeri yüksek", "High nutritional value"),
      text: tr(
        "Taş değirmen sayesinde buğdayın ruşeymi ve kepeği korunur, besleyici kalır.",
        "Stone milling preserves the germ and bran of the wheat, keeping it nutritious.",
      ),
    },
  ];

  const facts = [
    [tr("Hammadde", "Raw material"), tr("Sert durum buğdayı", "Hard durum wheat")],
    [tr("Üretim", "Production"), tr("Türk Gıda Kodeksi'ne uygun", "Turkish Food Codex compliant")],
    [tr("İşletme kayıt no", "Business registration no."), "TR-44-K-000098"],
  ];

  return (
    <section className="sack-edge bg-[#0d6a43] py-18 text-white lg:py-30">
      <div className="shell">
        <h2 className="display display-lg">{tr("Neden Tamaş?", "Why Tamaş?")}</h2>
        <div className="mt-10 grid gap-x-16 lg:mt-14 lg:grid-cols-2">
          {features.map((feature) => (
            <div key={feature.title} className="border-t border-white/30 py-6 lg:py-8">
              <h3 className="display text-[1.6rem] lg:text-[2rem]">{feature.title}</h3>
              <p className="mt-2 max-w-[32rem] text-lg leading-relaxed">{feature.text}</p>
            </div>
          ))}
        </div>
        <dl className="mt-4 grid gap-5 rounded-[1.75rem] bg-white p-6 text-bark sm:grid-cols-3 lg:mt-8 lg:p-9">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-[#655a50]">{label}</dt>
              <dd className="mt-0.5 text-lg font-semibold lg:text-xl">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
