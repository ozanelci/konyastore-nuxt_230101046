# AI-LOG.md — Yapay zeka kullanım günlüğü

**Kullanılan araç:** Claude Code (Anthropic, Claude Opus modeli) — kodlama ajanı olarak; kod yazma, test etme,
tarayıcı otomasyonuyla (headless Chrome) ekran görüntüsü alma ve karşılaştırma için.
**Görseller:** ChatGPT (GPT görüntü modeli) ve Google Gemini — ürün/banner görselleri (bkz. `GORSEL-LISTESI.md`).

**Kurallar:** Ajana API anahtarı ve kişisel veri verilmedi; Firebase gerçek proje bilgileri yalnızca proje sahibinin
`.env` dosyasında. Ajan yalnızca Firebase Emulator için demo değerleriyle (`demo-konyastore`) çalıştı.
Her çıktı çalıştırılıp (tip denetimi, tarayıcı, test) doğrulandıktan sonra küçük commit'lerle eklendi.

Biçim: **İstem (özet)** → **Çıktı** → **Değerlendirme** → **Elle / sonradan yapılan düzeltme**

---

### 1. Gereksinim analizi ve yol haritası (plan önce)
- **İstem:** "Gereksinim belgesini ve eski React projemi analiz et; farkları çıkar, en mantıklı sırayla yol haritası yap.
  Hoca siteyi birebir yapmamızı istedi; aynı kalması gerekenleri koru."
- **Çıktı:** Madde madde fark tablosu (React → Nuxt 3, JS → strict TS, tek API yerine Express + Firebase, Atomic Design,
  render modları, 50 commit, AGENTS.md/AI-LOG.md) ve sıralı plan: tipler → veri/API → atomlar → sayfalar → Firebase → test → görseller.
- **Değerlendirme:** Plan uygulandı. "Hoca fotoğraf almayı gerçekten yasaklamış mı?" sorusu üzerine Bölüm 3'teki cümle
  aynen alıntılandı; eski projedeki gerçek site fotoğraflarının yeni projeye kopyalanmamasına ve görsellerin en sona bırakılmasına karar verildi.
- **Düzeltme:** Yok.

### 2. Kurgusal örnek veri üretici
- **İstem:** "Hedef sitenin ürün adlarını kopyalamadan, menüdeki kategori yapısına uygun en az 100 ürün, 8 marka üret."
- **Çıktı:** `scripts/generate-data.ts` — tohumlu rastgele sayı üreteci (her çalıştırmada aynı veri), 52 ürün şablonu × renkler, 8 kurgusal marka, 4 kampanya.
- **Değerlendirme:** İlk sürümde görsel bütçesi için aynı şablonun tüm renkleri **tek görseli paylaşıyordu**: "Beyaz" ürünün
  fotoğrafı yeşil forma olacaktı. Eski projeyle karşılaştırırken fark edildi ("fotoğraflar alakasız olmasın" isteğiyle çelişiyordu).
- **Düzeltme:** Her ürüne kendi görseli verildi (dosya adı = ürün slug'ı), renk sayısı azaltılarak ürün sayısı 153 → 108'e indi
  (≥100 şartı korunarak). Görsel gelene kadar ürün türü + rengine göre üretilen SVG yer tutucular eklendi (`generate-placeholders.ts`).

### 3. Express API ve tutarlı hata kodları
- **İstem:** "json-server kullanmadan Express ile katalog API'si yaz; filtre, sıralama, sayfalama ve tutarlı hata kodları olsun."
- **Çıktı:** 23 GET ucu, `{ success, data, meta }` / `{ success: false, error: { code, message, details } }` biçimi, 400/404/500.
- **Değerlendirme:** Son denetimde gereksinim "en az 2 uç filtre/sıralama/sayfalama" derken yalnızca `/products` ucunun
  üçünü de desteklediği görüldü (kampanyalarda yalnızca filtre vardı).
- **Düzeltme:** `/brands` ve `/campaigns` uçlarına sıralama + sayfalama eklendi, ortak `paginate` yardımcısı yazıldı, testlerle doğrulandı.

### 4. Auto-import edilmeyen sabit (halüsinasyon benzeri hata)
- **İstem:** "Filtre çekmecesini ve listeleme bileşenini yaz."
- **Çıktı:** `FilterDrawer` ve `ProductListing`, `useProducts.ts` içindeki `PRICE_RANGES` sabitini içe aktarmadan kullanıyordu.
- **Değerlendirme:** Ajan, Nuxt'ın composables klasöründeki her dışa aktarımı otomatik içe aktardığını varsaymıştı.
  `vue-tsc` "Cannot find name" hatası verdi; çalışma zamanında sayfa çökerdi.
- **Düzeltme:** `import { PRICE_RANGES } from '~/composables/useProducts'` açıkça yazıldı. Ders: her adımdan sonra tip denetimi.

### 5. SSR hidrasyon uyuşmazlığı (footer)
- **İstem:** "Bütün SSR sayfalarını tarayıcıda aç, konsolu kontrol et."
- **Çıktı:** Ajan tarayıcı otomasyonuyla her sayfada "Hydration completed but contains mismatches" uyarısını yakaladı.
- **Değerlendirme:** Footer'daki kategori listesi sunucuda boş, istemcide dolu çiziliyordu (menü verisi yalnızca header'da bekleniyordu).
- **Düzeltme:** Footer da aynı `useAsyncData('navigation')` anahtarını bekliyor; tüm SSR sayfalarında konsol temiz.

