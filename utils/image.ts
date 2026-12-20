/**
 * Yapay zekâ görselleri iki boyutta üretilir (scripts/gorselleri-isle.ts): asıl dosya ve yarı genişlikte "-k" kopyası.
 * Tarayıcı ekrandaki boyuta göre küçüğünü seçer; mobilde ürün kartı 900 px yerine 450 px'lik dosyayı indirir.
 * Genişlikler scripts/gorseller/liste.ts ile aynıdır (tests/gorseller.test.ts denetler).
 */
const KLASOR_GENISLIK: Record<string, number> = {
  urunler: 900, forma: 900, banner: 1920, instagram: 1080, kampanya: 1600, magaza: 1320, hakkimizda: 1335,
}
const DOSYA_GENISLIK: Record<string, number> = {
  'banner/kategori-erkek': 1080, 'banner/kategori-kadin': 1080, 'banner/kategori-cocuk': 1080,
  'banner/popup-1-alana-1-bedava': 1080,
  'hakkimizda/istatistik-deneyim': 890, 'hakkimizda/istatistik-magaza': 890,
  'hakkimizda/istatistik-urun': 890, 'hakkimizda/istatistik-memnuniyet': 890,
}

/** Görselin asıl genişliği; küçük kopyası olmayan dosyalarda (svg, yer tutucu) undefined */
export function imageWidth(src: string): number | undefined {
  const m = /^\/img\/([a-z-]+)\/([a-z0-9-]+)\.webp$/.exec(src)
  if (!m) return undefined
  return DOSYA_GENISLIK[`${m[1]}/${m[2]}`] ?? KLASOR_GENISLIK[m[1] as string]
}

/** "/img/urunler/x-k.webp 450w, /img/urunler/x.webp 900w" */
export function imageSrcset(src: string): string | undefined {
  const w = imageWidth(src)
  if (!w) return undefined
  return `${src.replace(/\.webp$/, '-k.webp')} ${Math.round(w / 2)}w, ${src} ${w}w`
}
