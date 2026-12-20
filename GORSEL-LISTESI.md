# Görsel listesi ve yapay zekâ prompt'ları

> Bu dosya `npm run gorsel-listesi` komutuyla `scripts/gorseller/liste.ts` dosyasından üretilir; elle düzenleme.

Sitede kullanılan bütün fotoğraflar bu listededir: **148 zorunlu** + 6 isteğe bağlı görsel.
Kategori ikonları (yeşil çizgi ikonlar), arma ve yer tutucular projede SVG olarak hazırdır; onlar için görsel üretmen gerekmez.

| Bölüm | Araç | Görsel sayısı | İçerik |
| --- | --- | --- | --- |
| 1. bölüm | ChatGPT (GPT görsel) | 48 | Maç formaları ön + arka ve yetişkin giyimin ilk kısmı (41), Formanı Kişiselleştir ön/arka (6), ana sayfa üst görseli (1) |
| 2. bölüm | Gemini | 100 (+6 isteğe bağlı) | Kalan giyim, çocuk-bebek, ev-ofis ve aksesuar ürünleri (79), bannerlar (8), kampanyalar (4), mağazalar (3), Hakkımızda (6), Instagram (isteğe bağlı 6) |

**Neden 48 / 100?** Gemini'nin (Google AI Pro) görsel kotası ChatGPT Go'nunkinin kabaca 3-4 katı. OpenAI Go için sayı açıklamıyor; kullanıcılar günde çoğunlukla 20-30 görsel bildiriyor. Google artık sayı yazmıyor, Pro'nun ücretsiz planın 4 katı kullanım verdiğini ve kotanın 5 saatte bir dolduğunu söylüyor (önceki duyurusu Pro için günde 100'e kadardı). Bu oranla ChatGPT kısmı 2 günde, Gemini kısmı 1-2 günde biter. Bir araçta kota dolarsa sıradaki görsellere öbüründe devam edebilirsin; dosya adı aynı kaldığı sürece hangi araçla üretildiği önemli değil.

**Forma arka görünümleri:** Gerçek sitede ürün sayfasında birden çok fotoğraf var. 12 forma ürünü için ön görselin hemen ardından arka görünüm (`...-2`) geliyor; ön görseli ürettiğin sohbette "Kısa yol" komutunu yazman yeterli. Site bu dosyayı bulunca ürün sayfası galerisine kendiliğinden ekler.

## Neden böyle?

- Hocanın PDF'i (Bölüm 9 — Etik): *"Hedef sitenin logosu, ürün fotoğrafları ve metinleri doğrudan kopyalanmaz; yer tutucu görseller, lisanssız kullanımı serbest görseller veya yapay zekayla üretilmiş örnek görseller ve örnek ürün verileri kullanılır."* Bu yüzden eski projedeki gerçek fotoğraflar yeni projeye kopyalanmadı.
- Prompt'lar eski projedeki fotoğraflara bakılarak yazıldı: ürünler **beyaz fonda 3B görünmez manken** çekimi, Formanı Kişiselleştir görselleri **siyah fonda ön + arka**, bannerlar aynı sahneler (stadyumda modeller, yatak odası, seremoni ceketi, vitrin vb.). Hangi prompt'un eski projedeki hangi fotoğrafa göre yazıldığı `scripts/gorseller/liste.ts` içinde yorum satırı olarak not edildi.
- Gerçek kulüp arması, marka logosu, sponsor ve yazı **yok**: yerine yazısız sade yeşil kalkan amblemi isteniyor. Sitedeki yazılar (ERKEK, KONYA STORE, kampanya başlıkları) HTML olarak görselin üstüne zaten basılıyor.

## Nasıl üretilecek? (adım adım)

