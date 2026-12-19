/**
 * Firebase örnek verisi: test kullanıcısı + profil, 2 adres, 2 sipariş, 2 yorum, favoriler ve sepet.
 * Çalıştırma: .env dosyasını doldurduktan sonra `npm run seed`
 *
 * Yönetici (admin) anahtarı gerekmez: istemci SDK'sıyla test kullanıcısı olarak oturum açılır ve
 * firestore.rules kurallarına uyan yazmalar yapılır. Komut tekrar çalıştırılabilir (aynı belgeleri günceller).
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { initializeApp } from 'firebase/app'
import { connectAuthEmulator, createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth'
import { connectFirestoreEmulator, doc, getDoc, getFirestore, setDoc, updateDoc } from 'firebase/firestore'
import type { AddressInput, CartTotals, Order, OrderLine, Product, Review, UserProfile } from '../types'

const env = (key: string): string => {
  const value = process.env[key]
  if (!value) {
    console.error(`✖ ${key} tanımlı değil. .env.example dosyasını .env olarak kopyalayıp doldurun.`)
    process.exit(1)
  }
  return value
}

const app = initializeApp({
  apiKey: env('NUXT_PUBLIC_FIREBASE_API_KEY'),
  authDomain: env('NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN'),
  projectId: env('NUXT_PUBLIC_FIREBASE_PROJECT_ID'),
  storageBucket: process.env.NUXT_PUBLIC_FIREBASE_STORAGE_BUCKET ?? '',
  messagingSenderId: process.env.NUXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? '',
  appId: env('NUXT_PUBLIC_FIREBASE_APP_ID'),
})
const auth = getAuth(app)
const db = getFirestore(app)
// NUXT_PUBLIC_FIREBASE_USE_EMULATOR=true → yerel emülatöre yazılır (npm run emulators)
if (process.env.NUXT_PUBLIC_FIREBASE_USE_EMULATOR === 'true') {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
  connectFirestoreEmulator(db, '127.0.0.1', 8080)
  console.log('i Firebase Emulator kullanılıyor (Auth 9099, Firestore 8080)')
}

const email = process.env.SEED_USER_EMAIL ?? 'test@konyastore.dev'
const password = process.env.SEED_USER_PASSWORD ?? 'Test1234!'

const products = JSON.parse(readFileSync(resolve(import.meta.dirname, '../server-api/data/products.json'), 'utf8')) as Product[]
const pick = (i: number): Product => products[i % products.length] as Product

async function signInOrCreate() {
  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(cred.user, { displayName: 'Test Kullanıcı' })
    console.log(`✔ Test kullanıcısı oluşturuldu: ${email}`)
    return cred.user
  } catch (e) {
    if ((e as { code?: string }).code !== 'auth/email-already-in-use') throw e
    const cred = await signInWithEmailAndPassword(auth, email, password)
    console.log(`✔ Var olan test kullanıcısıyla giriş yapıldı: ${email}`)
    return cred.user
  }
}

function line(p: Product, quantity: number, size: string | null): OrderLine {
  return { productId: p.id, name: p.name, image: p.image, size, color: null, quantity, unitPrice: p.price, total: p.price * quantity, customPrint: null }
}
function totals(lines: OrderLine[], shipping: number): CartTotals {
  const subtotal = lines.reduce((s, l) => s + l.total, 0)
  return { count: lines.reduce((n, l) => n + l.quantity, 0), subtotal, discount: 0, shipping, total: subtotal + shipping }
}

async function main() {
  const user = await signInOrCreate()
  const uid = user.uid
  const now = new Date()
  const daysAgo = (d: number) => new Date(now.getTime() - d * 86_400_000).toISOString()

  const profile: UserProfile = { uid, email, firstName: 'Test', lastName: 'Kullanıcı', phone: '5550000000', createdAt: daysAgo(30) }
  await setDoc(doc(db, 'users', uid), profile, { merge: true })

  const home: AddressInput = {
    title: 'Ev', firstName: 'Test', lastName: 'Kullanıcı', phone: '5550000000', city: 'Konya', district: 'Selçuklu',
    line1: 'Örnek Mahallesi, Deneme Sokak No: 1 Daire: 2', postalCode: '42000', isDefault: true,
  }
  const work: AddressInput = { ...home, title: 'İş', district: 'Meram', line1: 'Örnek İş Merkezi, Kat 3 No: 12', postalCode: '42090', isDefault: false }
  await setDoc(doc(db, 'addresses', `${uid}-ev`), { ...home, uid })
  await setDoc(doc(db, 'addresses', `${uid}-is`), { ...work, uid })

  const l1 = [line(pick(0), 1, 'M'), line(pick(40), 2, null)]
  const l2 = [line(pick(12), 1, 'L')]
  // Güvenlik kuralları istemcinin yalnızca "hazırlanıyor" durumunda sipariş açmasına ve onu "iptal"e çekmesine izin verir
  // ("kargoda" / "teslim edildi" durumlarını mağaza tarafı değiştirir). Bu yüzden 2. sipariş açılıp iptal edilir.
  const orders: Array<Omit<Order, 'id'> & { key: string; cancel: boolean }> = [
    { key: 'ornek-1', cancel: false, uid, orderNo: 'KS2026-100001', status: 'hazirlaniyor', lines: l1, address: home, email, shippingMethod: 'Standart Kargo', paymentMethod: 'kart', coupon: null, totals: totals(l1, 0), createdAt: daysAgo(1) },
    { key: 'ornek-2', cancel: true, uid, orderNo: 'KS2026-100002', status: 'hazirlaniyor', lines: l2, address: work, email, shippingMethod: 'Hızlı Kargo', paymentMethod: 'kapida', coupon: null, totals: totals(l2, 250), createdAt: daysAgo(12) },
  ]
  for (const { key, cancel, ...order } of orders) {
    const ref = doc(db, 'orders', `${uid}-${key}`)
    // Tekrar çalıştırmada var olan sipariş yeniden yazılmaz (kurallar sipariş güncellemeyi yalnızca iptal için açar)
    if ((await getDoc(ref)).exists()) continue
    await setDoc(ref, order)
    if (cancel) await updateDoc(ref, { status: 'iptal' })
  }

  const reviews: Array<Omit<Review, 'id'>> = [
    { uid, productId: pick(0).id, productSlug: pick(0).slug, productName: pick(0).name, authorName: 'Test K.', rating: 5, text: 'Kumaşı kaliteli, beden tablosuna göre aldım ve tam oldu.', createdAt: daysAgo(8) },
    { uid, productId: pick(40).id, productSlug: pick(40).slug, productName: pick(40).name, authorName: 'Test K.', rating: 4, text: 'Kargo hızlıydı, ürün fotoğraftaki gibi geldi.', createdAt: daysAgo(7) },
  ]
  for (const [i, r] of reviews.entries()) {
    const ref = doc(db, 'reviews', `${uid}-yorum-${i + 1}`)
    if (!(await getDoc(ref)).exists()) await setDoc(ref, r)
  }

  await setDoc(doc(db, 'favorites', uid), { uid, productIds: [pick(3).id, pick(25).id, pick(60).id] })
  await setDoc(doc(db, 'carts', uid), { uid, items: [] })

  console.log('✔ Örnek veriler yazıldı: users, addresses (2), orders (2: hazırlanıyor + iptal), reviews (2), favorites, carts')
  await signOut(auth)
  process.exit(0)
}

main().catch((e: unknown) => {
  console.error('✖ Örnek veri yazılamadı:', e instanceof Error ? e.message : e)
  process.exit(1)
})
