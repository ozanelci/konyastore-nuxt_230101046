/**
 * Sitenin ihtiyaç duyduğu TÜM fotoğrafların listesi (tek kaynak).
 *
 * - scripts/gorsel-listesi.ts bu listeden GORSEL-LISTESI.md dosyasını (yapay zekâ prompt'ları) üretir.
 * - scripts/gorselleri-isle.ts kullanıcının ürettiği ham dosyaları bu listeye göre doğru klasöre,
 *   doğru boyutta .webp olarak yerleştirir.
 *
 * Prompt'lar eski projedeki (React sürümü) fotoğrafların kompozisyonuna göre yazıldı: ürünler beyaz
 * fonda 3B "görünmez manken" stüdyo çekimi, forma şablonları siyah fonda ön/arka, bannerlar yeşil-beyaz
 * kampanya fotoğrafı. Gerçek kulüp arması, marka logosu, sponsor ve yazı kullanılmaz (PDF Bölüm 9 — Etik).
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

export type Arac = 'GPT' | 'Gemini'

export interface Gorsel {
  /** public/ altındaki hedef yol, ör. img/urunler/futbol-topu-yesil.webp */
  hedef: string
  /** Kullanıcının ham dosyaya vereceği ad (uzantısız), ör. futbol-topu-yesil */
  ad: string
  /** Türkçe açıklama (listede başlık olarak görünür) */
  baslik: string
  /** Sitede kullanıldığı yer */
  yer: string
  genislik: number
  yukseklik: number
  arac: Arac
  /** Üretimde seçilecek en-boy oranı (araca göre) */
  oran: string
  prompt: string
  /** Renk varyantıysa: önce üretilecek görselin adı ve aynı sohbette verilecek kısa düzenleme komutu */
  varyant?: { kaynak: string; komut: string }
  istege?: boolean
}

const ROOT = resolve(import.meta.dirname, '../..')
const json = <T>(file: string): T => JSON.parse(readFileSync(resolve(ROOT, 'server-api/data', file), 'utf8')) as T

// ---------------------------------------------------------------------------------------------
// Sabit stil satırları (her prompt'un sonuna eklenir → iki araçta da aynı görünüm)
// ---------------------------------------------------------------------------------------------
/** Kulüp arması: Konya'nın simgesi çift başlı kartalın özgün, sade bir çizimi (gerçek kulüp logosu kopyalanmaz) */
export const ARMA =
  'The club badge ("eagle badge") is a round white badge with a thin kelly green outer ring and, in the centre, a simple flat original green double-headed eagle silhouette in Seljuk style ' +
  '(one body, two heads looking left and right, wings spread symmetrically). The badge contains no letters, no numbers and no text. '

export const STIL_URUN =
  'Photorealistic e-commerce catalogue photo for a football club fan store, in the style of a 3D ghost-mannequin studio render: ' +
  'one single product, front view, perfectly centred, on a pure white seamless background (#ffffff) with only a very soft shadow, ' +
  'even soft studio light, crisp fabric texture and stitching. Club colours: kelly green (#13875a) and white. ' +
  'The product fills about 75% of the frame width and is fully visible with clear empty margin above and below (the photo is also shown cropped to a square). ' +
  ARMA +
  'Wherever a badge appears use only this eagle badge. ' +
  'No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark, no people, no hands, no extra props.'

export const STIL_FORMA =
  'Photorealistic 3D ghost-mannequin render of a football jersey, perfectly centred, on a pure black background (#000000), ' +
  'soft frontal studio light, crisp fabric texture, short sleeves spread naturally, the jersey fills about 80% of the frame height. ' +
  ARMA +
  'Only a small eagle badge on the left chest (front only). ' +
  'No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.'

export const STIL_SAHNE =
  'Photorealistic advertising photograph for a football club fan store, green and white colour palette, natural light and skin tones, high detail. ' +
  'All people are fictional models, not real footballers or celebrities. Clothing has at most a small round white badge with a simple green double-headed eagle silhouette (no letters). ' +
  'No real club crest, no brand logo, no sponsor, no letters, no numbers, no text, no watermark.'

// ---------------------------------------------------------------------------------------------
// Ürünler — her ürün şablonunun tasarımı. {C} = ana renk, {A} = detay rengi
// ---------------------------------------------------------------------------------------------
const RENK: Record<string, string> = {
  yesil: 'kelly green (#13875a)',
  beyaz: 'white',
  siyah: 'black',
  antrasit: 'anthracite dark charcoal grey',
  gri: 'heather grey melange',
}
const DETAY: Record<string, string> = { yesil: 'white', beyaz: 'kelly green', siyah: 'kelly green', antrasit: 'kelly green', gri: 'kelly green' }

