# Tamaş Bulgur

1994'ten beri Malatya'da taş değirmen usulüyle üretilen geleneksel ve modern bulgur fabrikası.

## Proje Hakkında

Tamaş Bulgur şirketi için modern ve responsive bir web sitesi. React ve Vite kullanılarak geliştirilmiş, Tailwind CSS ile stillendirilmiş bir arayüz içerir.

## Teknolojiler

- **React 19** - UI kütüphanesi
- **Vite** - Build tool ve development server
- **TypeScript** - Type-safe geliştirme
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon kütüphanesi

## Kurulum

```bash
# Bağımlılıkları yükle
npm install

# Development sunucusunu başlat
npm run dev

# Production build oluştur
npm run build

# Build'i önizle
npm run preview

# TypeScript kontrol
npm run lint
```

## Proje Yapısı

```
src/
├── components/
│   ├── Navbar.tsx        # Üst menü ve tam ekran mobil menü
│   ├── Hero.tsx          # Giriş ekranı
│   ├── Products.tsx      # Ürün kartları
│   ├── ProductSheet.tsx  # Ürün detayı (mobilde alttan açılan panel)
│   ├── DishFinder.tsx    # "Bugün ne pişiyor?" yemeğe göre ürün
│   ├── AboutUs.tsx       # Hakkımızda ve tarladan bulgura galerisi
│   ├── Features.tsx      # Neden Tamaş?
│   ├── Contact.tsx       # Telefonlar, harita, QR kod
│   ├── MobileBar.tsx     # Mobilde sabit arama çubuğu
│   └── Footer.tsx
├── data/
│   ├── products.ts       # Ürün metinleri, paketler, besin değerleri
│   └── site.ts           # Telefonlar, WhatsApp, e-posta, harita
├── contexts/index.tsx    # Tema ve dil
├── App.tsx
├── index.css             # Renkler, tipografi
└── main.tsx
```

WhatsApp butonlarını açmak için `src/data/site.ts` içindeki `whatsappNumber` alanına numarayı yazın.

## Netlify Dağıtımı

Bu proje Netlify'da barındırılmak üzere yapılandırılmıştır.

1. GitHub repolarını Netlify'a bağla
2. Build komutu: `npm run build`
3. Publish directory: `dist`
4. Netlify otomatik olarak her push'ta build ve dağıt edecek

## Geliştirme

Yerel ortamda geliştirme yapmak için:

```bash
npm run dev
```

Sunucu `http://localhost:5173` üzerinde açılacaktır.

## Build

Production için optimize edilmiş bir build oluşturmak:

```bash
npm run build
```

Build dosyaları `dist` klasöründe oluşturulur.

## Lisans

© 2024 Tamaş Bulgur Fabrikası. Tüm hakları saklıdır.

## Görseller

Sitede kullanılan görseller `public/img` klasöründedir. Her görsel birkaç genişlikte, AVIF ve WebP olarak hazırlanmıştır (ör. `cuval-orta-440.avif`); ziyaretçinin ekranına uygun olan iner. Yeni görsel eklerken aynı adlandırmayı kullanın ve adını, oranını ve genişliklerini `src/components/Picture.tsx` içindeki listeye yazın. `public` klasöründeki diğer büyük fotoğraflar orijinallerdir, sayfada kullanılmaz.