### 6. CSR sayfalarının boş kalması (middleware kilitlenmesi)
- **İstem:** "Giriş ve hesap sayfaları açılmıyor, neden?"
- **Çıktı:** Teşhis: `auth`/`guest` middleware'i oturumun hazır olmasını bekliyor; oturum dinleyicisi ise `app:mounted`
  olayında başlıyordu. CSR sayfasında middleware uygulama mount olmadan önce çalıştığı için sonsuza dek bekliyordu.
- **Değerlendirme:** Düzeltmeden sonra tüm CSR sayfaları (giriş, kayıt, sepet, hesabım) tarayıcıda yeniden açılarak doğrulandı.
- **Düzeltme:** `plugins/auth.client.ts`: sunucuda çizilmemiş (CSR) sayfada dinleyici hemen başlar; SSR sayfasında hidrasyondan sonra başlar.

### 7. Girişli kullanıcıda hidrasyon uyuşmazlığı (app:mounted → onNuxtReady)
- **Çıktı/Değerlendirme:** Giriş yapılmışken ürün kartlarındaki favori kalbi, async bileşenler hidrasyonu bitirmeden doluyordu
  (`app:mounted` async bileşenlerden önce tetikleniyor). Yalnızca girişli testte görünen bir hataydı.
- **Düzeltme:** SSR sayfalarında oturum `onNuxtReady` ile (tam hidrasyondan sonra) başlatılıyor.

### 8. Firestore güvenlik kuralları ve seed betiği
- **İstem:** "Kullanıcı yalnızca kendi verisine erişsin; sipariş sonradan değiştirilemesin. Test kullanıcısı ve örnek veri yükleyen betik yaz."
- **Çıktı:** `firestore.rules` + `scripts/seed-firebase.ts`.
- **Değerlendirme:** Betik kurallara takıldı: (a) "teslim edildi" durumunda sipariş oluşturmak kurallarca yasak (doğru kural, yanlış betik),
  (b) henüz olmayan belgeyi okumak `resource == null` yüzünden reddediliyordu.
- **Düzeltme:** Örnek siparişler kurala uygun oluşturuldu (biri oluşturulup iptal edildi); okuma kuralına "kendisinin ya da henüz yok" eklendi.
  Kurallar emülatörde reddedilmesi gereken isteklerle de denendi.

### 9. Firebase Emulator sürüm sorunu
- **Çıktı:** `firebase-tools@latest` Java 25 istedi; ortamda Java 21 var.
- **Düzeltme:** `npm run emulators` komutu `firebase-tools@14`'e sabitlendi (README'de Java 11+ notu).
  Ayrıca headless Chrome'da emülatöre tam sayfa yenilemeyle bağlanırken Firestore kanal hatası görüldü; uçtan uca test
  uygulama içi gezinmeyle (router.push) yazıldı — gerçek tarayıcıda sorun yok.

