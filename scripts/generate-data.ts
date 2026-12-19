/**
 * Örnek katalog verisi üretici (yapay zeka destekli yazıldı, çıktı elle kontrol edildi).
 * Gereksinim belgesi Bölüm 3: hedef sitenin ürün adları, fotoğrafları ve metinleri kopyalanmaz;
 * bu yüzden ürünler, menüdeki kategori yapısına uygun şekilde burada kurgusal olarak üretilir.
 * Çalıştırma: npx tsx scripts/generate-data.ts  →  server-api/data/*.json
 */
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import type { Product, Brand, Campaign, ProductSize, ProductColor } from '../types'

const OUT = resolve(import.meta.dirname, '../server-api/data')

// Tekrar üretilebilir sonuçlar için tohumlu rastgele sayı üreteci (mulberry32)
let seed = 20261219
function rand(): number {
  seed |= 0
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
const pick = <T>(arr: readonly T[]): T => arr[Math.floor(rand() * arr.length)] as T
const between = (min: number, max: number) => Math.round(min + rand() * (max - min))
const slugify = (s: string) =>
  s.toLocaleLowerCase('tr-TR')
    .replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const COLORS: ProductColor[] = [
  { value: 'yesil', label: 'Yeşil', hex: '#13875a' },
  { value: 'beyaz', label: 'Beyaz', hex: '#ffffff' },
  { value: 'siyah', label: 'Siyah', hex: '#111111' },
  { value: 'antrasit', label: 'Antrasit', hex: '#3d4246' },
  { value: 'gri', label: 'Gri Melanj', hex: '#a7a9ac' },
  { value: 'bordo', label: 'Bordo', hex: '#7b1e2b' },
  { value: 'lacivert', label: 'Lacivert', hex: '#1d2a4d' },
]
const ADULT = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL']
const KIDS = ['104', '116', '128', '140', '152', '164']
const BABY = ['0-3 AY', '3-6 AY', '6-9 AY', '9-12 AY', '12-18 AY', '18-24 AY']

export const BRANDS: Omit<Brand, 'productCount'>[] = [
  { slug: 'ks-originals', name: 'KS Originals', logo: '/img/marka/ks-originals.webp', banner: '/img/marka/ks-originals-banner.webp', description: 'Mağazanın kendi tasarım ekibinin hazırladığı lisanslı taraftar koleksiyonu.' },
  { slug: 'kartal-sport', name: 'Kartal Sport', logo: '/img/marka/kartal-sport.webp', banner: '/img/marka/kartal-sport-banner.webp', description: 'Maç ve antrenman ürünlerinde teknik kumaş uzmanı resmi tedarikçi.' },
  { slug: 'tribun', name: 'Tribün', logo: '/img/marka/tribun.webp', banner: '/img/marka/tribun-banner.webp', description: 'Tribün kültüründen ilham alan sokak giyimi serisi.' },
  { slug: 'anadolu-wear', name: 'Anadolu Wear', logo: '/img/marka/anadolu-wear.webp', banner: '/img/marka/anadolu-wear-banner.webp', description: 'Günlük kullanım için rahat kesimli pamuklu ürünler.' },
  { slug: 'minik-taraftar', name: 'Minik Taraftar', logo: '/img/marka/minik-taraftar.webp', banner: '/img/marka/minik-taraftar-banner.webp', description: 'Bebek ve çocuklar için yumuşak dokulu taraftar koleksiyonu.' },
  { slug: 'selcuklu-home', name: 'Selçuklu Home', logo: '/img/marka/selcuklu-home.webp', banner: '/img/marka/selcuklu-home-banner.webp', description: 'Ev tekstili, kupa ve ofis ürünlerinde yeşil-beyaz dokunuşlar.' },
  { slug: 'atlas-outdoor', name: 'Atlas Outdoor', logo: '/img/marka/atlas-outdoor.webp', banner: '/img/marka/atlas-outdoor-banner.webp', description: 'Yağmurluk, mont ve yelekte dış hava koşullarına dayanıklı seri.' },
  { slug: 'gol-aksesuar', name: 'Gol Aksesuar', logo: '/img/marka/gol-aksesuar.webp', banner: '/img/marka/gol-aksesuar-banner.webp', description: 'Atkı, bere, anahtarlık ve hediyelik aksesuarlar.' },
]

interface Template {
  name: string
  cats: string[]
  sizes: 'adult' | 'kids' | 'baby' | 'none'
  price: [number, number]
  brands: string[]
  colors: number
  kind: string
  desc: string
}

// Ürün şablonları — kategori slug'ları eski projedeki menü yapısıyla aynıdır
const TEMPLATES: Template[] = [
  { name: 'İç Saha Maç Forması', cats: ['formalar', 'yeni-sezon', 'yeni-sezon-forma', 'erkek'], sizes: 'adult', price: [2400, 2900], brands: ['kartal-sport'], colors: 1, kind: 'forma', desc: 'Nefes alabilen hafif kumaş, nem atan yapı ve dokuma arma ile yeni sezon iç saha forması.' },
  { name: 'Deplasman Maç Forması', cats: ['formalar', 'yeni-sezon', 'yeni-sezon-forma', 'erkek'], sizes: 'adult', price: [2400, 2900], brands: ['kartal-sport'], colors: 1, kind: 'forma', desc: 'Deplasman maçları için tasarlanan, ince çizgili desenli hafif forma.' },
  { name: 'Üçüncü Forma', cats: ['formalar', 'yeni-sezon', 'yeni-sezon-forma'], sizes: 'adult', price: [2300, 2700], brands: ['kartal-sport'], colors: 1, kind: 'forma', desc: 'Özel maçlar için hazırlanan sınırlı sayıdaki üçüncü forma.' },
  { name: 'Kaleci Forması', cats: ['formalar', 'yeni-sezon', 'yeni-sezon-forma'], sizes: 'adult', price: [2200, 2600], brands: ['kartal-sport'], colors: 1, kind: 'forma', desc: 'Dirsek bölgesi destekli, uzun kollu kaleci forması.' },
  { name: 'Isınma Tişörtü', cats: ['formalar', 'yeni-sezon', 'isinma-tisort', 'erkek'], sizes: 'adult', price: [1100, 1500], brands: ['kartal-sport'], colors: 1, kind: 'tisort', desc: 'Maç öncesi ısınmada kullanılan esnek kumaşlı tişört.' },
  { name: 'Maç Şortu', cats: ['formalar', 'yeni-sezon', 'sort', 'erkek'], sizes: 'adult', price: [700, 950], brands: ['kartal-sport'], colors: 1, kind: 'alt', desc: 'Elastik bel bantlı, iç astarlı maç şortu.' },
  { name: 'Geçen Sezon Forma', cats: ['formalar', 'eski-sezon', 'indirimli-urunler'], sizes: 'adult', price: [1200, 1600], brands: ['kartal-sport'], colors: 1, kind: 'forma', desc: 'Geçen sezonun formaları sınırlı stokla indirimli fiyatta.' },
  { name: 'Antrenman Tişörtü', cats: ['formalar', 'antrenman-kamp-urunleri', 'erkek', '0-yaka-tisort'], sizes: 'adult', price: [850, 1150], brands: ['kartal-sport'], colors: 1, kind: 'tisort', desc: 'Antrenmanlarda kullanılan teknik kumaşlı sıfır yaka tişört.' },
  { name: 'Antrenman Eşofman Üstü', cats: ['formalar', 'antrenman-kamp-urunleri', 'erkek', 'ceket'], sizes: 'adult', price: [1800, 2300], brands: ['kartal-sport'], colors: 1, kind: 'dis', desc: 'Fermuarlı, cepli ve dik yakalı antrenman eşofman üstü.' },
  { name: 'Kamp Eşofman Altı', cats: ['formalar', 'antrenman-kamp-urunleri', 'erkek', 'esofman-alti'], sizes: 'adult', price: [1100, 1500], brands: ['kartal-sport'], colors: 1, kind: 'alt', desc: 'Paçası fermuarlı, dar kesim kamp eşofman altı.' },
  { name: 'Kamp Polo Tişört', cats: ['formalar', 'antrenman-kamp-urunleri', 'erkek', 'polo-yaka-tisort'], sizes: 'adult', price: [950, 1250], brands: ['kartal-sport'], colors: 1, kind: 'tisort', desc: 'Kafile ve kamp kullanımı için polo yaka pike tişört.' },
  { name: 'Seremoni Ceketi', cats: ['erkek', 'ceket'], sizes: 'adult', price: [2400, 2900], brands: ['kartal-sport'], colors: 1, kind: 'dis', desc: 'Maç öncesi seremonide giyilen parlak dokulu ceket.' },
  { name: 'Kapüşonlu Sweatshirt', cats: ['erkek', 'sweatshirt'], sizes: 'adult', price: [1300, 1700], brands: ['tribun', 'anadolu-wear'], colors: 1, kind: 'ust', desc: 'İçi şardonlu, kanguru cepli kapüşonlu sweatshirt.' },
  { name: 'Arma Baskılı Sweatshirt', cats: ['erkek', 'sweatshirt'], sizes: 'adult', price: [1200, 1600], brands: ['tribun', 'anadolu-wear'], colors: 1, kind: 'ust', desc: 'Göğsünde büyük arma baskısı bulunan bisiklet yaka sweatshirt.' },
  { name: 'Pamuklu Tişört', cats: ['erkek', '0-yaka-tisort'], sizes: 'adult', price: [600, 850], brands: ['anadolu-wear', 'tribun'], colors: 1, kind: 'tisort', desc: '%100 pamuk, rahat kesim günlük tişört.' },
  { name: 'Polo Yaka Tişört', cats: ['erkek', 'polo-yaka-tisort'], sizes: 'adult', price: [800, 1050], brands: ['anadolu-wear'], colors: 1, kind: 'tisort', desc: 'Nakış armalı klasik polo yaka tişört.' },
  { name: 'Şişme Mont', cats: ['erkek', 'kaban-mont'], sizes: 'adult', price: [3200, 4200], brands: ['atlas-outdoor'], colors: 1, kind: 'dis', desc: 'Hafif dolgulu, rüzgar geçirmez kapüşonlu mont.' },
  { name: 'Yağmurluk', cats: ['erkek', 'yagmurluk'], sizes: 'adult', price: [1500, 1900], brands: ['atlas-outdoor'], colors: 1, kind: 'dis', desc: 'Su itici kumaşlı, katlanabilir kapüşonlu yağmurluk.' },
  { name: 'Şişme Yelek', cats: ['erkek', 'yelek'], sizes: 'adult', price: [1700, 2200], brands: ['atlas-outdoor'], colors: 1, kind: 'dis', desc: 'Hafif ve sıcak tutan dik yakalı yelek.' },
  { name: 'Polar Ceket', cats: ['erkek', 'polar', 'kadin', 'polar-ceket'], sizes: 'adult', price: [1100, 1450], brands: ['atlas-outdoor'], colors: 1, kind: 'dis', desc: 'Yumuşak polar kumaşlı yarım fermuarlı üst.' },
  { name: 'Eşofman Takımı', cats: ['erkek', 'esofman-takimi'], sizes: 'adult', price: [2600, 3200], brands: ['tribun'], colors: 1, kind: 'dis', desc: 'Üst ve alttan oluşan, armalı eşofman takımı.' },
  { name: 'Kapri', cats: ['erkek', 'kapri'], sizes: 'adult', price: [650, 900], brands: ['tribun'], colors: 1, kind: 'alt', desc: 'Diz altı boy, yan cepli kapri.' },
  { name: 'Kadın Sweatshirt', cats: ['kadin', 'kadin-sweatshirt'], sizes: 'adult', price: [1200, 1600], brands: ['tribun', 'anadolu-wear'], colors: 1, kind: 'ust', desc: 'Kadın kalıbında, crop boy yumuşak dokulu sweatshirt.' },
  { name: 'Kadın Tişört', cats: ['kadin', '0-yaka-tisort'], sizes: 'adult', price: [600, 850], brands: ['anadolu-wear'], colors: 1, kind: 'tisort', desc: 'Kadın kalıbı, yazı baskılı pamuklu tişört.' },
  { name: 'Çocuk Forması', cats: ['cocuk', 'polo-yaka-tisort', 'formalar'], sizes: 'kids', price: [1400, 1800], brands: ['minik-taraftar', 'kartal-sport'], colors: 1, kind: 'forma', desc: 'Yetişkin formasının birebir çocuk ölçülerindeki versiyonu.' },
  { name: 'Çocuk Tişört', cats: ['cocuk', '0-yaka-tisort'], sizes: 'kids', price: [450, 650], brands: ['minik-taraftar'], colors: 1, kind: 'tisort', desc: 'Eğlenceli baskılı, pamuklu çocuk tişörtü.' },
  { name: 'Çocuk Sweatshirt', cats: ['cocuk', 'cocuk-sweatshirt'], sizes: 'kids', price: [800, 1050], brands: ['minik-taraftar'], colors: 1, kind: 'ust', desc: 'İçi yumuşak, kapüşonlu çocuk sweatshirt.' },
  { name: 'Çocuk Eşofman Takımı', cats: ['cocuk', 'cocuk-takim', 'esofman-takimi'], sizes: 'kids', price: [1300, 1700], brands: ['minik-taraftar'], colors: 1, kind: 'dis', desc: 'Okul ve günlük kullanım için çocuk eşofman takımı.' },
  { name: 'Çocuk Mont', cats: ['cocuk', 'kaban-mont'], sizes: 'kids', price: [1900, 2500], brands: ['atlas-outdoor', 'minik-taraftar'], colors: 1, kind: 'dis', desc: 'Kapüşonlu ve astarlı sıcak tutan çocuk montu.' },
  { name: 'Bebek Tulum', cats: ['cocuk', 'yeni-dogan'], sizes: 'baby', price: [550, 750], brands: ['minik-taraftar'], colors: 1, kind: 'bebek', desc: 'Çıtçıtlı, organik pamuk bebek tulumu.' },
  { name: 'Bebek Body Seti', cats: ['cocuk', 'yeni-dogan'], sizes: 'baby', price: [450, 650], brands: ['minik-taraftar'], colors: 1, kind: 'bebek', desc: 'Üçlü paket kısa kollu bebek body seti.' },
  { name: 'Hastane Çıkışı Seti', cats: ['cocuk', 'yeni-dogan'], sizes: 'none', price: [1100, 1400], brands: ['minik-taraftar'], colors: 1, kind: 'bebek', desc: 'Yedi parçalı, hediye kutulu hastane çıkışı seti.' },
  { name: 'Bebek Battaniyesi', cats: ['cocuk', 'yeni-dogan', 'ev-tekstili'], sizes: 'none', price: [600, 800], brands: ['minik-taraftar', 'selcuklu-home'], colors: 1, kind: 'ev', desc: 'Çift katlı, armalı yumuşak bebek battaniyesi.' },
  { name: 'Tek Kişilik Nevresim Takımı', cats: ['evofis', 'ev-tekstili'], sizes: 'none', price: [1200, 1600], brands: ['selcuklu-home'], colors: 1, kind: 'ev', desc: 'Ranforce kumaştan tek kişilik nevresim takımı.' },
  { name: 'Logolu Kupa', cats: ['evofis', 'kupa'], sizes: 'none', price: [180, 280], brands: ['selcuklu-home'], colors: 1, kind: 'ev', desc: 'Bulaşık makinesinde yıkanabilir seramik kupa.' },
  { name: 'Termos Bardak', cats: ['evofis', 'kupa'], sizes: 'none', price: [350, 500], brands: ['selcuklu-home'], colors: 1, kind: 'ev', desc: 'Çift cidarlı, sıcak ve soğuk tutan termos bardak.' },
  { name: 'Şemsiye', cats: ['evofis', 'semsiye'], sizes: 'none', price: [450, 650], brands: ['selcuklu-home', 'gol-aksesuar'], colors: 1, kind: 'aksesuar', desc: 'Otomatik açılan, rüzgara dayanıklı şemsiye.' },
  { name: 'Kalemlik', cats: ['evofis', 'kalemlik', 'ofis'], sizes: 'none', price: [150, 250], brands: ['selcuklu-home'], colors: 1, kind: 'ev', desc: 'Masaüstü için metal kalemlik.' },
  { name: 'Duvar Saati', cats: ['evofis', 'ofis'], sizes: 'none', price: [400, 600], brands: ['selcuklu-home'], colors: 1, kind: 'ev', desc: 'Sessiz mekanizmalı, armalı duvar saati.' },
  { name: 'Oto Kokusu', cats: ['evofis', 'arac-aksesuar'], sizes: 'none', price: [90, 150], brands: ['gol-aksesuar'], colors: 1, kind: 'aksesuar', desc: 'Forma şeklinde asılabilir araç kokusu.' },
  { name: 'Çakmak', cats: ['evofis', 'cakmak'], sizes: 'none', price: [120, 200], brands: ['gol-aksesuar'], colors: 1, kind: 'aksesuar', desc: 'Doldurulabilir, armalı metal çakmak.' },
  { name: 'Taraftar Atkısı', cats: ['aksesuar', 'atki-sal'], sizes: 'none', price: [250, 400], brands: ['gol-aksesuar'], colors: 1, kind: 'atki', desc: 'Çift taraflı örme taraftar atkısı.' },
  { name: 'Çubuklu Şal', cats: ['aksesuar', 'atki-sal'], sizes: 'none', price: [300, 450], brands: ['gol-aksesuar'], colors: 1, kind: 'atki', desc: 'Çubuk desenli ipeksi taraftar şalı.' },
  { name: 'Bere', cats: ['aksesuar', 'sapka-bere'], sizes: 'none', price: [300, 450], brands: ['gol-aksesuar'], colors: 1, kind: 'aksesuar', desc: 'Ponponlu, triko kış beresi.' },
  { name: 'Şapka', cats: ['aksesuar', 'sapka-bere'], sizes: 'none', price: [350, 500], brands: ['gol-aksesuar', 'tribun'], colors: 1, kind: 'aksesuar', desc: 'Ayarlanabilir arka bantlı, nakış armalı şapka.' },
  { name: 'Cüzdan', cats: ['aksesuar', 'cuzdan'], sizes: 'none', price: [400, 600], brands: ['gol-aksesuar'], colors: 1, kind: 'aksesuar', desc: 'Suni deri, çok bölmeli cüzdan.' },
  { name: 'Anahtarlık', cats: ['aksesuar', 'anahtarlik'], sizes: 'none', price: [80, 150], brands: ['gol-aksesuar'], colors: 1, kind: 'aksesuar', desc: 'Metal döküm armalı anahtarlık.' },
  { name: 'Kaleci Eldiveni', cats: ['aksesuar', 'eldiven'], sizes: 'adult', price: [700, 950], brands: ['kartal-sport'], colors: 1, kind: 'aksesuar', desc: 'Lateks avuç içli kaleci eldiveni.' },
  { name: 'Peluş Oyuncak', cats: ['aksesuar', 'oyuncak'], sizes: 'none', price: [300, 450], brands: ['minik-taraftar'], colors: 1, kind: 'aksesuar', desc: 'Formalı yumuşak peluş ayıcık.' },
  { name: 'Sırt Çantası', cats: ['aksesuar', 'canta'], sizes: 'none', price: [900, 1200], brands: ['tribun'], colors: 1, kind: 'aksesuar', desc: 'Laptop bölmeli, su itici sırt çantası.' },
  { name: 'Taraftar Bayrağı', cats: ['aksesuar', 'bayrak-flama'], sizes: 'none', price: [200, 350], brands: ['gol-aksesuar'], colors: 1, kind: 'aksesuar', desc: '100x150 cm, dikişli taraftar bayrağı.' },
  { name: 'Futbol Topu', cats: ['aksesuar', 'diger'], sizes: 'none', price: [500, 750], brands: ['kartal-sport'], colors: 1, kind: 'aksesuar', desc: '5 numara, dikişli maç topu.' },
]

// Her şablonun kaç renkte satılacağı. Her ürünün KENDİ görseli olduğu için (renk uyumsuz fotoğraf olmasın)
// toplam ürün sayısı görsel bütçesine göre ~108 tutuldu (gereksinim: en az 100 ürün).
const COLORWAYS: Record<string, string[]> = {
  forma: ['yesil', 'beyaz'],
  tisort: ['yesil', 'beyaz', 'siyah'],
  ust: ['yesil', 'gri'],
  alt: ['siyah', 'yesil'],
  dis: ['siyah', 'yesil', 'antrasit'],
  bebek: ['yesil', 'beyaz'],
  ev: ['yesil', 'beyaz'],
  atki: ['yesil', 'beyaz'],
  aksesuar: ['yesil'],
}

function sizeList(kind: Template['sizes']): ProductSize[] {
  const list = kind === 'adult' ? ADULT : kind === 'kids' ? KIDS : kind === 'baby' ? BABY : []
  // Her bedenin %15 olasılıkla tükenmiş olması "stokta yok" durumunu gösterir
  return list.map((s) => ({ value: slugify(s), label: s, inStock: rand() > 0.15 }))
}

const products: Product[] = []
let id = 1001
const baseDate = new Date('2026-12-01T09:00:00Z').getTime()

for (const tpl of TEMPLATES) {
  const colorways = COLORWAYS[tpl.kind] ?? ['yesil']
  for (const colorValue of colorways) {
    // Toplam ~150 ürün: her şablon için renk sayısı kadar varyant ürün
    if (products.length >= 160) break
    const color = COLORS.find((c) => c.value === colorValue) as ProductColor
    const name = `${tpl.name} ${color.label}`.toLocaleUpperCase('tr-TR')
    const slug = slugify(`${tpl.name} ${color.label}`)
    const price = Math.round(between(tpl.price[0], tpl.price[1]) / 50) * 50
    const discounted = tpl.cats.includes('indirimli-urunler') || rand() < 0.12
    const sizes = sizeList(tpl.sizes)
    const cats = discounted && !tpl.cats.includes('indirimli-urunler') ? [...tpl.cats, 'indirimli-urunler'] : tpl.cats
    products.push({
      id: id++,
      slug,
      name,
      sku: `KS${String(id).padStart(5, '0')}`,
      price: discounted ? Math.round((price * 0.7) / 10) * 10 : price,
      oldPrice: discounted ? price : null,
      categories: ['urunler', ...cats],
      primaryCategory: tpl.cats[tpl.cats.length > 2 ? 2 : tpl.cats.length - 1] ?? tpl.cats[0] ?? 'urunler',
      brand: pick(tpl.brands),
      // Her ürünün kendi görseli var (dosya adı = ürün slug'ı, renk dahil). Ek galeri görselleri
      // (<slug>-2.webp, <slug>-3.webp...) dosya olarak eklenirse API onları otomatik galeriye katar.
      image: `/img/urunler/${slug}.webp`,
      gallery: [`/img/urunler/${slug}.webp`],
      type: sizes.length ? 'variable' : 'simple',
      sizes,
      colors: [color],
      inStock: rand() > 0.05,
      description: tpl.desc,
      info: [
        ['Renk', color.label],
        ...(sizes.length ? ([['Beden', sizes.map((s) => s.label).join(', ')]] as Array<[string, string]>) : []),
        ['Materyal', tpl.kind === 'ev' || tpl.kind === 'aksesuar' ? 'Karışık' : '%100 Polyester / Pamuk karışımı'],
      ],
      rating: Math.round((3.5 + rand() * 1.5) * 10) / 10,
      reviewCount: between(0, 40),
      salesCount: between(5, 900),
      createdAt: new Date(baseDate - between(0, 200) * 86400000).toISOString(),
      campaignIds: [],
      imageKind: tpl.kind,
    })
  }
}

// Kampanyalar
const campaigns: Campaign[] = [
  { id: 'c1', slug: 'indirimli-urunler', title: 'İndirimli Ürünler', subtitle: 'Seçili ürünlerde %30\'a varan indirim', banner: '/img/kampanya/indirimli-urunler.webp', discountRate: 30, startsAt: '2026-11-01', endsAt: '2027-01-31', productIds: products.filter((p) => p.oldPrice).map((p) => p.id) },
  { id: 'c2', slug: '1-alana-1-bedava', title: '1 Alana 1 Bedava', subtitle: 'Sepetteki ikinci tişört bizden', banner: '/img/kampanya/1-alana-1-bedava.webp', discountRate: 50, startsAt: '2026-12-01', endsAt: '2027-01-15', productIds: products.filter((p) => p.name.includes('TİŞÖRT')).slice(0, 16).map((p) => p.id) },
  { id: 'c3', slug: 'yeni-sezon', title: 'Yeni Sezon Ön Satış', subtitle: 'Yeni sezon formaları ön satışta', banner: '/img/kampanya/yeni-sezon.webp', discountRate: 0, startsAt: '2026-12-01', endsAt: '2027-02-28', productIds: products.filter((p) => p.categories.includes('yeni-sezon')).map((p) => p.id) },
  { id: 'c4', slug: 'kis-koleksiyonu', title: 'Kış Koleksiyonu', subtitle: 'Mont, yelek ve polarda soğuğa hazır ol', banner: '/img/kampanya/kis-koleksiyonu.webp', discountRate: 15, startsAt: '2026-11-15', endsAt: '2027-03-01', productIds: products.filter((p) => /MONT|YELEK|POLAR|BERE|ATKI/.test(p.name)).map((p) => p.id) },
]
for (const c of campaigns) for (const pid of c.productIds) products.find((p) => p.id === pid)?.campaignIds.push(c.id)

writeFileSync(resolve(OUT, 'products.json'), JSON.stringify(products, null, 1))
writeFileSync(resolve(OUT, 'brands.json'), JSON.stringify(BRANDS, null, 1))
writeFileSync(resolve(OUT, 'campaigns.json'), JSON.stringify(campaigns, null, 1))
console.log(`${products.length} ürün, ${BRANDS.length} marka, ${campaigns.length} kampanya yazıldı.`)
