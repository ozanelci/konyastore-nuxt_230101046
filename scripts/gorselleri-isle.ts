/**
 * gorseller-ham/ klasörüne atılan yapay zekâ görsellerini siteye yerleştirir.
 *
 * - Dosya adı GORSEL-LISTESI.md'deki "Dosya adı" ile aynı olmalı (uzantı serbest: png, jpg, jpeg, webp).
 * - Her görsel hedef boyuta ortadan kırpılır (cover), .webp (kalite 80) olarak public/img/... altına yazılır;
 *   yanına mobil için yarı genişlikte "-k" kopyası da yazılır (srcset, bkz. utils/image.ts).
 * - Eksik kalan ve listede olmayan (adı yanlış yazılmış) dosyalar raporlanır.
 *
 * Çalıştırma: npm run gorseller   (isteğe bağlı: npm run gorseller -- --kaynak D:/indirilenler)
 */
import { existsSync, mkdirSync, readdirSync } from 'node:fs'
import { dirname, extname, parse, resolve } from 'node:path'
import sharp from 'sharp'
import { gorselListesi } from './gorseller/liste'

const ROOT = resolve(import.meta.dirname, '..')
const argIndex = process.argv.indexOf('--kaynak')
const KAYNAK = argIndex > -1 && process.argv[argIndex + 1] ? resolve(process.argv[argIndex + 1] as string) : resolve(ROOT, 'gorseller-ham')
const UZANTILAR = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif'])

if (!existsSync(KAYNAK)) {
  mkdirSync(KAYNAK, { recursive: true })
  console.log(`"${KAYNAK}" klasörü oluşturuldu. Ürettiğin görselleri bu klasöre atıp komutu tekrar çalıştır.`)
  process.exit(0)
}

const liste = gorselListesi()
const hedefler = new Map(liste.map((g) => [g.ad, g]))
const dosyalar = readdirSync(KAYNAK).filter((f) => UZANTILAR.has(extname(f).toLowerCase()))

let islenen = 0
const tanimsiz: string[] = []
for (const dosya of dosyalar) {
  // "Futbol-Topu-Yesil (1).png" gibi indirme adlarını da tanı
  const ad = parse(dosya).name.toLowerCase().replace(/\s*\(\d+\)$/, '').trim()
  const g = hedefler.get(ad)
  if (!g) { tanimsiz.push(dosya); continue }
  const cikti = resolve(ROOT, 'public', g.hedef)
  mkdirSync(dirname(cikti), { recursive: true })
  const kirpilmis = sharp(resolve(KAYNAK, dosya))
    .rotate()
    .resize(g.genislik, g.yukseklik, { fit: 'cover', position: 'centre' })
  await kirpilmis.clone().webp({ quality: 80 }).toFile(cikti)
  // Yarı genişlikte "-k" kopyası: küçük ekranlarda srcset ile bu indirilir (utils/image.ts)
  await kirpilmis.clone()
    .resize(Math.round(g.genislik / 2), Math.round(g.yukseklik / 2))
    .webp({ quality: 78 })
    .toFile(cikti.replace(/\.webp$/, '-k.webp'))
  islenen++
  console.log(`✔ ${dosya} → public/${g.hedef} (+ -k)`)
}

const eksik = liste.filter((g) => !g.istege && !existsSync(resolve(ROOT, 'public', g.hedef)))
console.log(`\n${islenen} görsel işlendi.`)
if (tanimsiz.length) {
  console.log(`\nListede olmayan ${tanimsiz.length} dosya (adını GORSEL-LISTESI.md'deki "Dosya adı" ile aynı yap):`)
  tanimsiz.forEach((f) => console.log(`  - ${f}`))
}
if (eksik.length) {
  console.log(`\nHenüz eklenmemiş ${eksik.length} zorunlu görsel (bunlar sitede yer tutucu olarak görünür):`)
  eksik.forEach((g) => console.log(`  - ${g.ad}  [${g.arac}]`))
} else {
  console.log('\nTüm zorunlu görseller yerinde.')
}
console.log('\nGörsellerin sitede görünmesi için API\'yi yeniden başlat (npm run api).')