### 10. Paket boyutu ve Lighthouse performansı
- **İstem:** "Build uyarılarını temizle; performansı ölç."
- **Çıktı:** Firestore SDK'sı dinamik içe aktarmaya çevrildi (ana paket 874 kB → 591 kB). Lighthouse (mobil): 55-63.
- **Değerlendirme:** Asıl darboğaz sıkıştırılmamış JS ve her HTML'e gömülen 77 kB CSS'ti.
- **Düzeltme:** Nitro `compressPublicAssets` (gzip/brotli) + `features.inlineStyles: false` → performans 80-85.
  `compressPublicAssets` Nuxt'ın tip tanımında olmadığı için tip hatası verdi; `nitro:config` hook'una taşındı.

### 11. Build betiği kendi kendini öldürüyordu
- **Çıktı:** `concurrently -k -s first "npm:api" "nuxt build"` — API zaten çalışıyorsa yeni API "port dolu" ile hemen çıkıyor,
  `-k` yüzünden build de öldürülüyor ve komut **başarılı (0)** dönüyordu. Build hiç yapılmadığı halde başarılı görünüyordu.
- **Değerlendirme:** Sessiz başarısızlık; çıktı loguna bakılarak yakalandı.
- **Düzeltme:** `scripts/with-api.ts`: API çalışıyorsa onu kullanır, değilse geçici başlatıp sonra kapatır; API'de port doluysa açık Türkçe hata.

### 12. Eski projeyle sayfa sayfa görsel karşılaştırma
- **İstem:** "Eski projeyle birebir karşılaştır, farkları düzelt."
- **Çıktı:** Ajan eski (Vite, 5173) ve yeni (Nuxt, 3000) siteyi 1440/768/390 genişliklerde tam sayfa çekip yan yana birleştirdi.
- **Bulunan ve düzeltilen farklar:** footer sütunları, menü aktif çizgisi, sayfa başına 25 ürün, fazladan "N ürün" yazısı,
  ürün detayında kare galeri + dikey paylaşım sütunu + 32px fiyat, yorum formu herkese açık, giriş/kayıt sayfası eski
  "Hesabım" iki sütun düzenine çevrildi, Hakkımızda'ya ikon ayracı ve Instagram şeridi, SSS 9 soru (hepsi kapalı),
  iletişimde mağaza e-postaları, 404 sadeleşti, arma ve footer arka plan kayması.
- **Değerlendirme:** Ajan bir ara eski footer'a benzesin diye "Kullanım Koşulları" sayfasını kaldırdı; gereksinim belgesi
  Bölüm 7 bu sayfayı zorunlu tuttuğu için denetimde geri eklendi. Benzerlik için gereksinimden ödün verilmemesi kural olarak AGENTS.md'ye yazıldı.

### 13. "Beni hatırla" kutusu süs olarak kalmıştı
- **Değerlendirme:** Giriş formundaki kutu işaretlense de işaretlenmese de oturum kalıcıydı (değer hiçbir yerde kullanılmıyordu).
- **Düzeltme:** Firebase `setPersistence` ile işaretsizken oturum yalnızca sekme açıkken sürer.

### 14. Atomic Design denetimi
- **İstem:** "Katman kurallarını bir betikle denetle."
- **Çıktı:** Atom/molecule dosyalarında üst katman bileşeni, store, API, Firestore kullanımı arayan betik — ihlal yok;
  ancak `layouts/checkout.vue` checkout store'unu okuyordu (template veri içermez kuralı).
- **Düzeltme:** Adım göstergesi ödeme akışının üst sayfasına (`pages/odeme.vue`) taşındı; layout yalnızca iskelet.

### 15. Küçük ama görünür hatalar
- `AccentTitle`: vurgulu kelimeden sonraki boşluk Vue şablon derleyicisinde siliniyordu ("İletişimeGeçin!") → açık `" "` ile birleştirildi.
- Ürün özetindeki yorum sayısı API'deki örnek sayıdan geliyordu, aşağıdaki gerçek yorumlarla çelişiyordu ("3 Yorum" / 1 yorum)
  → sayı Firestore'dan yüklenen gerçek yorumlardan geliyor.

### 16. Birim testleri (bonus)
- **İstem:** "Vitest ile yardımcı fonksiyonları ve API'yi test et."
- **Çıktı:** 28 test; API testi için Express uygulaması `app.ts`'e ayrıldı, testte rastgele portta açılıyor.
- **Değerlendirme:** Ajanın ilk yazdığı bir arama testi `|| true` ile her zaman geçiyordu (anlamsız test) — gözden geçirmede yakalandı,
  büyük/küçük harf ve "İ" harfiyle gerçek karşılaştırma yapan teste çevrildi.