1. Görselleri bu listedeki sırayla üret. Renk varyantı olan ürünlerde önce ilk rengi üret, sonra **aynı sohbette** o görseli seçip "Kısa yol" komutunu yaz. Böylece iki renk birebir aynı tasarımda olur ve daha az kota harcanır.
2. İndirdiğin her dosyanın adını **"Dosya adı"** satırındakiyle aynı yap (ör. `futbol-topu-yesil.png`). Klasör yok, hepsi tek yerde.
3. Hepsini proje klasöründeki `gorseller-ham/` klasörüne at (klasör yoksa oluştur; git'e girmez).
4. Terminalde `npm run gorseller` çalıştır. Betik her dosyayı doğru klasöre, doğru boyutta ve sıkıştırılmış `.webp` olarak koyar, eksik kalanları ve adı yanlış olanları listeler.
5. API'yi yeniden başlat (`npm run api` penceresini kapatıp aç). Yer tutucuların yerine fotoğraflar gelir. Eksik kalan görsel olursa o ürün renkli yer tutucuyla görünmeye devam eder, site bozulmaz.

İpuçları:
- GPT'de en iyi sonuç için oranı "dikey" (1024×1536) seç. Betik görseli ortadan kırparak 3:4'e getirir, ürünün etrafında boşluk olduğu sürece hiçbir şey kesilmez.
- Kalite olarak "orta" yeterli. Ürünler sitede en fazla ~600 piksel genişlikte gösteriliyor.
- Bir görsel tutmazsa aynı prompt'u bir kez daha dene, prompt'u değiştirmeden önce.

## Sabit stil satırları

Her prompt'un sonunda bu satırlardan biri hazır olarak var (ayrıca eklemene gerek yok). İki araçta da aynı görünüm böyle sağlanıyor.

- **Ürün:** Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
- **Forma şablonu:** Photorealistic 3D ghost-mannequin render of a football jersey, perfectly centred, on a pure black background (#000000), soft frontal studio light, crisp fabric texture, short sleeves spread naturally, the jersey fills about 80% of the frame height. The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Only a small eagle badge on the left chest (front only). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
- **Banner / sahne:** Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.

---

## 1. bölüm — ChatGPT (48 görsel)

### 1. İÇ SAHA MAÇ FORMASI YEŞİL

- **Dosya adı:** `ic-saha-mac-formasi-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/ic-saha-mac-formasi-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)

```text
Short-sleeve football home match jersey in kelly green (#13875a) with a subtle tonal wavy pattern woven into the fabric, white V-neck collar and white sleeve cuffs, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 2. İÇ SAHA MAÇ FORMASI YEŞİL — arka

- **Dosya adı:** `ic-saha-mac-formasi-yesil-2` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün sayfası galerisinin 2. görseli (arka görünüm) → `public/img/urunler/ic-saha-mac-formasi-yesil-2.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `ic-saha-mac-formasi-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Show this exact same jersey from the back: same colours, same pattern, same lighting, same white background and framing. The back must be completely plain: no name, no number, no emblem, no text.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Back view of a short-sleeve football home match jersey in kelly green (#13875a) with a subtle tonal wavy pattern woven into the fabric, white V-neck collar and white sleeve cuffs. The back is completely plain: no name, no number, no emblem. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, back view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 3. İÇ SAHA MAÇ FORMASI BEYAZ

- **Dosya adı:** `ic-saha-mac-formasi-beyaz` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/ic-saha-mac-formasi-beyaz.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `ic-saha-mac-formasi-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour white, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Short-sleeve football home match jersey in white with a subtle tonal wavy pattern woven into the fabric, kelly green V-neck collar and kelly green sleeve cuffs, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 4. İÇ SAHA MAÇ FORMASI BEYAZ — arka

- **Dosya adı:** `ic-saha-mac-formasi-beyaz-2` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün sayfası galerisinin 2. görseli (arka görünüm) → `public/img/urunler/ic-saha-mac-formasi-beyaz-2.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `ic-saha-mac-formasi-beyaz` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Show this exact same jersey from the back: same colours, same pattern, same lighting, same white background and framing. The back must be completely plain: no name, no number, no emblem, no text.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Back view of a short-sleeve football home match jersey in white with a subtle tonal wavy pattern woven into the fabric, kelly green V-neck collar and kelly green sleeve cuffs. The back is completely plain: no name, no number, no emblem. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, back view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 5. DEPLASMAN MAÇ FORMASI YEŞİL

- **Dosya adı:** `deplasman-mac-formasi-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/deplasman-mac-formasi-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)

```text
Short-sleeve away match jersey in kelly green (#13875a) with thin vertical white pinstripes, white V-neck collar and white sleeve cuffs, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 6. DEPLASMAN MAÇ FORMASI YEŞİL — arka

- **Dosya adı:** `deplasman-mac-formasi-yesil-2` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün sayfası galerisinin 2. görseli (arka görünüm) → `public/img/urunler/deplasman-mac-formasi-yesil-2.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `deplasman-mac-formasi-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Show this exact same jersey from the back: same colours, same pattern, same lighting, same white background and framing. The back must be completely plain: no name, no number, no emblem, no text.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Back view of a short-sleeve away match jersey in kelly green (#13875a) with thin vertical white pinstripes, white V-neck collar and white sleeve cuffs. The back is completely plain: no name, no number, no emblem. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, back view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 7. DEPLASMAN MAÇ FORMASI BEYAZ

- **Dosya adı:** `deplasman-mac-formasi-beyaz` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/deplasman-mac-formasi-beyaz.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `deplasman-mac-formasi-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour white, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Short-sleeve away match jersey in white with thin vertical kelly green pinstripes, kelly green V-neck collar and kelly green sleeve cuffs, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 8. DEPLASMAN MAÇ FORMASI BEYAZ — arka

- **Dosya adı:** `deplasman-mac-formasi-beyaz-2` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün sayfası galerisinin 2. görseli (arka görünüm) → `public/img/urunler/deplasman-mac-formasi-beyaz-2.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `deplasman-mac-formasi-beyaz` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Show this exact same jersey from the back: same colours, same pattern, same lighting, same white background and framing. The back must be completely plain: no name, no number, no emblem, no text.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Back view of a short-sleeve away match jersey in white with thin vertical kelly green pinstripes, kelly green V-neck collar and kelly green sleeve cuffs. The back is completely plain: no name, no number, no emblem. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, back view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 9. ÜÇÜNCÜ FORMA YEŞİL

- **Dosya adı:** `ucuncu-forma-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/ucuncu-forma-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)

```text
Short-sleeve third kit jersey with bold vertical stripes of equal width in kelly green (#13875a) and white, solid kelly green (#13875a) polo collar with a short button placket, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 10. ÜÇÜNCÜ FORMA YEŞİL — arka

- **Dosya adı:** `ucuncu-forma-yesil-2` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün sayfası galerisinin 2. görseli (arka görünüm) → `public/img/urunler/ucuncu-forma-yesil-2.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `ucuncu-forma-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Show this exact same jersey from the back: same colours, same pattern, same lighting, same white background and framing. The back must be completely plain: no name, no number, no emblem, no text.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Back view of a short-sleeve third kit jersey with bold vertical stripes of equal width in kelly green (#13875a) and white, solid kelly green (#13875a) polo collar with a short button placket. The back is completely plain: no name, no number, no emblem. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, back view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 11. ÜÇÜNCÜ FORMA BEYAZ

- **Dosya adı:** `ucuncu-forma-beyaz` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/ucuncu-forma-beyaz.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `ucuncu-forma-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour white, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Short-sleeve third kit jersey with bold vertical stripes of equal width in white and kelly green, solid white polo collar with a short button placket, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 12. ÜÇÜNCÜ FORMA BEYAZ — arka

- **Dosya adı:** `ucuncu-forma-beyaz-2` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün sayfası galerisinin 2. görseli (arka görünüm) → `public/img/urunler/ucuncu-forma-beyaz-2.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `ucuncu-forma-beyaz` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Show this exact same jersey from the back: same colours, same pattern, same lighting, same white background and framing. The back must be completely plain: no name, no number, no emblem, no text.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Back view of a short-sleeve third kit jersey with bold vertical stripes of equal width in white and kelly green, solid white polo collar with a short button placket. The back is completely plain: no name, no number, no emblem. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, back view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 13. KALECİ FORMASI YEŞİL

- **Dosya adı:** `kaleci-formasi-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/kaleci-formasi-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)

```text
Long-sleeve goalkeeper jersey in kelly green (#13875a) with a subtle geometric tonal print, padded elbows, crew neck with white trim, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 14. KALECİ FORMASI YEŞİL — arka

- **Dosya adı:** `kaleci-formasi-yesil-2` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün sayfası galerisinin 2. görseli (arka görünüm) → `public/img/urunler/kaleci-formasi-yesil-2.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `kaleci-formasi-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Show this exact same jersey from the back: same colours, same pattern, same lighting, same white background and framing. The back must be completely plain: no name, no number, no emblem, no text.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Back view of a long-sleeve goalkeeper jersey in kelly green (#13875a) with a subtle geometric tonal print, padded elbows, crew neck with white trim. The back is completely plain: no name, no number, no emblem. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, back view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 15. KALECİ FORMASI BEYAZ

- **Dosya adı:** `kaleci-formasi-beyaz` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/kaleci-formasi-beyaz.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `kaleci-formasi-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour white, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Long-sleeve goalkeeper jersey in white with a subtle geometric tonal print, padded elbows, crew neck with kelly green trim, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 16. KALECİ FORMASI BEYAZ — arka

- **Dosya adı:** `kaleci-formasi-beyaz-2` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün sayfası galerisinin 2. görseli (arka görünüm) → `public/img/urunler/kaleci-formasi-beyaz-2.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `kaleci-formasi-beyaz` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Show this exact same jersey from the back: same colours, same pattern, same lighting, same white background and framing. The back must be completely plain: no name, no number, no emblem, no text.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Back view of a long-sleeve goalkeeper jersey in white with a subtle geometric tonal print, padded elbows, crew neck with kelly green trim. The back is completely plain: no name, no number, no emblem. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, back view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 17. ISINMA TİŞÖRTÜ YEŞİL

- **Dosya adı:** `isinma-tisortu-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/isinma-tisortu-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)

```text
Short-sleeve pre-match warm-up top in kelly green (#13875a) with an angular shattered-glass graphic pattern in darker and lighter tones of the same colour, white crew neck trim. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 18. ISINMA TİŞÖRTÜ BEYAZ

- **Dosya adı:** `isinma-tisortu-beyaz` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/isinma-tisortu-beyaz.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `isinma-tisortu-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour white, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Short-sleeve pre-match warm-up top in white with an angular shattered-glass graphic pattern in darker and lighter tones of the same colour, kelly green crew neck trim. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 19. ISINMA TİŞÖRTÜ SİYAH

- **Dosya adı:** `isinma-tisortu-siyah` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/isinma-tisortu-siyah.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `isinma-tisortu-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour black, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Short-sleeve pre-match warm-up top in black with an angular shattered-glass graphic pattern in darker and lighter tones of the same colour, kelly green crew neck trim. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 20. MAÇ ŞORTU SİYAH

- **Dosya adı:** `mac-sortu-siyah` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/mac-sortu-siyah.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)

```text
Football match shorts in black, elastic waistband with drawcord, kelly green side panel on each leg, small eagle badge on the lower left leg. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 21. MAÇ ŞORTU YEŞİL

- **Dosya adı:** `mac-sortu-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/mac-sortu-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `mac-sortu-siyah` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour kelly green (#13875a), details white.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Football match shorts in kelly green (#13875a), elastic waistband with drawcord, white side panel on each leg, small eagle badge on the lower left leg. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 22. GEÇEN SEZON FORMA YEŞİL

- **Dosya adı:** `gecen-sezon-forma-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/gecen-sezon-forma-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)

```text
Short-sleeve previous-season match jersey with a kelly green (#13875a) and white checkerboard pattern on the front, solid kelly green (#13875a) sleeves and crew neck. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 23. GEÇEN SEZON FORMA YEŞİL — arka

- **Dosya adı:** `gecen-sezon-forma-yesil-2` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün sayfası galerisinin 2. görseli (arka görünüm) → `public/img/urunler/gecen-sezon-forma-yesil-2.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `gecen-sezon-forma-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Show this exact same jersey from the back: same colours, same pattern, same lighting, same white background and framing. The back must be completely plain: no name, no number, no emblem, no text.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Back view of a short-sleeve previous-season match jersey with a kelly green (#13875a) and white checkerboard pattern on the front, solid kelly green (#13875a) sleeves and crew neck. The back is completely plain: no name, no number, no emblem. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, back view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 24. GEÇEN SEZON FORMA BEYAZ

- **Dosya adı:** `gecen-sezon-forma-beyaz` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/gecen-sezon-forma-beyaz.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `gecen-sezon-forma-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour white, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Short-sleeve previous-season match jersey with a white and kelly green checkerboard pattern on the front, solid white sleeves and crew neck. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 25. GEÇEN SEZON FORMA BEYAZ — arka

- **Dosya adı:** `gecen-sezon-forma-beyaz-2` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün sayfası galerisinin 2. görseli (arka görünüm) → `public/img/urunler/gecen-sezon-forma-beyaz-2.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `gecen-sezon-forma-beyaz` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Show this exact same jersey from the back: same colours, same pattern, same lighting, same white background and framing. The back must be completely plain: no name, no number, no emblem, no text.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Back view of a short-sleeve previous-season match jersey with a white and kelly green checkerboard pattern on the front, solid white sleeves and crew neck. The back is completely plain: no name, no number, no emblem. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, back view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 26. ANTRENMAN TİŞÖRTÜ YEŞİL

- **Dosya adı:** `antrenman-tisortu-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/antrenman-tisortu-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)

```text
Technical training t-shirt in kelly green (#13875a), crew neck, white raglan shoulder panels, breathable mesh side panels, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 27. ANTRENMAN TİŞÖRTÜ BEYAZ

- **Dosya adı:** `antrenman-tisortu-beyaz` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/antrenman-tisortu-beyaz.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `antrenman-tisortu-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour white, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Technical training t-shirt in white, crew neck, kelly green raglan shoulder panels, breathable mesh side panels, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 28. ANTRENMAN TİŞÖRTÜ SİYAH

- **Dosya adı:** `antrenman-tisortu-siyah` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/antrenman-tisortu-siyah.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `antrenman-tisortu-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour black, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Technical training t-shirt in black, crew neck, kelly green raglan shoulder panels, breathable mesh side panels, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 29. ANTRENMAN EŞOFMAN ÜSTÜ SİYAH

- **Dosya adı:** `antrenman-esofman-ustu-siyah` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/antrenman-esofman-ustu-siyah.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)

```text
Full-zip training track jacket in black with kelly green side panels and kelly green under-sleeve inserts, stand-up collar, two zip pockets, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 30. ANTRENMAN EŞOFMAN ÜSTÜ YEŞİL

- **Dosya adı:** `antrenman-esofman-ustu-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/antrenman-esofman-ustu-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `antrenman-esofman-ustu-siyah` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour kelly green (#13875a), details white.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Full-zip training track jacket in kelly green (#13875a) with white side panels and white under-sleeve inserts, stand-up collar, two zip pockets, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 31. ANTRENMAN EŞOFMAN ÜSTÜ ANTRASİT

- **Dosya adı:** `antrenman-esofman-ustu-antrasit` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/antrenman-esofman-ustu-antrasit.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `antrenman-esofman-ustu-siyah` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour anthracite dark charcoal grey, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Full-zip training track jacket in anthracite dark charcoal grey with kelly green side panels and kelly green under-sleeve inserts, stand-up collar, two zip pockets, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 32. KAMP EŞOFMAN ALTI SİYAH

- **Dosya adı:** `kamp-esofman-alti-siyah` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/kamp-esofman-alti-siyah.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)

```text
Slim tapered training track pants in black, full length front view, elastic waistband with drawcord, zip pockets, zipped ankle cuffs, thin kelly green piping along the side seams, small eagle badge on the left thigh. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 33. KAMP EŞOFMAN ALTI YEŞİL

- **Dosya adı:** `kamp-esofman-alti-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/kamp-esofman-alti-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `kamp-esofman-alti-siyah` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour kelly green (#13875a), details white.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Slim tapered training track pants in kelly green (#13875a), full length front view, elastic waistband with drawcord, zip pockets, zipped ankle cuffs, thin white piping along the side seams, small eagle badge on the left thigh. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 34. KAMP POLO TİŞÖRT YEŞİL

- **Dosya adı:** `kamp-polo-tisort-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/kamp-polo-tisort-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)

```text
Pique polo shirt in kelly green (#13875a) with a three-button placket, ribbed collar and sleeve cuffs with a thin white tipping stripe, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 35. KAMP POLO TİŞÖRT BEYAZ

- **Dosya adı:** `kamp-polo-tisort-beyaz` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/kamp-polo-tisort-beyaz.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `kamp-polo-tisort-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour white, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Pique polo shirt in white with a three-button placket, ribbed collar and sleeve cuffs with a thin kelly green tipping stripe, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 36. KAMP POLO TİŞÖRT SİYAH

- **Dosya adı:** `kamp-polo-tisort-siyah` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/kamp-polo-tisort-siyah.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `kamp-polo-tisort-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour black, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Pique polo shirt in black with a three-button placket, ribbed collar and sleeve cuffs with a thin kelly green tipping stripe, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 37. SEREMONİ CEKETİ SİYAH

- **Dosya adı:** `seremoni-ceketi-siyah` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/seremoni-ceketi-siyah.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)

```text
Pre-match anthem ceremony jacket in black, full zip, stand-up collar, smooth slightly glossy woven fabric, thin kelly green stripe down each sleeve, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 38. SEREMONİ CEKETİ YEŞİL

- **Dosya adı:** `seremoni-ceketi-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/seremoni-ceketi-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `seremoni-ceketi-siyah` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour kelly green (#13875a), details white.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Pre-match anthem ceremony jacket in kelly green (#13875a), full zip, stand-up collar, smooth slightly glossy woven fabric, thin white stripe down each sleeve, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 39. SEREMONİ CEKETİ ANTRASİT

- **Dosya adı:** `seremoni-ceketi-antrasit` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/seremoni-ceketi-antrasit.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `seremoni-ceketi-siyah` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour anthracite dark charcoal grey, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Pre-match anthem ceremony jacket in anthracite dark charcoal grey, full zip, stand-up collar, smooth slightly glossy woven fabric, thin kelly green stripe down each sleeve, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 40. KAPÜŞONLU SWEATSHİRT YEŞİL

- **Dosya adı:** `kapusonlu-sweatshirt-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/kapusonlu-sweatshirt-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)

```text
Pullover hoodie in kelly green (#13875a) with a short quarter zip at the neck, kangaroo pocket, white contrast side panels, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 41. KAPÜŞONLU SWEATSHİRT GRİ MELANJ

- **Dosya adı:** `kapusonlu-sweatshirt-gri-melanj` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/kapusonlu-sweatshirt-gri-melanj.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `kapusonlu-sweatshirt-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour heather grey melange, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Pullover hoodie in heather grey melange with a short quarter zip at the neck, kangaroo pocket, kelly green contrast side panels, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 42. İç Saha Forması — ön

- **Dosya adı:** `ic-saha-on` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Formanı Kişiselleştir sayfası (ön görünüm) → `public/img/forma/ic-saha-on.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)

```text
Front view of a short-sleeve home match jersey in kelly green (#13875a) with a subtle tonal wavy pattern, white V-neck collar and white sleeve cuffs, small eagle badge on the left chest. Photorealistic 3D ghost-mannequin render of a football jersey, perfectly centred, on a pure black background (#000000), soft frontal studio light, crisp fabric texture, short sleeves spread naturally, the jersey fills about 80% of the frame height. The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Only a small eagle badge on the left chest (front only). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 43. İç Saha Forması — arka

- **Dosya adı:** `ic-saha-arka` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Formanı Kişiselleştir sayfası (isim ve numara bu görselin üstüne yazılır) → `public/img/forma/ic-saha-arka.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `ic-saha-on` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Show the exact same jersey from the back, same lighting, same black background. The back must be completely plain: no name, no number, no emblem.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Back view of the same short-sleeve home match jersey in kelly green (#13875a) with a subtle tonal wavy pattern, white V-neck collar and white sleeve cuffs. The back is completely plain: no name, no number, no emblem (the website prints the name and number on top). Photorealistic 3D ghost-mannequin render of a football jersey, perfectly centred, on a pure black background (#000000), soft frontal studio light, crisp fabric texture, short sleeves spread naturally, the jersey fills about 80% of the frame height. The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Only a small eagle badge on the left chest (front only). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 44. Deplasman Forması — ön

- **Dosya adı:** `deplasman-on` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Formanı Kişiselleştir sayfası (ön görünüm) → `public/img/forma/deplasman-on.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)

```text
Front view of a short-sleeve away match jersey in white with thin vertical kelly green pinstripes, kelly green V-neck collar and kelly green sleeve cuffs, small eagle badge on the left chest. Photorealistic 3D ghost-mannequin render of a football jersey, perfectly centred, on a pure black background (#000000), soft frontal studio light, crisp fabric texture, short sleeves spread naturally, the jersey fills about 80% of the frame height. The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Only a small eagle badge on the left chest (front only). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 45. Deplasman Forması — arka

- **Dosya adı:** `deplasman-arka` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Formanı Kişiselleştir sayfası (isim ve numara bu görselin üstüne yazılır) → `public/img/forma/deplasman-arka.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `deplasman-on` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Show the exact same jersey from the back, same lighting, same black background. The back must be completely plain: no name, no number, no emblem.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Back view of the same short-sleeve away match jersey in white with thin vertical kelly green pinstripes, kelly green V-neck collar and kelly green sleeve cuffs. The back is completely plain: no name, no number, no emblem (the website prints the name and number on top). Photorealistic 3D ghost-mannequin render of a football jersey, perfectly centred, on a pure black background (#000000), soft frontal studio light, crisp fabric texture, short sleeves spread naturally, the jersey fills about 80% of the frame height. The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Only a small eagle badge on the left chest (front only). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 46. Üçüncü Forma — ön

- **Dosya adı:** `ucuncu-forma-on` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Formanı Kişiselleştir sayfası (ön görünüm) → `public/img/forma/ucuncu-forma-on.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)

```text
Front view of a short-sleeve third kit jersey with bold vertical kelly green and white stripes of equal width, solid green polo collar with a short button placket, small eagle badge on the left chest. Photorealistic 3D ghost-mannequin render of a football jersey, perfectly centred, on a pure black background (#000000), soft frontal studio light, crisp fabric texture, short sleeves spread naturally, the jersey fills about 80% of the frame height. The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Only a small eagle badge on the left chest (front only). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 47. Üçüncü Forma — arka

- **Dosya adı:** `ucuncu-forma-arka` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Formanı Kişiselleştir sayfası (isim ve numara bu görselin üstüne yazılır) → `public/img/forma/ucuncu-forma-arka.webp` (900×1200)
- **Üretirken seçilecek oran:** 1024×1536 (dikey)
- **Kısa yol (önerilen):** önce `ucuncu-forma-on` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Show the exact same jersey from the back, same lighting, same black background. The back must be completely plain: no name, no number, no emblem.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Back view of the same short-sleeve third kit jersey with bold vertical kelly green and white stripes of equal width, solid green polo collar with a short button placket. The back is completely plain: no name, no number, no emblem (the website prints the name and number on top). Photorealistic 3D ghost-mannequin render of a football jersey, perfectly centred, on a pure black background (#000000), soft frontal studio light, crisp fabric texture, short sleeves spread naturally, the jersey fills about 80% of the frame height. The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Only a small eagle badge on the left chest (front only). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 48. Ana sayfa üst görsel

- **Dosya adı:** `hero` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ana sayfa en üst (1440×800, solda "KONYA STORE" yazısı) → `public/img/banner/hero.webp` (1920×1080)
- **Üretirken seçilecek oran:** 1536×1024 (yatay)

```text
Wide cinematic shot of a large modern football stadium at night under bright floodlights, stands full of fans holding up green and white scarves, green smoke from flares drifting over the crowd, the pitch slightly blurred in the foreground. The left 40% of the image is darker and calm because large white text is placed there. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

---

## 2. bölüm — Gemini (106 görsel, 6'sı isteğe bağlı)

### 49. ARMA BASKILI SWEATSHİRT YEŞİL

- **Dosya adı:** `arma-baskili-sweatshirt-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/arma-baskili-sweatshirt-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Crew neck sweatshirt in kelly green (#13875a) with one large printed white double-headed eagle with spread wings (no badge ring, no letters) in the centre of the chest, like a vintage college print, ribbed cuffs and hem. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 50. ARMA BASKILI SWEATSHİRT GRİ MELANJ

- **Dosya adı:** `arma-baskili-sweatshirt-gri-melanj` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/arma-baskili-sweatshirt-gri-melanj.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `arma-baskili-sweatshirt-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour heather grey melange, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Crew neck sweatshirt in heather grey melange with one large printed kelly green double-headed eagle with spread wings (no badge ring, no letters) in the centre of the chest, like a vintage college print, ribbed cuffs and hem. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 51. PAMUKLU TİŞÖRT YEŞİL

- **Dosya adı:** `pamuklu-tisort-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/pamuklu-tisort-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Relaxed-fit cotton crew neck t-shirt in kelly green (#13875a) with a bold graffiti-style abstract brush-stroke graphic across the chest in white (shapes only, no letters). Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 52. PAMUKLU TİŞÖRT BEYAZ

- **Dosya adı:** `pamuklu-tisort-beyaz` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/pamuklu-tisort-beyaz.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `pamuklu-tisort-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour white, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Relaxed-fit cotton crew neck t-shirt in white with a bold graffiti-style abstract brush-stroke graphic across the chest in kelly green (shapes only, no letters). Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 53. PAMUKLU TİŞÖRT SİYAH

- **Dosya adı:** `pamuklu-tisort-siyah` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/pamuklu-tisort-siyah.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `pamuklu-tisort-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour black, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Relaxed-fit cotton crew neck t-shirt in black with a bold graffiti-style abstract brush-stroke graphic across the chest in kelly green (shapes only, no letters). Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 54. POLO YAKA TİŞÖRT YEŞİL

- **Dosya adı:** `polo-yaka-tisort-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/polo-yaka-tisort-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Classic cotton polo shirt in kelly green (#13875a) with white collar tipping and white sleeve cuff stripes, small embroidered eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 55. POLO YAKA TİŞÖRT BEYAZ

- **Dosya adı:** `polo-yaka-tisort-beyaz` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/polo-yaka-tisort-beyaz.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `polo-yaka-tisort-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour white, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Classic cotton polo shirt in white with kelly green collar tipping and kelly green sleeve cuff stripes, small embroidered eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 56. POLO YAKA TİŞÖRT SİYAH

- **Dosya adı:** `polo-yaka-tisort-siyah` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/polo-yaka-tisort-siyah.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `polo-yaka-tisort-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour black, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Classic cotton polo shirt in black with kelly green collar tipping and kelly green sleeve cuff stripes, small embroidered eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 57. ŞİŞME MONT SİYAH

- **Dosya adı:** `sisme-mont-siyah` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/sisme-mont-siyah.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Hooded quilted puffer jacket in black, horizontal quilting, full zip with storm flap, two large flap pockets, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 58. ŞİŞME MONT YEŞİL

- **Dosya adı:** `sisme-mont-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/sisme-mont-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `sisme-mont-siyah` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour kelly green (#13875a), details white.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Hooded quilted puffer jacket in kelly green (#13875a), horizontal quilting, full zip with storm flap, two large flap pockets, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 59. ŞİŞME MONT ANTRASİT

- **Dosya adı:** `sisme-mont-antrasit` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/sisme-mont-antrasit.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `sisme-mont-siyah` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour anthracite dark charcoal grey, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Hooded quilted puffer jacket in anthracite dark charcoal grey, horizontal quilting, full zip with storm flap, two large flap pockets, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 60. YAĞMURLUK SİYAH

- **Dosya adı:** `yagmurluk-siyah` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/yagmurluk-siyah.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Lightweight hooded rain jacket in black made of smooth water-repellent nylon, kelly green shoulder panels, full zip, elastic cuffs. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 61. YAĞMURLUK YEŞİL

- **Dosya adı:** `yagmurluk-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/yagmurluk-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `yagmurluk-siyah` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour kelly green (#13875a), details white.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Lightweight hooded rain jacket in kelly green (#13875a) made of smooth water-repellent nylon, white shoulder panels, full zip, elastic cuffs. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 62. YAĞMURLUK ANTRASİT

- **Dosya adı:** `yagmurluk-antrasit` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/yagmurluk-antrasit.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `yagmurluk-siyah` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour anthracite dark charcoal grey, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Lightweight hooded rain jacket in anthracite dark charcoal grey made of smooth water-repellent nylon, kelly green shoulder panels, full zip, elastic cuffs. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 63. ŞİŞME YELEK SİYAH

- **Dosya adı:** `sisme-yelek-siyah` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/sisme-yelek-siyah.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Quilted puffer vest (sleeveless gilet) in black, stand-up collar, full zip, two chest flap pockets, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 64. ŞİŞME YELEK YEŞİL

- **Dosya adı:** `sisme-yelek-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/sisme-yelek-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `sisme-yelek-siyah` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour kelly green (#13875a), details white.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Quilted puffer vest (sleeveless gilet) in kelly green (#13875a), stand-up collar, full zip, two chest flap pockets, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 65. ŞİŞME YELEK ANTRASİT

- **Dosya adı:** `sisme-yelek-antrasit` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/sisme-yelek-antrasit.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `sisme-yelek-siyah` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour anthracite dark charcoal grey, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Quilted puffer vest (sleeveless gilet) in anthracite dark charcoal grey, stand-up collar, full zip, two chest flap pockets, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 66. POLAR CEKET SİYAH

- **Dosya adı:** `polar-ceket-siyah` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/polar-ceket-siyah.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Soft fleece half-zip pullover in black, stand-up collar, kelly green zip and kelly green zip-garage, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 67. POLAR CEKET YEŞİL

- **Dosya adı:** `polar-ceket-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/polar-ceket-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `polar-ceket-siyah` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour kelly green (#13875a), details white.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Soft fleece half-zip pullover in kelly green (#13875a), stand-up collar, white zip and white zip-garage, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 68. POLAR CEKET ANTRASİT

- **Dosya adı:** `polar-ceket-antrasit` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/polar-ceket-antrasit.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `polar-ceket-siyah` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour anthracite dark charcoal grey, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Soft fleece half-zip pullover in anthracite dark charcoal grey, stand-up collar, kelly green zip and kelly green zip-garage, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 69. EŞOFMAN TAKIMI SİYAH

- **Dosya adı:** `esofman-takimi-siyah` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/esofman-takimi-siyah.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Two-piece tracksuit set in black with kelly green piping: zip-up jacket on the upper half and the matching jogger pants on the lower half of the frame, both ghost-mannequin, neatly aligned. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 70. EŞOFMAN TAKIMI YEŞİL

- **Dosya adı:** `esofman-takimi-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/esofman-takimi-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `esofman-takimi-siyah` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour kelly green (#13875a), details white.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Two-piece tracksuit set in kelly green (#13875a) with white piping: zip-up jacket on the upper half and the matching jogger pants on the lower half of the frame, both ghost-mannequin, neatly aligned. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 71. EŞOFMAN TAKIMI ANTRASİT

- **Dosya adı:** `esofman-takimi-antrasit` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/esofman-takimi-antrasit.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `esofman-takimi-siyah` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour anthracite dark charcoal grey, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Two-piece tracksuit set in anthracite dark charcoal grey with kelly green piping: zip-up jacket on the upper half and the matching jogger pants on the lower half of the frame, both ghost-mannequin, neatly aligned. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 72. KAPRİ SİYAH

- **Dosya adı:** `kapri-siyah` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/kapri-siyah.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Below-knee capri shorts in black, drawcord waist, two side pockets, small woven tab label on the hem. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 73. KAPRİ YEŞİL

- **Dosya adı:** `kapri-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/kapri-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `kapri-siyah` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour kelly green (#13875a), details white.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Below-knee capri shorts in kelly green (#13875a), drawcord waist, two side pockets, small woven tab label on the hem. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 74. KADIN SWEATSHİRT YEŞİL

- **Dosya adı:** `kadin-sweatshirt-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/kadin-sweatshirt-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Women's cropped crew neck sweatshirt in kelly green (#13875a), soft brushed fabric, ribbed hem, fitted female cut, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 75. KADIN SWEATSHİRT GRİ MELANJ

- **Dosya adı:** `kadin-sweatshirt-gri-melanj` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/kadin-sweatshirt-gri-melanj.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `kadin-sweatshirt-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour heather grey melange, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Women's cropped crew neck sweatshirt in heather grey melange, soft brushed fabric, ribbed hem, fitted female cut, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 76. KADIN TİŞÖRT YEŞİL

- **Dosya adı:** `kadin-tisort-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/kadin-tisort-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Women's fitted cotton t-shirt in kelly green (#13875a), female cut, with a graffiti-style abstract brush-stroke graphic across the chest in white (shapes only, no letters). Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 77. KADIN TİŞÖRT BEYAZ

- **Dosya adı:** `kadin-tisort-beyaz` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/kadin-tisort-beyaz.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `kadin-tisort-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour white, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Women's fitted cotton t-shirt in white, female cut, with a graffiti-style abstract brush-stroke graphic across the chest in kelly green (shapes only, no letters). Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 78. KADIN TİŞÖRT SİYAH

- **Dosya adı:** `kadin-tisort-siyah` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/kadin-tisort-siyah.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `kadin-tisort-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour black, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Women's fitted cotton t-shirt in black, female cut, with a graffiti-style abstract brush-stroke graphic across the chest in kelly green (shapes only, no letters). Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 79. ÇOCUK FORMASI YEŞİL

- **Dosya adı:** `cocuk-formasi-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/cocuk-formasi-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Kids' size short-sleeve home match jersey in kelly green (#13875a) with a subtle tonal wavy pattern, white V-neck collar and white sleeve cuffs, small eagle badge on the left chest, child proportions. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 80. ÇOCUK FORMASI YEŞİL — arka

- **Dosya adı:** `cocuk-formasi-yesil-2` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün sayfası galerisinin 2. görseli (arka görünüm) → `public/img/urunler/cocuk-formasi-yesil-2.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `cocuk-formasi-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Show this exact same jersey from the back: same colours, same pattern, same lighting, same white background and framing. The back must be completely plain: no name, no number, no emblem, no text.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Back view of a kids' size short-sleeve home match jersey in kelly green (#13875a) with a subtle tonal wavy pattern, white V-neck collar and white sleeve cuffs, child proportions. The back is completely plain: no name, no number, no emblem. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, back view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 81. ÇOCUK FORMASI BEYAZ

- **Dosya adı:** `cocuk-formasi-beyaz` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/cocuk-formasi-beyaz.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `cocuk-formasi-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour white, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Kids' size short-sleeve home match jersey in white with a subtle tonal wavy pattern, kelly green V-neck collar and kelly green sleeve cuffs, small eagle badge on the left chest, child proportions. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 82. ÇOCUK FORMASI BEYAZ — arka

- **Dosya adı:** `cocuk-formasi-beyaz-2` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün sayfası galerisinin 2. görseli (arka görünüm) → `public/img/urunler/cocuk-formasi-beyaz-2.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `cocuk-formasi-beyaz` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Show this exact same jersey from the back: same colours, same pattern, same lighting, same white background and framing. The back must be completely plain: no name, no number, no emblem, no text.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Back view of a kids' size short-sleeve home match jersey in white with a subtle tonal wavy pattern, kelly green V-neck collar and kelly green sleeve cuffs, child proportions. The back is completely plain: no name, no number, no emblem. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, back view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 83. ÇOCUK TİŞÖRT YEŞİL

- **Dosya adı:** `cocuk-tisort-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/cocuk-tisort-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Kids' cotton t-shirt in kelly green (#13875a) with a playful printed cartoon football graphic in white (no letters). Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 84. ÇOCUK TİŞÖRT BEYAZ

- **Dosya adı:** `cocuk-tisort-beyaz` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/cocuk-tisort-beyaz.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `cocuk-tisort-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour white, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Kids' cotton t-shirt in white with a playful printed cartoon football graphic in kelly green (no letters). Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 85. ÇOCUK TİŞÖRT SİYAH

- **Dosya adı:** `cocuk-tisort-siyah` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/cocuk-tisort-siyah.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `cocuk-tisort-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour black, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Kids' cotton t-shirt in black with a playful printed cartoon football graphic in kelly green (no letters). Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 86. ÇOCUK SWEATSHİRT YEŞİL

- **Dosya adı:** `cocuk-sweatshirt-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/cocuk-sweatshirt-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Kids' hoodie in kelly green (#13875a) with soft lining, kangaroo pocket, white drawcords, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 87. ÇOCUK SWEATSHİRT GRİ MELANJ

- **Dosya adı:** `cocuk-sweatshirt-gri-melanj` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/cocuk-sweatshirt-gri-melanj.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `cocuk-sweatshirt-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour heather grey melange, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Kids' hoodie in heather grey melange with soft lining, kangaroo pocket, kelly green drawcords, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 88. ÇOCUK EŞOFMAN TAKIMI SİYAH

- **Dosya adı:** `cocuk-esofman-takimi-siyah` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/cocuk-esofman-takimi-siyah.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Kids' two-piece tracksuit set in black with kelly green side stripes: zip jacket on the upper half and jogger pants on the lower half of the frame, neatly aligned. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 89. ÇOCUK EŞOFMAN TAKIMI YEŞİL

- **Dosya adı:** `cocuk-esofman-takimi-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/cocuk-esofman-takimi-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `cocuk-esofman-takimi-siyah` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour kelly green (#13875a), details white.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Kids' two-piece tracksuit set in kelly green (#13875a) with white side stripes: zip jacket on the upper half and jogger pants on the lower half of the frame, neatly aligned. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 90. ÇOCUK EŞOFMAN TAKIMI ANTRASİT

- **Dosya adı:** `cocuk-esofman-takimi-antrasit` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/cocuk-esofman-takimi-antrasit.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `cocuk-esofman-takimi-siyah` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour anthracite dark charcoal grey, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Kids' two-piece tracksuit set in anthracite dark charcoal grey with kelly green side stripes: zip jacket on the upper half and jogger pants on the lower half of the frame, neatly aligned. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 91. ÇOCUK MONT SİYAH

- **Dosya adı:** `cocuk-mont-siyah` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/cocuk-mont-siyah.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Kids' padded hooded winter coat in black, full zip with snap placket, kelly green ribbed cuffs and hem, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 92. ÇOCUK MONT YEŞİL

- **Dosya adı:** `cocuk-mont-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/cocuk-mont-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `cocuk-mont-siyah` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour kelly green (#13875a), details white.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Kids' padded hooded winter coat in kelly green (#13875a), full zip with snap placket, white ribbed cuffs and hem, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 93. ÇOCUK MONT ANTRASİT

- **Dosya adı:** `cocuk-mont-antrasit` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/cocuk-mont-antrasit.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `cocuk-mont-siyah` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour anthracite dark charcoal grey, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Kids' padded hooded winter coat in anthracite dark charcoal grey, full zip with snap placket, kelly green ribbed cuffs and hem, small eagle badge on the left chest. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 94. BEBEK TULUM YEŞİL

- **Dosya adı:** `bebek-tulum-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/bebek-tulum-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Baby long-sleeve romper with legs in kelly green (#13875a), snap buttons down the front, small eagle badge on the chest, laid flat. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 95. BEBEK TULUM BEYAZ

- **Dosya adı:** `bebek-tulum-beyaz` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/bebek-tulum-beyaz.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `bebek-tulum-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour white, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Baby long-sleeve romper with legs in white, snap buttons down the front, small eagle badge on the chest, laid flat. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 96. BEBEK BODY SETİ YEŞİL

- **Dosya adı:** `bebek-body-seti-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/bebek-body-seti-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Set of three short-sleeve baby bodysuits fanned out flat: one in kelly green (#13875a), one in white, one with kelly green (#13875a) and white stripes, small eagle badge on each. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 97. BEBEK BODY SETİ BEYAZ

- **Dosya adı:** `bebek-body-seti-beyaz` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/bebek-body-seti-beyaz.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `bebek-body-seti-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour white, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Set of three short-sleeve baby bodysuits fanned out flat: one in white, one in kelly green, one with white and kelly green stripes, small eagle badge on each. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 98. HASTANE ÇIKIŞI SETİ YEŞİL

- **Dosya adı:** `hastane-cikisi-seti-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/hastane-cikisi-seti-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Seven-piece newborn going-home set laid flat and neatly arranged: hat, mittens, jacket, pants, bodysuit, bib and a small blanket, all in kelly green (#13875a) with a scattered tiny white star pattern. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 99. HASTANE ÇIKIŞI SETİ BEYAZ

- **Dosya adı:** `hastane-cikisi-seti-beyaz` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/hastane-cikisi-seti-beyaz.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `hastane-cikisi-seti-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour white, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Seven-piece newborn going-home set laid flat and neatly arranged: hat, mittens, jacket, pants, bodysuit, bib and a small blanket, all in white with a scattered tiny kelly green star pattern. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 100. BEBEK BATTANİYESİ YEŞİL

- **Dosya adı:** `bebek-battaniyesi-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/bebek-battaniyesi-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Soft double-layer baby blanket with a large kelly green (#13875a) and white checkerboard pattern, neatly folded with one corner turned, small eagle badge on the corner. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 101. BEBEK BATTANİYESİ BEYAZ

- **Dosya adı:** `bebek-battaniyesi-beyaz` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/bebek-battaniyesi-beyaz.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `bebek-battaniyesi-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour white, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Soft double-layer baby blanket with a large white and kelly green checkerboard pattern, neatly folded with one corner turned, small eagle badge on the corner. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 102. TEK KİŞİLİK NEVRESİM TAKIMI YEŞİL

- **Dosya adı:** `tek-kisilik-nevresim-takimi-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/tek-kisilik-nevresim-takimi-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Single duvet cover set seen from above: duvet cover in kelly green (#13875a) with three bold diagonal white stripes and a large eagle badge, matching pillowcase at the top. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 103. TEK KİŞİLİK NEVRESİM TAKIMI BEYAZ

- **Dosya adı:** `tek-kisilik-nevresim-takimi-beyaz` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/tek-kisilik-nevresim-takimi-beyaz.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `tek-kisilik-nevresim-takimi-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour white, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Single duvet cover set seen from above: duvet cover in white with three bold diagonal kelly green stripes and a large eagle badge, matching pillowcase at the top. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 104. LOGOLU KUPA YEŞİL

- **Dosya adı:** `logolu-kupa-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/logolu-kupa-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Ceramic coffee mug in kelly green (#13875a) with a printed eagle badge, handle on the right. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 105. LOGOLU KUPA BEYAZ

- **Dosya adı:** `logolu-kupa-beyaz` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/logolu-kupa-beyaz.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `logolu-kupa-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour white, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Ceramic coffee mug in white with a printed eagle badge, handle on the right. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 106. TERMOS BARDAK YEŞİL

- **Dosya adı:** `termos-bardak-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/termos-bardak-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Double-wall stainless steel travel tumbler with a lid, matte kelly green (#13875a) finish, small eagle badge. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 107. TERMOS BARDAK BEYAZ

- **Dosya adı:** `termos-bardak-beyaz` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/termos-bardak-beyaz.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `termos-bardak-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour white, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Double-wall stainless steel travel tumbler with a lid, matte white finish, small eagle badge. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 108. ŞEMSİYE YEŞİL

- **Dosya adı:** `semsiye-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/semsiye-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Open automatic umbrella in kelly green (#13875a) with one white panel and a small eagle badge, curved wooden handle, seen slightly from below. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 109. KALEMLİK YEŞİL

- **Dosya adı:** `kalemlik-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/kalemlik-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Round metal desk pen holder cup in kelly green (#13875a) with a white vertical stripe band and small eagle badge, a few pens inside. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 110. KALEMLİK BEYAZ

- **Dosya adı:** `kalemlik-beyaz` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/kalemlik-beyaz.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `kalemlik-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour white, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Round metal desk pen holder cup in white with a kelly green vertical stripe band and small eagle badge, a few pens inside. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 111. DUVAR SAATİ YEŞİL

- **Dosya adı:** `duvar-saati-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/duvar-saati-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Round wall clock with a kelly green (#13875a) face and white rim, simple tick marks without numbers, eagle badge in the centre, black hands. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 112. DUVAR SAATİ BEYAZ

- **Dosya adı:** `duvar-saati-beyaz` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/duvar-saati-beyaz.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `duvar-saati-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour white, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Round wall clock with a white face and kelly green rim, simple tick marks without numbers, eagle badge in the centre, black hands. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 113. OTO KOKUSU YEŞİL

- **Dosya adı:** `oto-kokusu-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/oto-kokusu-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Flat cardboard car air freshener shaped like a small football jersey in kelly green (#13875a) with white collar, hanging from a thin elastic string. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 114. ÇAKMAK YEŞİL

- **Dosya adı:** `cakmak-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/cakmak-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Refillable lighter standing upright with kelly green (#13875a) and white vertical stripes and a small eagle badge, black cap. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 115. TARAFTAR ATKISI YEŞİL

- **Dosya adı:** `taraftar-atkisi-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/taraftar-atkisi-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Knitted fan scarf in kelly green (#13875a) with white border stripes and short fringed ends, laid diagonally across the frame, small eagle badge at one end. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 116. TARAFTAR ATKISI BEYAZ

- **Dosya adı:** `taraftar-atkisi-beyaz` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/taraftar-atkisi-beyaz.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `taraftar-atkisi-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour white, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Knitted fan scarf in white with kelly green border stripes and short fringed ends, laid diagonally across the frame, small eagle badge at one end. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 117. ÇUBUKLU ŞAL YEŞİL

- **Dosya adı:** `cubuklu-sal-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/cubuklu-sal-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Silky fan shawl with vertical kelly green (#13875a) and white stripes and fringed ends, folded and loosely draped. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 118. ÇUBUKLU ŞAL BEYAZ

- **Dosya adı:** `cubuklu-sal-beyaz` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/cubuklu-sal-beyaz.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4
- **Kısa yol (önerilen):** önce `cubuklu-sal-yesil` görselini üret, aynı sohbette o görseli seçip şunu yaz:

```text
Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour white, details kelly green.
```

  Düzenleme işe yaramazsa tam prompt:

```text
Silky fan shawl with vertical white and kelly green stripes and fringed ends, folded and loosely draped. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 119. BERE YEŞİL

- **Dosya adı:** `bere-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/bere-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Knitted cuffed beanie with horizontal kelly green (#13875a) and white stripes and a pom-pom on top, small woven green label on the cuff. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 120. ŞAPKA YEŞİL

- **Dosya adı:** `sapka-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/sapka-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Baseball cap in kelly green (#13875a) with curved brim, embroidered eagle badge on the front panel, three-quarter view. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 121. CÜZDAN YEŞİL

- **Dosya adı:** `cuzdan-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/cuzdan-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Faux leather bifold wallet in kelly green (#13875a), slightly open to show card slots, small embossed eagle badge. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 122. ANAHTARLIK YEŞİL

- **Dosya adı:** `anahtarlik-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/anahtarlik-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Metal keyring with a round enamel pendant showing the eagle badge, silver ring. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 123. KALECİ ELDİVENİ YEŞİL

- **Dosya adı:** `kaleci-eldiveni-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/kaleci-eldiveni-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Pair of goalkeeper gloves in kelly green (#13875a) with white latex palms and a wrist strap, one glove front and one back. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 124. PELUŞ OYUNCAK YEŞİL

- **Dosya adı:** `pelus-oyuncak-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/pelus-oyuncak-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Soft plush teddy bear sitting, wearing a tiny kelly green (#13875a) football jersey with white collar. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 125. SIRT ÇANTASI YEŞİL

- **Dosya adı:** `sirt-cantasi-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/sirt-cantasi-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Backpack in kelly green (#13875a) with a wide white vertical stripe on the front, front zip pocket, padded straps, small eagle badge. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 126. TARAFTAR BAYRAĞI YEŞİL

- **Dosya adı:** `taraftar-bayragi-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/taraftar-bayragi-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Rectangular fan flag, upper half white and lower half kelly green (#13875a) (two horizontal bands), large eagle badge in the centre, hanging flat with slight fabric waves. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 127. FUTBOL TOPU YEŞİL

- **Dosya adı:** `futbol-topu-yesil` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet → `public/img/urunler/futbol-topu-yesil.webp` (900×1200)
- **Üretirken seçilecek oran:** 3:4

```text
Size 5 stitched football with kelly green (#13875a) and white panels and a small eagle badge on one panel. Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style (one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. Wherever a badge appears use only this eagle badge. No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.
```

### 128. Kategori kutusu — Erkek

- **Dosya adı:** `kategori-erkek` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ana sayfa 3'lü kategori kutusu (kare, sol altta "ERKEK" yazısı) → `public/img/banner/kategori-erkek.webp` (1080×1080)
- **Üretirken seçilecek oran:** 1:1

```text
Three young adult male models posing inside an empty football stadium with green seats: one standing in a grey tracksuit, one leaning in a black track jacket, one crouching in the front in a green zip track top. Fashion campaign look, soft daylight. The bottom-left corner is slightly darker and calm for a title. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 129. Kategori kutusu — Kadın

- **Dosya adı:** `kategori-kadin` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ana sayfa 3'lü kategori kutusu (kare, sol altta "KADIN" yazısı) → `public/img/banner/kategori-kadin.webp` (1080×1080)
- **Üretirken seçilecek oran:** 1:1

```text
A young adult female model standing on the pitch of an empty football stadium at sunset, wearing a green football jersey with white side panels and black shorts, hands relaxed, hair in a bun, warm golden light, stands softly blurred behind her. The bottom-left corner is calm for a title. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 130. Kategori kutusu — Çocuk & Bebek

- **Dosya adı:** `kategori-cocuk` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ana sayfa 3'lü kategori kutusu (kare, sol altta "ÇOCUK & BEBEK" yazısı) → `public/img/banner/kategori-cocuk.webp` (1080×1080)
- **Üretirken seçilecek oran:** 1:1

```text
A smiling boy of about nine with curly hair sitting relaxed on the floor of a seamless dark green studio, wearing a green long-sleeve football top, black joggers and grey sneakers. Solid dark green background, soft studio light. The bottom-left corner is calm for a title. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 131. Slider — Ev tekstili

- **Dosya adı:** `slider-nevresim` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ana sayfa geniş slider (1440×800, sol altta başlık) → `public/img/banner/slider-nevresim.webp` (1920×830)
- **Üretirken seçilecek oran:** 21:9

```text
Bright minimalist white bedroom with a large window on the left, a single bed on the right covered with a white duvet cover with bold green diagonal stripes and a matching pillow, green framed wall art above the bed (abstract, no letters), a small green plant and a white bedside table. The left half of the image is a calm light wall for a title. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 132. Slider — Seremoni ceketi

- **Dosya adı:** `slider-seremoni` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ana sayfa geniş slider (1440×800, sol altta başlık) → `public/img/banner/slider-seremoni.webp` (1920×830)
- **Üretirken seçilecek oran:** 21:9

```text
A young adult male model with arms crossed standing on the right third of the frame, wearing a green full-zip ceremony jacket with a small eagle badge, in front of a dark green abstract background with soft glowing curved light shapes. The left half is darker and calm for a title. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 133. Slider — Kış koleksiyonu

- **Dosya adı:** `slider-kis` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ana sayfa geniş slider (1440×800, sol altta başlık) → `public/img/banner/slider-kis.webp` (1920×830)
- **Üretirken seçilecek oran:** 21:9

```text
Two young adult male models on a green studio background with large blurred darker green shapes: one on the left in a black quilted puffer vest over a grey hoodie, one on the right in a black varsity jacket with white sleeves. Calm space in the centre-left for a title. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 134. Kapanış bandı — Kenetlenme zamanı

- **Dosya adı:** `kenetlenme` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ana sayfa en alt koyu bant (beyaz yazıların arkası) → `public/img/banner/kenetlenme.webp` (1920×500)
- **Üretirken seçilecek oran:** 21:9

```text
Very dark night street scene of football fans celebrating around an open-top bus decorated with green and white flags, green flares and smoke rising into the night sky, crowd in silhouette. Overall very dark and low contrast because white text is placed on top, centred composition. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 135. Açılış popup'ı — 1 alana 1 bedava

- **Dosya adı:** `popup-1-alana-1-bedava` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Siteye girişte açılan kampanya penceresi (4:5) → `public/img/banner/popup-1-alana-1-bedava.webp` (1080×1350)
- **Üretirken seçilecek oran:** 4:5

```text
Dark luxury showroom with three illuminated glass display cases on a reflective black floor: left a black hoodie, centre a green and white football jersey, right a green zip jacket, each on a mannequin torso, spotlights from above. The upper third is dark and empty. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 136. Kampanya — İndirimli ürünler

- **Dosya adı:** `indirimli-urunler` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Kampanyalar sayfası kartı ve kampanya sayfası başlığı (geniş) → `public/img/kampanya/indirimli-urunler.webp` (1600×500)
- **Üretirken seçilecek oran:** 21:9

```text
Neatly folded stacks of green and white fan apparel (t-shirts, sweatshirts, a striped scarf) on a dark green surface, blank red price tags hanging from them, studio light, wide composition with the products in the centre. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 137. Kampanya — 1 alana 1 bedava

- **Dosya adı:** `1-alana-1-bedava` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Kampanyalar sayfası kartı ve kampanya sayfası başlığı (geniş) → `public/img/kampanya/1-alana-1-bedava.webp` (1600×500)
- **Üretirken seçilecek oran:** 21:9

```text
Two folded t-shirts side by side, one kelly green and one white, top-down view on a clean light grey surface, soft shadows, wide composition with plenty of calm space around them. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 138. Kampanya — Yeni sezon ön satış

- **Dosya adı:** `yeni-sezon` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Kampanyalar sayfası kartı ve kampanya sayfası başlığı (geniş) → `public/img/kampanya/yeni-sezon.webp` (1600×500)
- **Üretirken seçilecek oran:** 21:9

```text
A kelly green football jersey with yellow-green collar trim hanging on a black hanger from a white football goal net, bright blue sky with soft white clouds behind, wide composition, jersey slightly right of centre. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 139. Kampanya — Kış koleksiyonu

- **Dosya adı:** `kis-koleksiyonu` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Kampanyalar sayfası kartı ve kampanya sayfası başlığı (geniş) → `public/img/kampanya/kis-koleksiyonu.webp` (1600×500)
- **Üretirken seçilecek oran:** 21:9

```text
Winter flat lay on a light grey surface: a black quilted puffer jacket, a green fleece half-zip, a green and white striped beanie and a knitted green scarf, arranged in a row, soft daylight, wide composition. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 140. Mağaza — Stadyum Store

- **Dosya adı:** `stadyum-store` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Mağazalarımız ve İletişim sayfası → `public/img/magaza/stadyum-store.webp` (1320×750)
- **Üretirken seçilecek oran:** 16:9

```text
Interior of a small football club fan shop: a wall of green metal rails with hanging green, white and black jerseys, sweatshirts and striped scarves, folded t-shirts on shelves, bright clean retail lighting. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 141. Mağaza — Sport Shop

- **Dosya adı:** `sport-shop` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Mağazalarımız sayfası → `public/img/magaza/sport-shop.webp` (1320×750)
- **Üretirken seçilecek oran:** 16:9

```text
Large modern sportswear store interior in a shopping mall: clothing racks with colourful t-shirts and jackets, wire baskets full of green and white footballs in the foreground, large green and white banners hanging from a dark ceiling (no letters). Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 142. Mağaza — Kent Plaza Store

- **Dosya adı:** `kent-plaza-store` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Mağazalarımız ve İletişim sayfası → `public/img/magaza/kent-plaza-store.webp` (1320×750)
- **Üretirken seçilecek oran:** 16:9

```text
Storefront of a football fan store inside a shopping mall: two glass shop windows with mannequins wearing green-and-white striped and black jerseys standing on green artificial grass with footballs, open entrance in the middle showing the bright store inside. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 143. Hakkımızda — Tribün

- **Dosya adı:** `tribun` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Hakkımızda 1. blok ("Tribünden ilham alıyor") → `public/img/hakkimizda/tribun.webp` (1335×1050)
- **Üretirken seçilecek oran:** 5:4

```text
Football fans in a stadium stand cheering together, many holding green and white knitted scarves above their heads, green and white flags, daylight, energetic but natural. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 144. Hakkımızda — Doğru kumaş

- **Dosya adı:** `forma-uretim` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Hakkımızda 2. blok ("Uzun ömürlü ürünler için doğru kumaş") → `public/img/hakkimizda/forma-uretim.webp` (1335×1050)
- **Üretirken seçilecek oran:** 5:4

```text
Textile workshop table in soft daylight: rolls of green and white technical jersey fabric, fabric swatches, scissors, a measuring tape and a finished green football jersey neatly folded. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 145. Hakkımızda — "+20 yıllık deneyim" kutusu

- **Dosya adı:** `istatistik-deneyim` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Hakkımızda istatistik ızgarası → `public/img/hakkimizda/istatistik-deneyim.webp` (890×644)
- **Üretirken seçilecek oran:** 4:3

```text
A cream-coloured hoodie with a small embossed tonal double-headed eagle badge lying on fresh green grass, a few dry autumn leaves around it, warm low sunlight, top-down view. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 146. Hakkımızda — "3 mağaza" kutusu

- **Dosya adı:** `istatistik-magaza` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Hakkımızda istatistik ızgarası → `public/img/hakkimizda/istatistik-magaza.webp` (890×644)
- **Üretirken seçilecek oran:** 4:3

```text
Low-angle close-up of a football pitch with sprinklers watering the grass, empty stadium with green and white seats in the background, bright daylight. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 147. Hakkımızda — "+2000 çeşit ürün" kutusu

- **Dosya adı:** `istatistik-urun` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Hakkımızda istatistik ızgarası → `public/img/hakkimizda/istatistik-urun.webp` (890×644)
- **Üretirken seçilecek oran:** 4:3

```text
A black sports duffel bag with a small green double-headed eagle badge standing on a wooden bench in a dark locker room, soft moody light from above, lots of dark negative space. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 148. Hakkımızda — "%100 memnuniyet" kutusu

- **Dosya adı:** `istatistik-memnuniyet` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Hakkımızda istatistik ızgarası → `public/img/hakkimizda/istatistik-memnuniyet.webp` (890×644)
- **Üretirken seçilecek oran:** 4:3

```text
Close-up of a red line-marking machine painting a fresh white line on green football grass, sunny day, shallow depth of field. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 149. Instagram 1 (isteğe bağlı)

- **Dosya adı:** `gonderi-1` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ana sayfa ve Hakkımızda Instagram şeridi → `public/img/instagram/gonderi-1.webp` (1080×1350)
- **Üretirken seçilecek oran:** 4:5

```text
A white and green football resting on stadium grass next to a green and white knitted scarf, soft evening light. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 150. Instagram 2 (isteğe bağlı)

- **Dosya adı:** `gonderi-2` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ana sayfa ve Hakkımızda Instagram şeridi → `public/img/instagram/gonderi-2.webp` (1080×1350)
- **Üretirken seçilecek oran:** 4:5

```text
Back-to-school still life: a black backpack with a wide green and white stripe and a matching pencil case on a light green background. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 151. Instagram 3 (isteğe bağlı)

- **Dosya adı:** `gonderi-3` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ana sayfa ve Hakkımızda Instagram şeridi → `public/img/instagram/gonderi-3.webp` (1080×1350)
- **Üretirken seçilecek oran:** 4:5

```text
A green and white striped scarf and a green baseball cap lying on stadium grass, top-down view, sunny day. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 152. Instagram 4 (isteğe bağlı)

- **Dosya adı:** `gonderi-4` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ana sayfa ve Hakkımızda Instagram şeridi → `public/img/instagram/gonderi-4.webp` (1080×1350)
- **Üretirken seçilecek oran:** 4:5

```text
A fan seen from behind in a stadium stand holding up a large green and white flag, floodlights, evening. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 153. Instagram 5 (isteğe bağlı)

- **Dosya adı:** `gonderi-5` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ana sayfa ve Hakkımızda Instagram şeridi → `public/img/instagram/gonderi-5.webp` (1080×1350)
- **Üretirken seçilecek oran:** 4:5

```text
A folded green football jersey in an open white gift box with green tissue paper on a wooden table. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```

### 154. Instagram 6 (isteğe bağlı)

- **Dosya adı:** `gonderi-6` (uzantı fark etmez: .png / .jpg / .webp)
- **Sitedeki yeri:** Ana sayfa ve Hakkımızda Instagram şeridi → `public/img/instagram/gonderi-6.webp` (1080×1350)
- **Üretirken seçilecek oran:** 4:5

```text
A newborn going-home set in white with tiny green stars laid out neatly on a soft white blanket, top-down view. Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.
```
