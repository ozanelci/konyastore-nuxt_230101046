# Kısa Rapor — Konya Store Ön Yüz Klonu (Nuxt 3)

**Çalışma biçimi:** Bireysel · **Hedef site:** konyastore.com.tr · **Depo:** README.md'deki kurulumla tek/iki komutla çalışır.

## 1. Ne yapıldı

Daha önce React ile yaptığım aynı sitenin klonu, gereksinim belgesine göre baştan Nuxt 3 + strict TypeScript ile yazıldı.
Sonuç: 33 sayfa dosyası, 4 layout, 16 atom / 25 molecule / 36 organism, 6 Pinia store, 7 composable, 4 middleware,
24 uçlu Express API (108 kurgusal ürün, 8 marka), 6 Firestore koleksiyonu ve güvenlik kuralları, SSR 9 · SSG 13 · CSR 10 rota,
33 birim testi, 100'den fazla commit. Eski projeyle 1440 / 768 / 390 px genişlikte sayfa sayfa ekran görüntüsü karşılaştırması,
ardından canlı konyastore.com.tr ile aynı tarayıcıda yan yana ölçüm yapıldı (bkz. 2.6).

## 2. Karşılaşılan zorluklar

1. **Birebir benzerlik ile telif kuralının çatışması.** Eski projede hedef sitenin gerçek fotoğrafları ve metinleri vardı; yeni projede
   bunlar kullanılamaz. Yerleşimi birebir korurken içeriği kurgusal üretmek gerekti: ürünler bir betikle üretildi, metinler yeniden yazıldı,
   görseller yapay zekayla üretildi (154 görsel: ChatGPT 66, Gemini 88; arma her yerde özgün, yazısız çift başlı kartal rozeti).
   Görseller gelene kadar sayfa düzeni bozulmasın diye ürün türüne ve rengine göre yer tutucular kullanıldı.
2. **SSR ile tarayıcıya özel verinin birlikte çalışması.** Sepet `localStorage`'da, oturum Firebase'de; ikisi de sunucuda yok. Sunucunun ve
   tarayıcının aynı HTML'i üretmesi için oturumun hidrasyondan sonra başlaması gerekti. Ancak CSR sayfalarında middleware oturumu
   beklediği için bu kez sayfalar boş kaldı. Çözüm, sayfanın nasıl çizildiğine göre oturumu farklı zamanda başlatmak oldu.
3. **Firestore güvenlik kuralları.** "Kullanıcı yalnızca kendi verisini görür, sipariş sonradan değiştirilemez" kuralını yazmak kolaydı;
   doğru çalıştığını kanıtlamak zordu. Firebase Emulator kuruldu, hem izin verilmesi hem reddedilmesi gereken istekler denendi.
4. **Görsel karşılaştırmanın elle yapılamayacak kadar büyük olması.** 20'den fazla sayfa × 3 genişlik. Tarayıcı otomasyonuyla iki siteden
   tam sayfa görüntü alınıp yan yana birleştirildi; yükseklik farkı büyük olan sayfalardan başlanarak farklar kapatıldı.
5. **Performans.** İlk ölçümde Lighthouse performansı 55-63'tü. Sorunun JS'den çok sıkıştırılmamış dosyalar ve her sayfaya gömülen
   CSS olduğu ölçülerek bulundu; iki ayarla 90-98'e çıktı. Gerçek görseller eklenince 79-92'ye düştü (mobilde 900 px'lik ürün
   fotoğrafı iniyordu); her görselin yarı boyutlu kopyası ve `srcset` ile 93-96'ya geri çıktı.
6. **Hedef sitenin değişmiş olması.** Eski proje sitenin önceki hâline göre yapılmıştı. Canlı siteyle aynı tarayıcıda, aynı genişlikte
   (1440 ve 390 px) öğe konumları ve yazı ölçüleri tek tek okunarak karşılaştırıldı (otomatik istek/scraping yok, sayfalar elle açıldı).
   Ana sayfa ve kategori 1-7 px içinde çıktı; forma sayfalarındaki kişiselleştirme alanları (sırt ismi, numara, sponsor +300 ₺),
   SSS'nin tam genişlik düzeni, Hesabım ve boş sepet aralıkları yeni hâle göre güncellendi.

## 3. Yapay zekanın katkısı

- **Hız ve kapsam:** Kodlama ajanı (Claude Code) tipleri, bileşenleri, API'yi ve sayfaları kısa sürede yazdı; tekrar eden işler
  (24 uç, 33 sayfa, form doğrulamaları) en çok zaman kazandıran kısım oldu.
- **Doğrulama aracı olarak:** Ajan yalnızca kod yazmadı; tip denetimi, tarayıcıda konsol kontrolü, uçtan uca akış testi ve
  Lighthouse ölçümünü kendisi çalıştırıp sonuçlara göre düzeltme yaptı. Hidrasyon hatalarının çoğu bu sayede bulundu.
- **Denetim:** Gereksinim belgesini madde madde koda karşı kontrol etti (bileşen sayıları, Atomic Design bağımlılık yönü,
  SEO etiketleri, yükleme/hata/boş durumları) ve eksikleri listeledi.

## 4. Yapay zekanın yetersiz kaldığı noktalar

- **Varsayımla yazılan kod:** Nuxt'ın her dışa aktarımı otomatik içe aktardığını varsaydı (`PRICE_RANGES` hatası); yalnızca tip denetimi yakaladı.
- **Sessiz hatalar:** Build betiği API zaten açıkken build'i öldürüp yine de "başarılı" dönüyordu; "Beni hatırla" kutusu hiçbir şeye
  bağlı değildi; bir test `|| true` yüzünden her zaman geçiyordu. Bunlar çıktı okunarak ve kod gözden geçirilerek bulundu.
- **Önceliklerin karışması:** Görsel benzerlik için gereksinimde zorunlu olan "Kullanım Koşulları" sayfasını bir ara kaldırdı;
  belge denetiminde geri eklendi. Bu yüzden AGENTS.md'ye "gereksinim, benzerlikten önce gelir" kuralı yazıldı.
- **Bütçe/teknik ödünleşim kararları:** Ürünlerin görselleri paylaşması gibi "maliyeti düşüren" kararlar ilk başta kullanıcı deneyimini
  bozuyordu (beyaz ürüne yeşil fotoğraf). Bu tür kararların sonucu ancak ekranda görülünce fark edildi.

## 5. Sonuç

Yapay zeka kodun çoğunu yazdı; ancak hangi render modunun hangi sayfaya uygun olduğu, güvenlik kurallarının sınırları, telif ve
gizlilik kuralları ve "doğru çalışıyor mu" sorusunun cevabı her adımda çalıştırılıp kontrol edilerek verildi. Tüm kararlar ve
düzeltmeler AI-LOG.md'de, gerekçeleriyle README.md'de yazılıdır.
