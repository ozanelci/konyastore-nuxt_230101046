/**
 * GORSEL-LISTESI.md üretir: sitenin ihtiyaç duyduğu her fotoğraf için dosya adı + yapay zekâ prompt'u.
 * Çalıştırma: npm run gorsel-listesi
 */
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { gorselListesi, STIL_FORMA, STIL_SAHNE, STIL_URUN, type Gorsel } from './gorseller/liste'

const liste = gorselListesi()
const adlar = new Set<string>()
for (const g of liste) {
  if (adlar.has(g.ad)) throw new Error(`Aynı dosya adı iki kez kullanılmış: ${g.ad}`)
  adlar.add(g.ad)
}

const gpt = liste.filter((g) => g.arac === 'GPT')
const gemini = liste.filter((g) => g.arac === 'Gemini')
const zorunlu = liste.filter((g) => !g.istege)

function kart(g: Gorsel, no: number): string {
  const satirlar = [
    `### ${no}. ${g.baslik}`,
    '',
    `- **Dosya adı:** \`${g.ad}\` (uzantı fark etmez: .png / .jpg / .webp)`,
    `- **Sitedeki yeri:** ${g.yer} → \`public/${g.hedef}\` (${g.genislik}×${g.yukseklik})`,
    `- **Üretirken seçilecek oran:** ${g.oran}`,
  ]
  if (g.varyant) {
    satirlar.push(
      `- **Kısa yol (önerilen):** önce \`${g.varyant.kaynak}\` görselini üret, aynı sohbette o görseli seçip şunu yaz:`,
      '',
      '```text',
      g.varyant.komut,
      '```',
      '',
      '  Düzenleme işe yaramazsa tam prompt:',
    )
  }
  satirlar.push('', '```text', g.prompt, '```', '')
  return satirlar.join('\n')
}

