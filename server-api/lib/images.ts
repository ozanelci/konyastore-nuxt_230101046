import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

const PUBLIC_DIR = resolve(import.meta.dirname, '../../public')
const EXTENSIONS = ['.webp', '.jpg', '.jpeg', '.png', '.avif']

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
