import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

const PUBLIC_DIR = resolve(import.meta.dirname, '../../public')
const EXTENSIONS = ['.webp', '.jpg', '.jpeg', '.png', '.avif', '.svg']

/**
 * Veride yazan görsel yolu (ör. /img/urunler/x-1.webp) public/ altında varsa onu döndürür.
 * Aynı adla farklı uzantıda bir dosya varsa (x-1.jpg gibi) onu kullanır.
 * Hiçbiri yoksa ilgili yer tutucu SVG'ye düşer. Böylece yapay zekayla üretilen görseller
 * public/img/... altına doğru adla konduğunda API yeniden başlatılınca kendiliğinden görünür.
 */
export function resolveImage(path: string, placeholder: string): string {
  if (!path) return placeholder
  const base = path.replace(/\.[a-z]+$/i, '')
  for (const ext of EXTENSIONS) {
    if (existsSync(resolve(PUBLIC_DIR, `.${base}${ext}`))) return `${base}${ext}`
  }
  return placeholder
}

export const placeholder = (kind: string) => `/img/placeholder/${kind}.svg`

/** Ürün yer tutucusu: ürün türü + renk (ör. forma-beyaz.svg) — fotoğraf gelene kadar bile renk doğru görünür. */
export const productPlaceholder = (kind: string, color?: string) => {
  const file = color ? `${kind}-${color}` : kind
  return existsSync(resolve(PUBLIC_DIR, `img/placeholder/${file}.svg`)) ? placeholder(file) : placeholder(kind)
}

/**
 * Ürün galerisi: ana görsel + diskte bulunan ek görseller (<slug>-2, <slug>-3 ... <slug>-6).
 * Ek görseller isteğe bağlıdır; eklenmemişse galeri yalnızca ana görselden oluşur.
 */
export function resolveGallery(main: string, fallback: string): string[] {
  const list = [resolveImage(main, fallback)]
  const base = main.replace(/\.[a-z]+$/i, '')
  for (let i = 2; i <= 6; i++) {
    const extra = resolveImage(`${base}-${i}.webp`, '')
    if (!extra) break
    list.push(extra)
  }
  return list
}