### 17. Görsel listesi ve yapay zekâ prompt'ları
- **İstem:** "Görselleri yarısını GPT yarısını Gemini ile üreteceğim. Kafana göre ekleme, eski projedeki fotoğraflar gibi olsun, gereksinimlere uygun olsun."
- **Çıktı:** `scripts/gorseller/liste.ts` (tek kaynak) → `GORSEL-LISTESI.md` (136 zorunlu + 6 isteğe bağlı görsel, GPT 68 / Gemini 68),
  sabit stil satırları, renk varyantları için "aynı sohbette düzenle" kısa yolu; `npm run gorseller` ile ham dosyaların
  sharp ile kırpılıp `.webp` yapılması.
- **Değerlendirme:** Ajan önce eski fotoğraflara bakmadan genel prompt'lar yazmaya başlamıştı; eski projedeki ürün, banner,
  mağaza ve Hakkımızda fotoğrafları tek tek incelendikten sonra prompt'lar o kompozisyonlara göre yeniden yazıldı. İnceleme
  sırasında iki fark yakalandı: eski projede kategori kutuları fotoğraf değil yeşil çizgi ikondu (SVG olarak çizildi, 7 görsel
  üretmeye gerek kalmadı) ve "Formanı Kişiselleştir" görselleri siyah fonda ayrı ön/arka çekimlerdi (veri buna göre düzeltildi).
  Gerçek arma, marka logosu ve yazı her prompt'ta açıkça yasaklandı (PDF Bölüm 9); bunu bir test denetliyor.