const md = `# Görsel listesi ve yapay zekâ prompt'ları

> Bu dosya \`npm run gorsel-listesi\` komutuyla \`scripts/gorseller/liste.ts\` dosyasından üretilir; elle düzenleme.

Sitede kullanılan bütün fotoğraflar bu listededir: **${zorunlu.length} zorunlu** + ${liste.length - zorunlu.length} isteğe bağlı görsel.
Kategori ikonları (yeşil çizgi ikonlar), arma ve yer tutucular projede SVG olarak hazırdır; onlar için görsel üretmen gerekmez.

| Bölüm | Araç | Görsel sayısı | İçerik |
| --- | --- | --- | --- |
| 1. bölüm | ChatGPT (GPT görsel) | ${gpt.length} | Maç formaları ön + arka ve yetişkin giyimin ilk kısmı (${gpt.filter((g) => g.hedef.startsWith('img/urunler/')).length}), Formanı Kişiselleştir ön/arka (6), ana sayfa üst görseli (1) |
| 2. bölüm | Gemini | ${gemini.filter((g) => !g.istege).length} (+${gemini.filter((g) => g.istege).length} isteğe bağlı) | Kalan giyim, çocuk-bebek, ev-ofis ve aksesuar ürünleri (${gemini.filter((g) => g.hedef.startsWith('img/urunler/')).length}), bannerlar (8), kampanyalar (4), mağazalar (3), Hakkımızda (6), Instagram (isteğe bağlı 6) |

**Neden 48 / 100?** Gemini'nin (Google AI Pro) görsel kotası ChatGPT Go'nunkinin kabaca 3-4 katı. OpenAI Go için sayı açıklamıyor; kullanıcılar günde çoğunlukla 20-30 görsel bildiriyor. Google artık sayı yazmıyor, Pro'nun ücretsiz planın 4 katı kullanım verdiğini ve kotanın 5 saatte bir dolduğunu söylüyor (önceki duyurusu Pro için günde 100'e kadardı). Bu oranla ChatGPT kısmı 2 günde, Gemini kısmı 1-2 günde biter. Bir araçta kota dolarsa sıradaki görsellere öbüründe devam edebilirsin; dosya adı aynı kaldığı sürece hangi araçla üretildiği önemli değil.

**Forma arka görünümleri:** Gerçek sitede ürün sayfasında birden çok fotoğraf var. 12 forma ürünü için ön görselin hemen ardından arka görünüm (\`...-2\`) geliyor; ön görseli ürettiğin sohbette "Kısa yol" komutunu yazman yeterli. Site bu dosyayı bulunca ürün sayfası galerisine kendiliğinden ekler.

## Neden böyle?

- Hocanın PDF'i (Bölüm 9 — Etik): *"Hedef sitenin logosu, ürün fotoğrafları ve metinleri doğrudan kopyalanmaz; yer tutucu görseller, lisanssız kullanımı serbest görseller veya yapay zekayla üretilmiş örnek görseller ve örnek ürün verileri kullanılır."* Bu yüzden eski projedeki gerçek fotoğraflar yeni projeye kopyalanmadı.
- Prompt'lar eski projedeki fotoğraflara bakılarak yazıldı: ürünler **beyaz fonda 3B görünmez manken** çekimi, Formanı Kişiselleştir görselleri **siyah fonda ön + arka**, bannerlar aynı sahneler (stadyumda modeller, yatak odası, seremoni ceketi, vitrin vb.). Hangi prompt'un eski projedeki hangi fotoğrafa göre yazıldığı \`scripts/gorseller/liste.ts\` içinde yorum satırı olarak not edildi.
- Gerçek kulüp arması, marka logosu, sponsor ve yazı **yok**: yerine yazısız sade yeşil kalkan amblemi isteniyor. Sitedeki yazılar (ERKEK, KONYA STORE, kampanya başlıkları) HTML olarak görselin üstüne zaten basılıyor.

## Nasıl üretilecek? (adım adım)

1. Görselleri bu listedeki sırayla üret. Renk varyantı olan ürünlerde önce ilk rengi üret, sonra **aynı sohbette** o görseli seçip "Kısa yol" komutunu yaz. Böylece iki renk birebir aynı tasarımda olur ve daha az kota harcanır.
2. İndirdiğin her dosyanın adını **"Dosya adı"** satırındakiyle aynı yap (ör. \`futbol-topu-yesil.png\`). Klasör yok, hepsi tek yerde.
3. Hepsini proje klasöründeki \`gorseller-ham/\` klasörüne at (klasör yoksa oluştur; git'e girmez).
4. Terminalde \`npm run gorseller\` çalıştır. Betik her dosyayı doğru klasöre, doğru boyutta ve sıkıştırılmış \`.webp\` olarak koyar, eksik kalanları ve adı yanlış olanları listeler.
5. API'yi yeniden başlat (\`npm run api\` penceresini kapatıp aç). Yer tutucuların yerine fotoğraflar gelir. Eksik kalan görsel olursa o ürün renkli yer tutucuyla görünmeye devam eder, site bozulmaz.

İpuçları:
- GPT'de en iyi sonuç için oranı "dikey" (1024×1536) seç. Betik görseli ortadan kırparak 3:4'e getirir, ürünün etrafında boşluk olduğu sürece hiçbir şey kesilmez.
- Kalite olarak "orta" yeterli. Ürünler sitede en fazla ~600 piksel genişlikte gösteriliyor.
- Bir görsel tutmazsa aynı prompt'u bir kez daha dene, prompt'u değiştirmeden önce.

## Sabit stil satırları

Her prompt'un sonunda bu satırlardan biri hazır olarak var (ayrıca eklemene gerek yok). İki araçta da aynı görünüm böyle sağlanıyor.

- **Ürün:** ${STIL_URUN}
- **Forma şablonu:** ${STIL_FORMA}
- **Banner / sahne:** ${STIL_SAHNE}

---

## 1. bölüm — ChatGPT (${gpt.length} görsel)

${gpt.map((g, i) => kart(g, i + 1)).join('\n')}
---

## 2. bölüm — Gemini (${gemini.length} görsel${gemini.some((g) => g.istege) ? `, ${gemini.filter((g) => g.istege).length}'sı isteğe bağlı` : ''})

${gemini.map((g, i) => kart(g, gpt.length + i + 1)).join('\n')}`

writeFileSync(resolve(import.meta.dirname, '../GORSEL-LISTESI.md'), md)
console.log(`GORSEL-LISTESI.md yazıldı: ${liste.length} görsel (GPT ${gpt.length}, Gemini ${gemini.length}, zorunlu ${zorunlu.length})`)
