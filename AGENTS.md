# AGENTS.md — Yapay zeka kodlama ajanı kuralları

Bu dosya, projede çalışan kodlama ajanlarının (Claude Code, Cursor, Copilot vb.) uyması gereken kuralları tanımlar.
Ajan her oturumda önce bu dosyayı okur. Kurallarla çelişen bir istek gelirse ajan durur ve sorar.

## Proje

Konya Store e-ticaret sitesinin ön yüz klonu (eğitim projesi, yayımlanmaz). Arayüz Türkçedir.
Hedef: yerleşim, renk, tipografi, boşluk ve davranışta hedef siteye (ve önceki React klonuna) birebir benzerlik.

## Teknoloji yığını

| Katman | Kullanılan | Not |
|---|---|---|
| Çatı | Nuxt 3 (`nuxt.config.ts` içinde `routeRules`, `runtimeConfig`) | Dosya tabanlı rotalar, layout'lar, auto-import |
| Bileşen | Vue 3, `<script setup lang="ts">` | **Options API kullanılmaz** |
| Durum | Pinia (setup store sözdizimi) | `stores/` altında: auth, cart, favorites, catalog, ui, checkout |
| Katalog verisi | Express 5 + yerel JSON (`server-api/`) | json-server vb. hazır araç kullanılmaz |
| Kullanıcı verisi | Firebase Auth + Firestore | Yalnızca istemcide (`*.client.ts` eklentiler) |
| Dil | TypeScript `strict: true` | Tipler `types/` klasöründe |
| İkon | lucide-vue-next, yalnızca `AppIcon` üzerinden | Tüm kütüphane pakete girmesin diye ikonlar tek tek listelenir |
| Test | Vitest (`tests/`) | Saf yardımcılar ve Express API |

## Atomic Design kuralları

| Katman | Klasör | Kural |
|---|---|---|
| Atom | `components/atoms/` | Tek sorumlu en küçük parça. Başka bileşen, store, API, `useAsyncData` **kullanmaz**. Ad `App` ile başlar (AppButton). |
| Molecule | `components/molecules/` | Birkaç atomun birleşimi. **Yalnızca prop/emit** ile çalışır; store'a, API'ye, Firestore'a erişmez. |
| Organism | `components/organisms/` | Bağımsız arayüz bölümü (TheHeader, MiniCart). Store ve composable kullanabilir. |
| Template | `layouts/` | Yalnızca iskelet ve `<slot />`. **Veri çekmez, store okumaz.** |
| Page | `pages/` | Rotaya karşılık gelir; veriyi `useAsyncData` / composable ile çeker, organism'leri birleştirir. |

- Bağımlılık yönü yalnızca yukarı doğrudur: atom → molecule/organism'i, molecule → organism'i **içe aktaramaz/kullanamaz**.
- Yeni bileşen eklemeden önce aynı işi yapan bir bileşen var mı bakılır (yeniden kullanım).
- `components` ayarında `pathPrefix: false` vardır: bileşen adları klasör öneki olmadan, projede tektir.

## İsimlendirme

- Bileşen dosyaları PascalCase (`ProductCard.vue`); sayfalar ve rotalar Türkçe kebab-case (`sikca-sorulan-sorular.vue`, `/hesabim/siparislerim`).
- Composable'lar `useX` (`useProducts`), store'lar `useXStore` (`useCartStore`), store dosyası tek kelime (`cart.ts`).
- Tipler PascalCase arayüz (`Product`, `CartItem`); birleşim tipleri için `type`.
- Kod yorumları ve arayüz metinleri Türkçe; değişken/fonksiyon adları İngilizce.
- Commit mesajları Türkçe, kısa ve ne yapıldığını anlatır ("Ürün detay: paylaşım sütunu eklendi").

## TypeScript kuralları

- Açık `any` yasak. Bilinmeyen veri için `unknown` + daraltma kullanılır.
- API yanıtları `ApiSuccess<T>` / `ApiErrorBody` tipleriyle okunur (`useApi().getData<T>()`).
- Bileşen prop'ları `defineProps<{...}>()` ile, emit'ler `defineEmits<{...}>()` ile tiplenir.
- Ortak tipler `types/` altında; bir tip yalnızca tek dosyada kullanılsa bile API sözleşmesinin parçasıysa oraya konur.
- Her değişiklikten sonra `npx vue-tsc --noEmit -p .nuxt/tsconfig.json` 0 hata vermelidir.