### 18. Canlı siteyle yan yana ölçüm ve geliştiricinin bilgisayarında test
- **İstem:** "Önce bak bakalım hem konyastore'un sitesine hem de locale, olmuş mu aynı mı. Sağlam bir test et. Hocanın gereksinimlerini hesaba katıyorsun dimi, asıl mevzu o."
- **Çıktı:** Canlı site ve yerel site aynı tarayıcıda aynı genişlikte açıldı; başlık, alan, buton ve satırların konum/ölçüleri okunarak
  karşılaştırıldı. Forma ürün sayfalarına gerçek sitedeki sırt ismi / forma numarası / sponsor seçimi eklendi (`JerseyPrintFields`
  molecule'ü; sponsor birim fiyata +300 ₺ ekler, baskı bilgisi sepet, ödeme ve sipariş detayında görünür). SSS, Hesabım ve boş sepet
  ölçüleri sitenin bugünkü hâline eşitlendi. Firebase akışı geliştiricinin kendi bilgisayarında, kendi Firebase projesiyle denendi:
  kayıt, form hataları, giriş/çıkış, yanlış parola, korumalı sayfa yönlendirmesi, Firestore sepeti, adres, sipariş, siparişlerim ve iptal.
- **Değerlendirme:** Ajanın ilk yazdığı kişiselleştirme bileşeni tek bir nesneyi `v-model` ile taşıyordu; alanlar art arda
  değişince bir öncekini eziyordu (isim yazılıp numara girilince isim kayboluyordu). Tarayıcı testinde yakalandı, her alan ayrı
  `v-model`'e çevrildi. Testte ayrıca API hatası metninin `statusMessage`'a yazıldığı ve konsolda h3 uyarısı ürettiği görüldü;
  metin `message` alanına taşındı. Canlı sitenin Hakkımızda sayfası ölçüm sırasında düzensiz göründüğü (metinler kenara yapışık,
  Instagram görselleri alt alta 1080×1350) için kopyalanmadı; tasarlanmış düzen korundu.

### 19. 154 görselin üretimi (ChatGPT + Gemini)
- **İstem:** "Görselleri yapmaya devam edelim, benzesin. Gereken ürünlerde çift başlı kartal motifi kullanabilirsin, Konya'nın sembolü çift başlı kartal." / "GPT erken biterse Gemini ile ikiye böl yine."
- **Çıktı:** `GORSEL-LISTESI.md`'deki 154 görselin tamamı üretildi (ChatGPT 66, Gemini 88). Arma her yerde aynı özgün tarif:
  beyaz yuvarlak rozet, ince yeşil halka, ortada Selçuklu tarzı yalın çift başlı kartal silueti, yazısız (gerçek kulüp arması
  kullanılmadı, PDF Bölüm 9). Komutlar iki tarayıcı sekmesinde sırayla gönderildi, her çıktı dosya adıyla indirildi, temas
  kâğıdıyla (contact sheet) tek tek kontrol edildi ve `npm run gorseller` ile hedef ölçülere kırpılıp `.webp` yapıldı
  (ürün 900×1200, slider 1920×830, kampanya 1600×500, mağaza 1320×750, Instagram 1080×1350). Sonuç: "Tüm zorunlu görseller yerinde".
- **Değerlendirme:** İlk denemede armanın düz kalkan olması geliştiriciye "kötü" geldi; özgün kartal rozetine geçildi ve
  yeşil sweat üzerindeki yeşil baskı kaybolduğu için baskı rengi kontrast renge çevrildi. Üretim sırasında üç hata yakalandı:
  (1) ChatGPT arayüzü eski sohbetlerin gizli kopyalarını sayfada tuttuğu için bazı komutlar yanlış sohbete gitti, kaleci formaları
  üçüncü forma gibi çıktı ve "geçen sezon beyaz" yeşilin aynısı (aynı bayt boyutu) indi; yalnız görünür öğeleri okuyan yardımcılarla
  düzeltildi ve bu görseller yeniden üretildi. (2) Gemini sıra çalıştırıcısı serbest metin (RAW) komutlarını tanımıyordu, sahne
  yerine "arkadan göster" komutu gitti ve 3 slider ile popup alakasız lacivert formalar olarak çıktı; temas kâğıdında yakalandı,
  çalıştırıcı düzeltildi, dördü 21:9 olarak yeniden üretildi. (3) Bağlantı kopmasında yarım kalan iki görsel sayfadan kurtarıldı.
  Yanlış hiçbir çıktı projeye alınmadı.

### 20. Gerçek görsellerle Lighthouse ve srcset
- **İstem:** "Görseller eklendi, performansı gerçek fotoğraflarla yeniden ölç."
- **Çıktı:** Ölçüm (mobil, production): ana sayfa 87, kategori 79, ürün 92; kategori LCP 5,1 sn. Sebep: mobilde ~190 px'lik kartlara
  900×1200 fotoğraf iniyordu ve ilk satırın görselleri `loading="lazy"` idi. `gorselleri-isle` her görselin yarı genişlikte `-k`
  kopyasını da üretiyor; `AppImage` atomu `srcset`/`sizes` ve `priority` (eager + `fetchpriority="high"`) aldı; listelemede ilk
  4 kart öncelikli. Sonuç: 93 / 96 / 94, kategori LCP 2,0 sn, sayfa ağırlığı 1,2 MB → 755 kB.
- **Değerlendirme:** Genişlikleri `utils/image.ts`'e elle yazmak listeyle çelişme riski taşıyordu; `tests/gorseller.test.ts`'e
  her görselin srcset genişliğinin `liste.ts`'teki hedef genişlikle aynı olduğunu denetleyen test eklendi (35 test).

### 21. Logoya amblem
- **İstem:** "Gerçek sitede sol üstte amblem var. Hoca telif maddesi koyduysa aynısını yapma, çok benzer bir çift başlı kartal koy."
- **Çıktı:** PDF Bölüm 3 hedef sitenin logosunu yasakladığı için gerçek logo kullanılmadı. Görsellerdeki armayla aynı tarifte,
  projeye özgü yalın bir Selçuklu çift başlı kartal SVG'si çizildi (`public/img/logo-kartal.svg`); `AppLogo` üstte amblem, altta
  site adı olacak şekilde, hedef sitedeki yerleşime (amblem üstte, yazı altta) benzer kuruldu. Amblem yüklenemezse eski yazı logosuna düşer.
- **Değerlendirme:** İlk denemede amblemle yazı arası 30 px açıldı ve logo kutusundan taştı: `gap: 4cqh` kapsayıcının kendi
  özelliği olduğu için kendi boyutuna değil görüntü alanına göre hesaplanıyordu. Boşluk çocuk öğeye (`margin-bottom`) taşındı;
  1440 / 1024 / 375 px'te header ve footer'da kutunun içinde kaldığı ölçülerek doğrulandı.