/** Ürün adının renk öncesi kısmı → tasarım tarifi (eski projedeki benzer ürün fotoğrafı parantez içinde not edildi) */
const TASARIM: Record<string, string> = {
  // eski: 26-27 yeşil forma ön satış görseli
  'İç Saha Maç Forması': 'short-sleeve football home match jersey in {C} with a subtle tonal wavy pattern woven into the fabric, {A} V-neck collar and {A} sleeve cuffs, small eagle badge on the left chest',
  // eski: Şehr-i Beyaz forma (ince çizgili)
  'Deplasman Maç Forması': 'short-sleeve away match jersey in {C} with thin vertical {A} pinstripes, {A} V-neck collar and {A} sleeve cuffs, small eagle badge on the left chest',
  // eski: Payitaht çubuklu forma
  'Üçüncü Forma': 'short-sleeve third kit jersey with bold vertical stripes of equal width in {C} and {A}, solid {C} polo collar with a short button placket, small eagle badge on the left chest',
  'Kaleci Forması': 'long-sleeve goalkeeper jersey in {C} with a subtle geometric tonal print, padded elbows, crew neck with {A} trim, small eagle badge on the left chest',
  // eski: maç önü eşofman üstü (kırık cam desenli)
  'Isınma Tişörtü': 'short-sleeve pre-match warm-up top in {C} with an angular shattered-glass graphic pattern in darker and lighter tones of the same colour, {A} crew neck trim',
  // eski: 26-27 maç şortu
  'Maç Şortu': 'football match shorts in {C}, elastic waistband with drawcord, {A} side panel on each leg, small eagle badge on the lower left leg',
  // eski: damalı forma
  'Geçen Sezon Forma': 'short-sleeve previous-season match jersey with a {C} and {A} checkerboard pattern on the front, solid {C} sleeves and crew neck',
  'Antrenman Tişörtü': 'technical training t-shirt in {C}, crew neck, {A} raglan shoulder panels, breathable mesh side panels, small eagle badge on the left chest',
  // eski: antrenman yağmurluk / eşofman üst (yan panelli)
  'Antrenman Eşofman Üstü': 'full-zip training track jacket in {C} with {A} side panels and {A} under-sleeve inserts, stand-up collar, two zip pockets, small eagle badge on the left chest',
  'Kamp Eşofman Altı': 'slim tapered training track pants in {C}, full length front view, elastic waistband with drawcord, zip pockets, zipped ankle cuffs, thin {A} piping along the side seams, small eagle badge on the left thigh',
  // eski: premium polo t-shirt
  'Kamp Polo Tişört': 'pique polo shirt in {C} with a three-button placket, ribbed collar and sleeve cuffs with a thin {A} tipping stripe, small eagle badge on the left chest',
  // eski: seremoni ceketi banner'ındaki fermuarlı ceket
  'Seremoni Ceketi': 'pre-match anthem ceremony jacket in {C}, full zip, stand-up collar, smooth slightly glossy woven fabric, thin {A} stripe down each sleeve, small eagle badge on the left chest',
  // eski: sweatshirt gri / yeşil (kapüşonlu, yan panelli)
  'Kapüşonlu Sweatshirt': 'pullover hoodie in {C} with a short quarter zip at the neck, kangaroo pocket, {A} contrast side panels, small eagle badge on the left chest',
  'Arma Baskılı Sweatshirt': 'crew neck sweatshirt in {C} with one large printed {A} double-headed eagle with spread wings (no badge ring, no letters) in the centre of the chest, like a vintage college print, ribbed cuffs and hem',
  // eski: grafiti tişört
  'Pamuklu Tişört': 'relaxed-fit cotton crew neck t-shirt in {C} with a bold graffiti-style abstract brush-stroke graphic across the chest in {A} (shapes only, no letters)',
  'Polo Yaka Tişört': 'classic cotton polo shirt in {C} with {A} collar tipping and {A} sleeve cuff stripes, small embroidered eagle badge on the left chest',
  // eski: Line mont / Dream uzun mont
  'Şişme Mont': 'hooded quilted puffer jacket in {C}, horizontal quilting, full zip with storm flap, two large flap pockets, small eagle badge on the left chest',
  'Yağmurluk': 'lightweight hooded rain jacket in {C} made of smooth water-repellent nylon, {A} shoulder panels, full zip, elastic cuffs',
  // eski: Line şişme yelek
  'Şişme Yelek': 'quilted puffer vest (sleeveless gilet) in {C}, stand-up collar, full zip, two chest flap pockets, small eagle badge on the left chest',
  'Polar Ceket': 'soft fleece half-zip pullover in {C}, stand-up collar, {A} zip and {A} zip-garage, small eagle badge on the left chest',
  'Eşofman Takımı': 'two-piece tracksuit set in {C} with {A} piping: zip-up jacket on the upper half and the matching jogger pants on the lower half of the frame, both ghost-mannequin, neatly aligned',
  // eski: kapri short
  'Kapri': 'below-knee capri shorts in {C}, drawcord waist, two side pockets, small woven tab label on the hem',
  'Kadın Sweatshirt': "women's cropped crew neck sweatshirt in {C}, soft brushed fabric, ribbed hem, fitted female cut, small eagle badge on the left chest",
  // eski: kadın grafiti tişört
  'Kadın Tişört': "women's fitted cotton t-shirt in {C}, female cut, with a graffiti-style abstract brush-stroke graphic across the chest in {A} (shapes only, no letters)",
  'Çocuk Forması': "kids' size short-sleeve home match jersey in {C} with a subtle tonal wavy pattern, {A} V-neck collar and {A} sleeve cuffs, small eagle badge on the left chest, child proportions",
  'Çocuk Tişört': "kids' cotton t-shirt in {C} with a playful printed cartoon football graphic in {A} (no letters)",
  'Çocuk Sweatshirt': "kids' hoodie in {C} with soft lining, kangaroo pocket, {A} drawcords, small eagle badge on the left chest",
  'Çocuk Eşofman Takımı': "kids' two-piece tracksuit set in {C} with {A} side stripes: zip jacket on the upper half and jogger pants on the lower half of the frame, neatly aligned",
  // eski: çocuk mont ceket
  'Çocuk Mont': "kids' padded hooded winter coat in {C}, full zip with snap placket, {A} ribbed cuffs and hem, small eagle badge on the left chest",
  // eski: bebek tulum yeşil / beyaz
  'Bebek Tulum': 'baby long-sleeve romper with legs in {C}, snap buttons down the front, small eagle badge on the chest, laid flat',
  'Bebek Body Seti': 'set of three short-sleeve baby bodysuits fanned out flat: one in {C}, one in {A}, one with {C} and {A} stripes, small eagle badge on each',
  // eski: hastane çıkışı 7'li set
  'Hastane Çıkışı Seti': 'seven-piece newborn going-home set laid flat and neatly arranged: hat, mittens, jacket, pants, bodysuit, bib and a small blanket, all in {C} with a scattered tiny {A} star pattern',
  // eski: pamuklu bebek battaniyesi (damalı)
  'Bebek Battaniyesi': 'soft double-layer baby blanket with a large {C} and {A} checkerboard pattern, neatly folded with one corner turned, small eagle badge on the corner',
  // eski: tek kişilik nevresim beyaz (çapraz çizgili)
  'Tek Kişilik Nevresim Takımı': 'single duvet cover set seen from above: duvet cover in {C} with three bold diagonal {A} stripes and a large eagle badge, matching pillowcase at the top',
  'Logolu Kupa': 'ceramic coffee mug in {C} with a printed eagle badge, handle on the right',
  'Termos Bardak': 'double-wall stainless steel travel tumbler with a lid, matte {C} finish, small eagle badge',
  // eski: KS logolu şemsiye
  'Şemsiye': 'open automatic umbrella in {C} with one {A} panel and a small eagle badge, curved wooden handle, seen slightly from below',
  'Kalemlik': 'round metal desk pen holder cup in {C} with a {A} vertical stripe band and small eagle badge, a few pens inside',
  'Duvar Saati': 'round wall clock with a {C} face and {A} rim, simple tick marks without numbers, eagle badge in the centre, black hands',
  // eski: polo forma oto kokusu
  'Oto Kokusu': 'flat cardboard car air freshener shaped like a small football jersey in {C} with {A} collar, hanging from a thin elastic string',
  // eski: i-lighter çakmak (çizgili)
  'Çakmak': 'refillable lighter standing upright with {C} and {A} vertical stripes and a small eagle badge, black cap',
  // eski: KS atkı (çapraz duran)
  'Taraftar Atkısı': 'knitted fan scarf in {C} with {A} border stripes and short fringed ends, laid diagonally across the frame, small eagle badge at one end',
  // eski: çubuklu şal
  'Çubuklu Şal': 'silky fan shawl with vertical {C} and {A} stripes and fringed ends, folded and loosely draped',
  // eski: KS taraftar bere (çizgili)
  'Bere': 'knitted cuffed beanie with horizontal {C} and white stripes and a pom-pom on top, small woven green label on the cuff',
  'Şapka': 'baseball cap in {C} with curved brim, embroidered eagle badge on the front panel, three-quarter view',
  'Cüzdan': 'faux leather bifold wallet in {C}, slightly open to show card slots, small embossed eagle badge',
  'Anahtarlık': 'metal keyring with a round enamel pendant showing the eagle badge, silver ring',
  'Kaleci Eldiveni': 'pair of goalkeeper gloves in {C} with white latex palms and a wrist strap, one glove front and one back',
  'Peluş Oyuncak': 'soft plush teddy bear sitting, wearing a tiny {C} football jersey with {A} collar',
  // eski: okula dönüş sırt çantası
  'Sırt Çantası': 'backpack in {C} with a wide {A} vertical stripe on the front, front zip pocket, padded straps, small eagle badge',
  // eski: 100x75 bayrak
  'Taraftar Bayrağı': 'rectangular fan flag, upper half white and lower half {C} (two horizontal bands), large eagle badge in the centre, hanging flat with slight fabric waves',
  // eski: yeşil beyaz futbol topu
  'Futbol Topu': 'size 5 stitched football with {C} and white panels and a small eagle badge on one panel',
}