## Render modu kuralları

- Herkese açık, SEO gereken ve sık değişen sayfalar SSR; nadiren değişen bilgi sayfaları `prerender: true` (SSG);
  kullanıcıya özel sayfalar `ssr: false` (CSR). Yeni sayfa eklenince `routeRules`'a ve README tablosuna yazılır.
- Herkese açık her sayfada `usePageSeo` çağrılır; kullanıcıya özel sayfalarda `robots: 'noindex'`.
- SSR'da sunucu ve istemci aynı HTML'i üretmelidir: `localStorage`, `window`, Firebase oturumu yalnızca `onMounted` /
  `onNuxtReady` sonrasında okunur. Tarayıcı konsolu temiz olmalıdır (hidrasyon uyarısı = hata).
- Veri çeken her sayfada yükleme (skeleton/spinner), hata (tekrar dene) ve boş durum gösterilir (`DataState`).

## Yapılmaması gerekenler

- **Gizli bilgi:** API anahtarı, Firebase yapılandırması, parola, kişisel veri koda, commit'e veya ajan bağlamına konmaz.
  Değerler `.env`'den `runtimeConfig` ile okunur; `.env` asla commit'lenmez, ajan `.env`'i okumaz/yazmaz
  (yalnızca emülatör için demo değerler hariç). Yeni ortam değişkeni `.env.example`'a açıklamasıyla eklenir.
- **Telif:** Hedef sitenin logosu, ürün fotoğrafları, metinleri kopyalanmaz; hedef sitenin API'lerine istek atılmaz (scraping yok).
  Önceki React projesindeki gerçek site fotoğrafları ve ekran görüntüleri bu projeye kopyalanmaz (yalnızca karşılaştırma için bakılır).
- Gerçek ödeme, gerçek kart bilgisi saklama, gerçek kargo/stok entegrasyonu yapılmaz.
- Uydurma paket veya API kullanılmaz: emin olunmayan bir fonksiyon önce paketin tip tanımından/dokümanından doğrulanır.
- Test edilmemiş kod commit'lenmez: tip denetimi + ilgili sayfanın tarayıcıda açılması + varsa `npm run test`.
- Tek seferde devasa commit atılmaz; her anlamlı adım ayrı commit.
- Görsel benzerlik için gereksinim belgesindeki zorunlu bir sayfa/özellik kaldırılmaz (ör. Kullanım Koşulları sayfası);
  ikisi çelişirse gereksinim korunur, benzerlik başka yoldan sağlanır.
- Kullanıcının dosyaları ve görselleri izinsiz silinmez; gereksiz "temizlik" yapılmaz.
- GitHub'a gönderme (push) ve Firebase'e dağıtım (deploy) proje sahibinin onayı olmadan yapılmaz.

## Çalışma düzeni

1. Büyük özelliklerde önce plan yazılır (hangi sayfa/bileşen/store/uç etkilenecek), plan gözden geçirilir, sonra kod.
2. Kod yazıldıktan sonra: `vue-tsc` → ilgili sayfayı tarayıcıda aç (konsol temiz mi) → `npm run test`.
3. Görsel değişikliklerde eski projeyle aynı genişlikte (1440 / 768 / 390) ekran görüntüsü alınıp karşılaştırılır.
4. Önemli istemler, çıktının değerlendirmesi ve elle yapılan düzeltmeler `AI-LOG.md`'ye yazılır.

## Komutlar

```bash
npm run api          # Express API (3001)
npm run dev          # Nuxt (3000)
npm run start:all    # ikisi birlikte
npm run emulators    # Firebase Emulator (Auth 9099, Firestore 8080)
npm run seed         # test kullanıcısı + örnek Firestore verisi
npm run test         # Vitest
npm run typecheck    # vue-tsc
npm run build        # üretim derlemesi (API'yi gerekirse kendisi başlatır)
npm run generate     # statik çıktı
```
