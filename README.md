# Konya Store — E-Ticaret Ön Yüz Klonu (Nuxt 3)

Web Programlama dersi dönem projesi. Hedef sitenin kullanıcıya açık tüm sayfaları ve pencereleri
Nuxt 3 · Vue 3 · TypeScript · Pinia · SSR/SSG · Firebase · Express · Atomic Design yığınıyla yeniden yazıldı.

> Eğitim amaçlıdır; yayımlanmaz, ticari kullanılmaz. Gerçek ödeme, kargo ve stok entegrasyonu yoktur (simülasyon).

**Depo:** https://github.com/ozanelci/konyastore-nuxt_230101046 (gizli depo; yalnızca öğretim üyesiyle paylaşılır)

## 1. Hedef site ve seçim gerekçesi

**Hedef site:** konyastore.com.tr (Konyaspor'un resmi lisanslı ürün mağazası).

**Neden bu site?**
- Kapsam zengin: menüde 7 ana kategori ve 40'tan fazla alt kategori, ürün detayında beden/renk varyantı,
  forma kişiselleştirme ("Formanı Kişiselleştir"), kampanya sayfaları, mağazalar, SSS, sözleşmeler, üyelik ve hesap alanı.
  Gereksinimdeki 15 sayfa sınırının çok üstünde sayfa ve pencere çıkıyor.
- Tasarımı belirgin (yeşil-beyaz kimlik, dış hatlı başlıklar, çekmece/modal kullanımı) olduğu için
  "birebir benzerlik" ölçütü somut olarak karşılaştırılabiliyor.
- Bu proje, daha önce React ile yaptığım aynı sitenin klonunun gereksinim belgesine göre yeniden yazılmış halidir;
  yerleşim, renk, tipografi ve boşluklar eski projeyle sayfa sayfa ekran görüntüsü alınarak karşılaştırıldı.

**Etik kurallar (Bölüm 3):** Hedef sitenin logosu, ürün fotoğrafları ve metinleri kopyalanmadı.
Logo yazı logosu olarak çizildi, ürünler/markalar/kampanyalar `scripts/generate-data.ts` ile kurgusal üretildi,
metinler yeniden yazıldı. Fotoğraflar yapay zekayla üretilecek (136 görselin listesi ve prompt'ları `GORSEL-LISTESI.md`);
üretilene kadar ürün türü ve rengine uygun SVG yer tutucular gösterilir. Kategori ikonları ve arma projeye özgü SVG çizimlerdir. Hedef sitenin API'lerine hiç istek atılmadı (scraping yok).

## 2. Kurulum ve çalıştırma

**Gereksinimler:** Node.js 22 veya üzeri (Firebase SDK'sı Node 24 öneriyor; 22'de yalnızca "EBADENGINE" uyarısı verir, çalışır), npm.

```bash
npm install            # bağımlılıklar + nuxt prepare
cp .env.example .env   # Windows: copy .env.example .env
```

### Uygulamayı başlatma (iki komut veya tek komut)

```bash
npm run api            # 1. terminal: Express katalog API'si → http://localhost:3001/api
npm run dev            # 2. terminal: Nuxt → http://localhost:3000

npm run start:all      # ya da ikisi birden tek komutla
```

Firebase ayarlanmadan da site açılır: katalog, arama, ürün, sepet (tarayıcıda) çalışır; giriş/hesap/ödeme sayfaları
"Firebase yapılandırılmadı" uyarısı gösterir. Kullanıcı özelliklerini denemek için aşağıdaki iki yoldan biri seçilir.

### Yol A — Gerçek Firebase projesi

1. [Firebase Console](https://console.firebase.google.com) → yeni proje → **Web uygulaması** ekle.
2. **Authentication → Sign-in method → E-posta/Şifre**'yi etkinleştir.
3. **Firestore Database** oluştur (üretim modu).
4. Proje ayarlarındaki web yapılandırmasını `.env` içindeki `NUXT_PUBLIC_FIREBASE_*` alanlarına yaz.
   (Anahtarlar yalnızca `.env`'de durur; `.env` git'e girmez ve yapay zeka ajanıyla paylaşılmaz.)
5. Güvenlik kurallarını ve indeksleri yükle:
   ```bash
   npx firebase-tools@14 login
   npx firebase-tools@14 deploy --only firestore:rules,firestore:indexes --project <proje-kimliği>
   ```
6. Örnek kullanıcı ve verileri yükle: `npm run seed` → `test@konyastore.dev` / `Test1234!`
   (profil, 2 adres, 2 sipariş, 2 yorum, favoriler, sepet).

### Yol B — Firebase Emulator (hesap gerekmez)

```bash
# .env içinde:
NUXT_PUBLIC_FIREBASE_USE_EMULATOR=true
NUXT_PUBLIC_FIREBASE_PROJECT_ID=demo-konyastore
NUXT_PUBLIC_FIREBASE_API_KEY=demo
NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN=demo
NUXT_PUBLIC_FIREBASE_APP_ID=demo

npm run emulators      # Auth 9099, Firestore 8080 (Java 11+ gerekir; firestore.rules otomatik yüklenir)
npm run seed           # test kullanıcısı ve örnek veriler
```

### Diğer komutlar

| Komut | Ne yapar |
|---|---|
| `npm run build` | Üretim derlemesi. API çalışmıyorsa geçici başlatır (SSG sayfaları build sırasında API'den veri alır). |
| `npm run generate` | Statik çıktı (`.output/public`): SSG sayfaları HTML olarak üretilir. |
| `npm run preview:all` | API + derlenmiş site (`npm run build` sonrası). |
| `npm run test` | Vitest birim testleri (35 test: yardımcılar, Express API, görsel listesi ve srcset). |
| `npm run typecheck` | `vue-tsc` ile tip denetimi (strict). |
| `npm run data` | Örnek katalog verisini ve renkli yer tutucuları yeniden üretir. |
| `npm run gorsel-listesi` | `GORSEL-LISTESI.md` dosyasını (her görsel için dosya adı + GPT/Gemini prompt'u) yeniden üretir. |
| `npm run gorseller` | `gorseller-ham/` klasörüne atılan yapay zeka görsellerini doğru klasöre, doğru boyutta `.webp` olarak yerleştirir; eksikleri listeler. |
| `npm run seed` | Firebase'e test kullanıcısı ve örnek veriler yazar. |

## 3. Klasör yapısı

```
.
├── app.vue, error.vue          kök bileşen (toast, modallar) · 404 ve genel hata sayfası
├── components/
│   ├── atoms/        (16)      AppButton, AppInput, AppIcon, AppPrice, AppRating, AppBadge, AppSpinner ...
│   ├── molecules/    (25)      SearchBar, ProductCard, ProductPrice, QuantitySelector, FormField, AppBreadcrumb ...
│   └── organisms/    (36)      TheHeader, TheFooter, MiniCart, FilterDrawer, HeroCarousel, CheckoutSummary ...
├── layouts/          (4)       default · auth · checkout · account   (Atomic Design "template" katmanı)
├── pages/            (33)      dosya tabanlı rotalar (bkz. Bölüm 5)
├── stores/           (6)       auth, cart, favorites, catalog, ui, checkout (Pinia)
├── composables/      (7)       useApi, useProducts, useFirestore, useFormValidation, useToast, useDebounce, usePageSeo
├── middleware/       (4)       auth, guest, cart-not-empty, checkout-step
├── plugins/                    firebase.client.ts (Firebase başlatma), auth.client.ts (oturum + sepet/favori senkronu)
├── types/                      catalog.ts, user.ts, api.ts, ui.ts — 45 tip/arayüz
├── utils/                      format, validation, shipping, firebase-errors, errors, site
├── server-api/                 Express uygulaması: app.ts (yollar), index.ts (sunucu), routes/, lib/, data/*.json
├── scripts/                    generate-data.ts, generate-placeholders.ts, seed-firebase.ts, with-api.ts
├── tests/                      Vitest birim testleri
├── public/img/                 yer tutucular ve (eklenecek) yapay zeka görselleri
├── firestore.rules, firestore.indexes.json, firebase.json
├── nuxt.config.ts              routeRules (render modları), runtimeConfig
├── AGENTS.md, AI-LOG.md, RAPOR.md
└── .env.example
```

**Atomic Design kuralları** (AGENTS.md'de ayrıntılı): atom store/API kullanmaz; molecule yalnızca prop/emit ile çalışır;
organism store/composable kullanabilir; layout veri çekmez; sayfa veriyi `useAsyncData` ile çeker.
Bağımlılık yalnızca yukarı doğrudur (denetim: hiçbir atom bir molecule/organism'i, hiçbir molecule bir organism'i kullanmıyor).

## 4. Render stratejisi (routeRules)

| Mod | Sayfalar | Gerekçe |
|---|---|---|
| **SSR** (9) | `/`, `/kategori/[slug]`, `/urun/[slug]`, `/arama`, `/markalar`, `/marka/[slug]`, `/kampanyalar`, `/kampanya/[slug]`, `/forma-tasarla` | SEO ve hızlı ilk boyama gerekir; fiyat/stok/kampanya içeriği sık değişir. |
| **SSG** (13 HTML) | `/hakkimizda`, `/sikca-sorulan-sorular`, `/iletisim`, `/magazalarimiz`, `/sayfa/[slug]` (9 sayfa: gizlilik, iptal-iade-değişim, kullanım koşulları, satış/üyelik sözleşmesi, güvenli alışveriş, banka hesapları, yurt dışı kargo, insan kaynakları) | İçerik nadiren değişir; HTML build sırasında üretilir, sunucu yükü yok. |
| **CSR** (10) | `/sepet`, `/odeme/*`, `/siparis-onay/[id]`, `/hesabim/*`, `/begendiklerim`, `/giris`, `/kayit`, `/sifre-sifirlama` | Kullanıcıya özel ve çoğu giriş gerektiren içerik; SEO gerekmez, Firebase oturumu tarayıcıda. |

Herkese açık her sayfada `usePageSeo` (useSeoMeta + useHead) ile başlık, açıklama, Open Graph ve canonical;
ürün sayfasında `Product`, SSS sayfasında `FAQPage` yapılandırılmış verisi (JSON-LD) var. Kullanıcıya özel sayfalar `noindex`.

## 5. Sayfalar (33 dosya)

| Rota | Dosya | Render | Not |
|---|---|---|---|
| `/` | `index.vue` | SSR | hero, kategori bannerları, kategori kutuları, ürün sekmeleri, slider, Instagram, kapanış |
| `/kategori/:slug` | `kategori/[slug].vue` | SSR | beden/fiyat filtresi, sıralama, sayfalama (25/50/75/100), mobil filtre çekmecesi |
| `/arama?q=` | `arama.vue` | SSR | arama sonuçları + aynı filtreler |
| `/urun/:slug` | `urun/[slug].vue` | SSR | galeri + lightbox, beden/renk, adet, yorumlar (Firestore), benzer ürünler, en çok satanlar |
| `/markalar`, `/marka/:slug` | `markalar.vue`, `marka/[slug].vue` | SSR | marka listesi ve marka ürünleri |
| `/kampanyalar`, `/kampanya/:slug` | `kampanyalar.vue`, `kampanya/[slug].vue` | SSR | kampanya / indirim sayfaları |
| `/forma-tasarla` | `forma-tasarla.vue` | SSR | isim/numara önizlemeli forma kişiselleştirme |
| `/sepet` | `sepet.vue` | CSR | adet, sil, kupon (TARAFTAR10, OKUL15), kargo eşiği |
| `/odeme/adres` → `/odeme/kargo` → `/odeme/odeme` | `odeme.vue` (üst) + `odeme/*.vue` | CSR | çok adımlı ödeme (iç içe rota, adım göstergesi, adım koruması) |
| `/siparis-onay/:id` | `siparis-onay/[id].vue` | CSR | sipariş onayı |
| `/giris`, `/kayit`, `/sifre-sifirlama` | `giris.vue`, `kayit.vue`, `sifre-sifirlama.vue` | CSR | Firebase Auth |
| `/hesabim` (Profilim) | `hesabim.vue` (üst) + `hesabim/index.vue` | CSR | iç içe rota, yan menülü hesap alanı |
| `/hesabim/siparislerim`, `/hesabim/siparislerim/:id` | `hesabim/siparislerim/*` | CSR | liste + detay + iptal |
| `/hesabim/adreslerim`, `/favorilerim`, `/yorumlarim` | `hesabim/*.vue` | CSR | adres ekle/düzenle penceresi, favoriler, yorumlarım |
| `/begendiklerim` | `begendiklerim.vue` | CSR | misafir de kullanabilir (yerel), girişte Firestore'a taşınır |
| `/hakkimizda`, `/sikca-sorulan-sorular`, `/iletisim`, `/magazalarimiz` | | SSG | iletişim formu, harita (tıklayınca yüklenir) |
| `/sayfa/:slug` | `sayfa/[slug].vue` | SSG | 9 bilgi/sözleşme sayfası (insan kaynakları başvuru formu dahil) |
| eşleşmeyen her adres | `[...slug].vue` + `error.vue` | — | 404 ve genel hata sayfası |

**Modal ve çekmeceler:** mini sepet çekmecesi, mobil menü, mobil filtre paneli, arama penceresi, adres ekle/düzenle penceresi,
giriş modalı, hızlı ürün önizleme, "ürün hakkında soru sor" penceresi, kampanya açılır penceresi, bildirim (toast), hesap açılır menüsü.

**Dinamik / iç içe rotalar:** 8 dinamik (`[slug]`, `[id]`, `[...slug]`) ve 2 iç içe üst rota (`hesabim.vue`, `odeme.vue`).
**Middleware:** `auth` (giriş şart), `guest` (girişliyse hesaba yönlendir), `cart-not-empty`, `checkout-step` (önceki adım bitmeden sonrakine geçilmez).

## 6. Veri katmanı

### Express API (`server-api/`, port 3001) — 24 GET ucu

Tüm yanıtlar tiplidir: `{ success: true, data, meta? }` ya da `{ success: false, error: { code, message, details? } }`;
hatalı parametrede **400 BAD_REQUEST** (alan bazlı açıklamayla), bulunamayanda **404 NOT_FOUND**, beklenmeyen hatada **500**. CORS açık.

| Uç | Filtre / sıralama / sayfalama |
|---|---|
| `GET /api/products` | `category, brand, campaign, q, sizes, minPrice, maxPrice, inStock` · `sort=popularity\|rating\|date\|price\|price-desc` · `page, limit` |
| `GET /api/brands` | `q` · `sort=name\|products` · `page, limit` |
| `GET /api/campaigns` | `active=true` · `sort=ends-soon\|discount\|newest` · `page, limit` |
| `GET /api/products/:slug`, `/products/:slug/related`, `/products/by-ids` | ürün detayı, benzer ürünler, toplu özet |
| `GET /api/categories`, `/categories/:slug`, `/menu`, `/sizes` | kategori ağacı, menü, beden seçenekleri |
| `GET /api/brands/:slug`, `/campaigns/:slug`, `/banners?placement=`, `/home`, `/instagram` | marka/kampanya detayı, bannerlar, ana sayfa sekmeleri |
| `GET /api/search/suggestions?q=` | arama önerileri (ürün + kategori + popüler) |
| `GET /api/pages`, `/pages/:slug`, `/faq`, `/stores`, `/about`, `/shipping-methods`, `/jersey-templates`, `/health` | içerik uçları |

Örnek veri: **108 ürün**, 51 kategori, **8 marka**, 4 kampanya, 3 mağaza, 9 SSS (`server-api/data/*.json`, `npm run data` ile yeniden üretilir).

### Firebase (Authentication + Firestore)

| Koleksiyon | İçerik | Kural |
|---|---|---|
| `users/{uid}` | profil | yalnızca sahibi |
| `carts/{uid}` | sepet (girişte yerel sepetle birleşir) | yalnızca sahibi |
| `favorites/{uid}` | favori ürün kimlikleri | yalnızca sahibi |
| `addresses/{id}` | adresler (`uid` alanı) | yalnızca sahibi |
| `orders/{id}` | siparişler | sahibi okur; yalnızca "hazırlanıyor" durumunda oluşturulur, yalnızca "iptal"e çevrilebilir |
| `reviews/{id}` | ürün yorumları | herkes okur; giriş yapan yazar (puan 1-5, metin 10-1000), yalnızca sahibi siler |

Kurallar `firestore.rules` dosyasında; varsayılan her şey kapalı.

## 7. Testler ve doğrulama

- `npm run test` — 35 Vitest testi (biçimlendirme, form kuralları, kargo ücreti, Express API: filtre, sıralama, sayfalama, 400/404;
  görsel listesi: her ürünün ve verideki her fotoğraf yolunun prompt'u var, dosya adları benzersiz).
- `npm run typecheck` — strict TypeScript, 0 hata; kodda açık `any` yok.
- `npm run build` ve `npm run generate` hatasız; production modunda SSR sayfalarında hidrasyon uyarısı ve konsol hatası yok.
- Lighthouse (mobil, production, 154 gerçek görselle; ana sayfa / kategori / ürün): performans 93 / 96 / 94, erişilebilirlik 92 / 94 / 100, en iyi uygulamalar 100, SEO 100.
- Uçtan uca akış (Firebase Emulator ile) elle ve tarayıcı otomasyonuyla denendi: giriş → ürün → sepet → kupon → adres → kargo → ödeme → sipariş onayı → sipariş iptali.

## 8. Bilinen eksikler

- **Görseller:** 154 görselin tamamı yapay zekâyla üretildi ve eklendi (ChatGPT 66, Gemini 88; bkz. `GORSEL-LISTESI.md`, AI-LOG 19).
  Hedef sitenin fotoğrafları kullanılmadı. Görseller özgün olduğu için ürünler hedef sitedekilerle birebir aynı görünmez.
- **Misafir ödeme yok:** Siparişler Firestore'da kullanıcıya bağlı tutulduğu için ödeme adımları giriş ister (hedef sitede misafir ödeme var).
- **Google ile giriş** (isteğe bağlı madde) eklenmedi; yalnızca e-posta/şifre.
- Ödeme, kargo takibi, parola sıfırlama e-postası dışındaki e-postalar, iletişim / insan kaynakları formlarının gönderimi simülasyondur.
- `nuxt generate` çıktısında yalnızca SSG sayfaları HTML'dir; SSR sayfaları statik barındırmada istemcide çizilir (asıl dağıtım `npm run build`).
- Demo videosu (yaklaşık 8 dakika, sesli anlatım) hazırlandı; dosya boyutu (~90 MB) nedeniyle depoya eklenmedi, ayrıca teslim edilir.
- Hedef sitenin öğretim üyesi onayı proje sahibi tarafından alınır.