interface UrunJson { slug: string; name: string; image: string; colors: Array<{ value: string; label: string }>; imageKind: string }

function tasarimAdi(urunAdi: string, renk: string): string {
  // "İÇ SAHA MAÇ FORMASI YEŞİL" → "İç Saha Maç Forması"
  const anahtar = Object.keys(TASARIM).find((k) => `${k} ${renk}`.toLocaleUpperCase('tr-TR') === urunAdi)
  if (!anahtar) throw new Error(`Tasarım tarifi yok: ${urunAdi}`)
  return anahtar
}

const doldur = (sablon: string, renk: string) => {
  const metin = sablon.replaceAll('{C}', RENK[renk] ?? renk).replaceAll('{A}', DETAY[renk] ?? 'white')
  return metin.charAt(0).toUpperCase() + metin.slice(1)
}

// Araç dağılımı: Gemini (Google AI Pro) günlük kotası ChatGPT Go'nun kabaca 3-4 katı olduğu için
// ~100 görsel Gemini'ye, ~48 görsel ChatGPT'ye verilir. ChatGPT'ye baştaki şablonlar (formalar ve
// yetişkin giyimin bir kısmı) ile Formanı Kişiselleştir ve ana sayfa görseli düşer; geri kalan her şey Gemini'de.
// Arka görünüm daima ön görünümle aynı araçta ve aynı sohbette üretilir (renk/kumaş tutarlılığı için).
export const GPT_HEDEF = 48
const GPT_SABIT = 7 // Formanı Kişiselleştir 6 + ana sayfa üst görseli 1

