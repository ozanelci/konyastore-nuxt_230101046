/**
 * Renkli ürün yer tutucuları üretir: public/img/placeholder/<tür>.svg şablonundan
 * ürünlerin kullandığı her renk için <tür>-<renk>.svg dosyası yazar.
 * Böylece yapay zeka görselleri eklenmeden önce de "Beyaz" ürün beyaz, "Siyah" ürün siyah görünür.
 * Çalıştırma: npx tsx scripts/generate-placeholders.ts  (npm run data bunu da çalıştırır)
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import type { Product } from '../types'

const DIR = resolve(import.meta.dirname, '../public/img/placeholder')
const products = JSON.parse(readFileSync(resolve(import.meta.dirname, '../server-api/data/products.json'), 'utf8')) as Product[]
const BRAND = '#13875a'

const combos = new Map<string, string>()
for (const p of products) {
  const c = p.colors[0]
  if (c) combos.set(`${p.imageKind}-${c.value}`, c.hex)
}

for (const [file, hex] of combos) {
  const kind = file.slice(0, file.lastIndexOf('-'))
  let svg = readFileSync(resolve(DIR, `${kind}.svg`), 'utf8')
  const light = hex.toLowerCase() === '#ffffff'
  // Ürün gövdesi marka yeşiliyle çizildi; onu ürünün rengiyle değiştir
  svg = svg.replace(`fill="${BRAND}" opacity=".85"`, light
    ? `fill="#ffffff" stroke="#b5c4bc" stroke-width="4"`
    : `fill="${hex}" opacity=".9"`)
  // Beyaz üründe beyaz yaka/detay çizgileri görünmez; marka yeşiline çevir
  if (light) svg = svg.replaceAll('stroke="#fff"', `stroke="${BRAND}"`).replaceAll('fill="#fff"', `fill="${BRAND}"`)
  writeFileSync(resolve(DIR, `${file}.svg`), svg)
}
console.log(`${combos.size} renkli yer tutucu yazıldı.`)