/** Ürün sayfası galerisinin 2. görseli: forma ürünlerinde arka görünüm (gerçek sitedeki çok fotoğraflı galeri) */
const arkaHedef = (on: string) => on.replace(/\.webp$/, '-2.webp')
/** Ön tarifinden göğüsteki amblemi çıkarır (arkadan görünmez) ve ilk harfi küçültür */
const arkaTarif = (on: string) => {
  const t = on.replace(/,?\s*(with )?(a )?small (embroidered )?eagle badge on the (left )?chest/gi, '')
  return `a ${t.charAt(0).toLowerCase()}${t.slice(1)}`
}

function urunler(): Gorsel[] {
  const liste = json<UrunJson[]>('products.json')
  const sablonlar = Object.keys(TASARIM)
  // Şablon başına üretilecek görsel sayısı (forma ürünlerinde ön + arka)
  const adet = new Map<string, number>()
  for (const u of liste) {
    const t = tasarimAdi(u.name, u.colors[0]?.label ?? '')
    adet.set(t, (adet.get(t) ?? 0) + (u.imageKind === 'forma' ? 2 : 1))
  }
  const gptSablon = new Set<string>()
  let toplam = 0
  for (const t of sablonlar) {
    const n = adet.get(t) ?? 0
    if (toplam + n > GPT_HEDEF - GPT_SABIT) break
    gptSablon.add(t)
    toplam += n
  }
  const ilkRenk = new Map<string, string>()
  return liste.flatMap((u) => {
    const renk = u.colors[0]?.value ?? 'yesil'
    const tasarim = tasarimAdi(u.name, u.colors[0]?.label ?? '')
    const arac: Arac = gptSablon.has(tasarim) ? 'GPT' : 'Gemini'
    const oran = arac === 'GPT' ? '1024×1536 (dikey)' : '3:4'
    const ad = u.slug
    const onceki = ilkRenk.get(tasarim)
    if (!onceki) ilkRenk.set(tasarim, ad)
    const on: Gorsel = {
      hedef: u.image.replace(/^\//, ''),
      ad,
      baslik: u.name,
      yer: 'Ürün kartı, ürün sayfası galerisi, hızlı bakış, sepet',
      genislik: 900,
      yukseklik: 1200,
      arac,
      oran,
      prompt: `${doldur(TASARIM[tasarim] as string, renk)}. ${STIL_URUN}`,
      varyant: onceki
        ? { kaynak: onceki, komut: `Keep exactly the same product, design, angle, lighting and white background. Only change the colours: main colour ${RENK[renk]}, details ${DETAY[renk]}.` }
        : undefined,
    }
    if (u.imageKind !== 'forma') return [on]
    const arka: Gorsel = {
      hedef: arkaHedef(on.hedef),
      ad: `${ad}-2`,
      baslik: `${u.name} — arka`,
      yer: 'Ürün sayfası galerisinin 2. görseli (arka görünüm)',
      genislik: 900,
      yukseklik: 1200,
      arac,
      oran,
      prompt: `Back view of ${arkaTarif(doldur(TASARIM[tasarim] as string, renk))}. The back is completely plain: no name, no number, no emblem. ${STIL_URUN.replace('front view', 'back view')}`,
      varyant: { kaynak: ad, komut: 'Show this exact same jersey from the back: same colours, same pattern, same lighting, same white background and framing. The back must be completely plain: no name, no number, no emblem, no text.' },
    }
    return [on, arka]
  })
}

// ---------------------------------------------------------------------------------------------
// Forma tasarla şablonları (eski projede Forma-6/8, Forma-2/4, Forma-11/12: siyah fonda ön + arka)
// ---------------------------------------------------------------------------------------------
const FORMA_ON: Array<[string, string, string]> = [
  ['ic-saha', 'İç Saha Forması', 'short-sleeve home match jersey in kelly green (#13875a) with a subtle tonal wavy pattern, white V-neck collar and white sleeve cuffs'],
  ['deplasman', 'Deplasman Forması', 'short-sleeve away match jersey in white with thin vertical kelly green pinstripes, kelly green V-neck collar and kelly green sleeve cuffs'],
  ['ucuncu-forma', 'Üçüncü Forma', 'short-sleeve third kit jersey with bold vertical kelly green and white stripes of equal width, solid green polo collar with a short button placket'],
]

function formaSablonlari(): Gorsel[] {
  return FORMA_ON.flatMap(([ad, baslik, tarif]) => [
    {
      hedef: `img/forma/${ad}-on.webp`, ad: `${ad}-on`, baslik: `${baslik} — ön`, yer: 'Formanı Kişiselleştir sayfası (ön görünüm)',
      genislik: 900, yukseklik: 1200, arac: 'GPT' as Arac, oran: '1024×1536 (dikey)',
      prompt: `Front view of a ${tarif}, small eagle badge on the left chest. ${STIL_FORMA}`,
    },
    {
      hedef: `img/forma/${ad}-arka.webp`, ad: `${ad}-arka`, baslik: `${baslik} — arka`, yer: 'Formanı Kişiselleştir sayfası (isim ve numara bu görselin üstüne yazılır)',
      genislik: 900, yukseklik: 1200, arac: 'GPT' as Arac, oran: '1024×1536 (dikey)',
      prompt: `Back view of the same ${tarif}. The back is completely plain: no name, no number, no emblem (the website prints the name and number on top). ${STIL_FORMA}`,
      varyant: { kaynak: `${ad}-on`, komut: 'Show the exact same jersey from the back, same lighting, same black background. The back must be completely plain: no name, no number, no emblem.' },
    },
  ])
}

// ---------------------------------------------------------------------------------------------
// Banner, kampanya, mağaza ve "Hakkımızda" fotoğrafları
// ---------------------------------------------------------------------------------------------
type Sahne = [hedef: string, baslik: string, yer: string, w: number, h: number, arac: Arac, oran: string, tarif: string, istege?: boolean]

const SAHNELER: Sahne[] = [
  // Ana sayfa — eski projede burada kulübün tanıtım videosu oynuyordu
  ['img/banner/hero.webp', 'Ana sayfa üst görsel', 'Ana sayfa en üst (1440×800, solda "KONYA STORE" yazısı)', 1920, 1080, 'GPT', '1536×1024 (yatay)',
    'Wide cinematic shot of a large modern football stadium at night under bright floodlights, stands full of fans holding up green and white scarves, green smoke from flares drifting over the crowd, the pitch slightly blurred in the foreground. The left 40% of the image is darker and calm because large white text is placed there.'],
  // Eski: Erkek-Kategori.jpg (stadyumda eşofmanlı üç erkek model)
  ['img/banner/kategori-erkek.webp', 'Kategori kutusu — Erkek', 'Ana sayfa 3\'lü kategori kutusu (kare, sol altta "ERKEK" yazısı)', 1080, 1080, 'Gemini', '1:1',
    'Three young adult male models posing inside an empty football stadium with green seats: one standing in a grey tracksuit, one leaning in a black track jacket, one crouching in the front in a green zip track top. Fashion campaign look, soft daylight. The bottom-left corner is slightly darker and calm for a title.'],
  // Eski: Kadin-Kategori.jpg (gün batımında stadyumda forma giymiş kadın)
  ['img/banner/kategori-kadin.webp', 'Kategori kutusu — Kadın', 'Ana sayfa 3\'lü kategori kutusu (kare, sol altta "KADIN" yazısı)', 1080, 1080, 'Gemini', '1:1',
    'A young adult female model standing on the pitch of an empty football stadium at sunset, wearing a green football jersey with white side panels and black shorts, hands relaxed, hair in a bun, warm golden light, stands softly blurred behind her. The bottom-left corner is calm for a title.'],
  // Eski: Cocuk-Bebek-Kategori.jpg (koyu yeşil fonda oturan çocuk)
  ['img/banner/kategori-cocuk.webp', 'Kategori kutusu — Çocuk & Bebek', 'Ana sayfa 3\'lü kategori kutusu (kare, sol altta "ÇOCUK & BEBEK" yazısı)', 1080, 1080, 'Gemini', '1:1',
    'A smiling boy of about nine with curly hair sitting relaxed on the floor of a seamless dark green studio, wearing a green long-sleeve football top, black joggers and grey sneakers. Solid dark green background, soft studio light. The bottom-left corner is calm for a title.'],
  // Eski: nevresim-takimlari.jpg
  ['img/banner/slider-nevresim.webp', 'Slider — Ev tekstili', 'Ana sayfa geniş slider (1440×800, sol altta başlık)', 1920, 830, 'Gemini', '21:9',
    'Bright minimalist white bedroom with a large window on the left, a single bed on the right covered with a white duvet cover with bold green diagonal stripes and a matching pillow, green framed wall art above the bed (abstract, no letters), a small green plant and a white bedside table. The left half of the image is a calm light wall for a title.'],
  // Eski: seremoni-ceketi.jpg
  ['img/banner/slider-seremoni.webp', 'Slider — Seremoni ceketi', 'Ana sayfa geniş slider (1440×800, sol altta başlık)', 1920, 830, 'Gemini', '21:9',
    'A young adult male model with arms crossed standing on the right third of the frame, wearing a green full-zip ceremony jacket with a small eagle badge, in front of a dark green abstract background with soft glowing curved light shapes. The left half is darker and calm for a title.'],
  // Eski: kolej-ceketleri.jpg (iki model, siyah ceketler)
  ['img/banner/slider-kis.webp', 'Slider — Kış koleksiyonu', 'Ana sayfa geniş slider (1440×800, sol altta başlık)', 1920, 830, 'Gemini', '21:9',
    'Two young adult male models on a green studio background with large blurred darker green shapes: one on the left in a black quilted puffer vest over a grey hoodie, one on the right in a black varsity jacket with white sleeves. Calm space in the centre-left for a title.'],
  // Eski: Kenetlenme-Zamani.jpg (gece, meşaleli taraftarlar)
  ['img/banner/kenetlenme.webp', 'Kapanış bandı — Kenetlenme zamanı', 'Ana sayfa en alt koyu bant (beyaz yazıların arkası)', 1920, 500, 'Gemini', '21:9',
    'Very dark night street scene of football fans celebrating around an open-top bus decorated with green and white flags, green flares and smoke rising into the night sky, crowd in silhouette. Overall very dark and low contrast because white text is placed on top, centred composition.'],
  // Eski: 1-alana-1-bedava.webp (vitrin içinde üç ürün)
  ['img/banner/popup-1-alana-1-bedava.webp', 'Açılış popup\'ı — 1 alana 1 bedava', 'Siteye girişte açılan kampanya penceresi (4:5)', 1080, 1350, 'Gemini', '4:5',
    'Dark luxury showroom with three illuminated glass display cases on a reflective black floor: left a black hoodie, centre a green and white football jersey, right a green zip jacket, each on a mannequin torso, spotlights from above. The upper third is dark and empty.'],
  // Kampanyalar
  ['img/kampanya/indirimli-urunler.webp', 'Kampanya — İndirimli ürünler', 'Kampanyalar sayfası kartı ve kampanya sayfası başlığı (geniş)', 1600, 500, 'Gemini', '21:9',
    'Neatly folded stacks of green and white fan apparel (t-shirts, sweatshirts, a striped scarf) on a dark green surface, blank red price tags hanging from them, studio light, wide composition with the products in the centre.'],
  ['img/kampanya/1-alana-1-bedava.webp', 'Kampanya — 1 alana 1 bedava', 'Kampanyalar sayfası kartı ve kampanya sayfası başlığı (geniş)', 1600, 500, 'Gemini', '21:9',
    'Two folded t-shirts side by side, one kelly green and one white, top-down view on a clean light grey surface, soft shadows, wide composition with plenty of calm space around them.'],
  // Eski: Forma-On-Satis.webp (file askısında forma, mavi gökyüzü)
  ['img/kampanya/yeni-sezon.webp', 'Kampanya — Yeni sezon ön satış', 'Kampanyalar sayfası kartı ve kampanya sayfası başlığı (geniş)', 1600, 500, 'Gemini', '21:9',
    'A kelly green football jersey with yellow-green collar trim hanging on a black hanger from a white football goal net, bright blue sky with soft white clouds behind, wide composition, jersey slightly right of centre.'],
  ['img/kampanya/kis-koleksiyonu.webp', 'Kampanya — Kış koleksiyonu', 'Kampanyalar sayfası kartı ve kampanya sayfası başlığı (geniş)', 1600, 500, 'Gemini', '21:9',
    'Winter flat lay on a light grey surface: a black quilted puffer jacket, a green fleece half-zip, a green and white striped beanie and a knitted green scarf, arranged in a row, soft daylight, wide composition.'],
  // Mağazalar (eski: magaza-ici, hummel-shop, konya-store-kent-plaza)
  ['img/magaza/stadyum-store.webp', 'Mağaza — Stadyum Store', 'Mağazalarımız ve İletişim sayfası', 1320, 750, 'Gemini', '16:9',
    'Interior of a small football club fan shop: a wall of green metal rails with hanging green, white and black jerseys, sweatshirts and striped scarves, folded t-shirts on shelves, bright clean retail lighting.'],
  ['img/magaza/sport-shop.webp', 'Mağaza — Sport Shop', 'Mağazalarımız sayfası', 1320, 750, 'Gemini', '16:9',
    'Large modern sportswear store interior in a shopping mall: clothing racks with colourful t-shirts and jackets, wire baskets full of green and white footballs in the foreground, large green and white banners hanging from a dark ceiling (no letters).'],
  ['img/magaza/kent-plaza-store.webp', 'Mağaza — Kent Plaza Store', 'Mağazalarımız ve İletişim sayfası', 1320, 750, 'Gemini', '16:9',
    'Storefront of a football fan store inside a shopping mall: two glass shop windows with mannequins wearing green-and-white striped and black jerseys standing on green artificial grass with footballs, open entrance in the middle showing the bright store inside.'],
  // Hakkımızda (eski: Taraftar-Ruhu, Forma-On-Satis, 20-yillik-deneyim, 3-magaza, 2000-cesit-urun, 100-memnuniyet)
  ['img/hakkimizda/tribun.webp', 'Hakkımızda — Tribün', 'Hakkımızda 1. blok ("Tribünden ilham alıyor")', 1335, 1050, 'Gemini', '5:4',
    'Football fans in a stadium stand cheering together, many holding green and white knitted scarves above their heads, green and white flags, daylight, energetic but natural.'],
  ['img/hakkimizda/forma-uretim.webp', 'Hakkımızda — Doğru kumaş', 'Hakkımızda 2. blok ("Uzun ömürlü ürünler için doğru kumaş")', 1335, 1050, 'Gemini', '5:4',
    'Textile workshop table in soft daylight: rolls of green and white technical jersey fabric, fabric swatches, scissors, a measuring tape and a finished green football jersey neatly folded.'],
  ['img/hakkimizda/istatistik-deneyim.webp', 'Hakkımızda — "+20 yıllık deneyim" kutusu', 'Hakkımızda istatistik ızgarası', 890, 644, 'Gemini', '4:3',
    'A cream-coloured hoodie with a small embossed tonal double-headed eagle badge lying on fresh green grass, a few dry autumn leaves around it, warm low sunlight, top-down view.'],
  ['img/hakkimizda/istatistik-magaza.webp', 'Hakkımızda — "3 mağaza" kutusu', 'Hakkımızda istatistik ızgarası', 890, 644, 'Gemini', '4:3',
    'Low-angle close-up of a football pitch with sprinklers watering the grass, empty stadium with green and white seats in the background, bright daylight.'],
  ['img/hakkimizda/istatistik-urun.webp', 'Hakkımızda — "+2000 çeşit ürün" kutusu', 'Hakkımızda istatistik ızgarası', 890, 644, 'Gemini', '4:3',
    'A black sports duffel bag with a small green double-headed eagle badge standing on a wooden bench in a dark locker room, soft moody light from above, lots of dark negative space.'],
  ['img/hakkimizda/istatistik-memnuniyet.webp', 'Hakkımızda — "%100 memnuniyet" kutusu', 'Hakkımızda istatistik ızgarası', 890, 644, 'Gemini', '4:3',
    'Close-up of a red line-marking machine painting a fresh white line on green football grass, sunny day, shallow depth of field.'],
  // İsteğe bağlı: Instagram şeridi (dosya yoksa en beğenilen ürün fotoğrafları gösterilir)
  ['img/instagram/gonderi-1.webp', 'Instagram 1 (isteğe bağlı)', 'Ana sayfa ve Hakkımızda Instagram şeridi', 1080, 1350, 'Gemini', '4:5',
    'A white and green football resting on stadium grass next to a green and white knitted scarf, soft evening light.', true],
  ['img/instagram/gonderi-2.webp', 'Instagram 2 (isteğe bağlı)', 'Ana sayfa ve Hakkımızda Instagram şeridi', 1080, 1350, 'Gemini', '4:5',
    'Back-to-school still life: a black backpack with a wide green and white stripe and a matching pencil case on a light green background.', true],
  ['img/instagram/gonderi-3.webp', 'Instagram 3 (isteğe bağlı)', 'Ana sayfa ve Hakkımızda Instagram şeridi', 1080, 1350, 'Gemini', '4:5',
    'A green and white striped scarf and a green baseball cap lying on stadium grass, top-down view, sunny day.', true],
  ['img/instagram/gonderi-4.webp', 'Instagram 4 (isteğe bağlı)', 'Ana sayfa ve Hakkımızda Instagram şeridi', 1080, 1350, 'Gemini', '4:5',
    'A fan seen from behind in a stadium stand holding up a large green and white flag, floodlights, evening.', true],
  ['img/instagram/gonderi-5.webp', 'Instagram 5 (isteğe bağlı)', 'Ana sayfa ve Hakkımızda Instagram şeridi', 1080, 1350, 'Gemini', '4:5',
    'A folded green football jersey in an open white gift box with green tissue paper on a wooden table.', true],
  ['img/instagram/gonderi-6.webp', 'Instagram 6 (isteğe bağlı)', 'Ana sayfa ve Hakkımızda Instagram şeridi', 1080, 1350, 'Gemini', '4:5',
    'A newborn going-home set in white with tiny green stars laid out neatly on a soft white blanket, top-down view.', true],
]

function sahneler(): Gorsel[] {
  return SAHNELER.map(([hedef, baslik, yer, genislik, yukseklik, arac, oran, tarif, istege]) => ({
    hedef, ad: hedef.split('/').pop()?.replace(/\.webp$/, '') ?? hedef, baslik, yer, genislik, yukseklik, arac, oran,
    prompt: `${tarif} ${STIL_SAHNE}`, istege,
  }))
}

/** Tüm görseller: önce ChatGPT bölümü, sonra Gemini bölümü */
export function gorselListesi(): Gorsel[] {
  const hepsi = [...urunler(), ...formaSablonlari(), ...sahneler()]
  return [...hepsi.filter((g) => g.arac === 'GPT'), ...hepsi.filter((g) => g.arac === 'Gemini')]
}
