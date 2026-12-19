import type { DocumentData, Firestore } from 'firebase/firestore'
import type { Address, AddressInput, CartItem, Order, Review, UserProfile } from '~/types'

type FirestoreModule = typeof import('firebase/firestore')
let loaded: Promise<{ f: FirestoreModule; db: Firestore }> | null = null

/**
 * Firestore koleksiyonları (güvenlik kuralları: firestore.rules):
 *   users/{uid}          profil
 *   carts/{uid}          sepet
 *   favorites/{uid}      favori ürün kimlikleri
 *   addresses/{id}       adresler (uid alanı ile sahiplik)
 *   orders/{id}          siparişler (uid alanı ile sahiplik)
 *   reviews/{id}         ürün yorumları (herkes okur, yalnızca sahibi yazar)
 * Firestore SDK'sı büyük olduğu için ilk kullanıldığı anda dinamik olarak yüklenir (ana pakete girmez).
 * Sorgularda orderBy kullanılmaz (bileşik indeks gerektirmesin diye); sıralama istemcide yapılır.
 */
export function useFirestore() {
  const { $firebase } = useNuxtApp()

  /** firebase/firestore modülünü ilk çağrıda yükler ve aynı örneği yeniden kullanır */
  function load() {
    const app = $firebase.app
    if (!app) return Promise.reject(Object.assign(new Error('Firebase yapılandırılmadı'), { code: 'not-configured' }))
    loaded ??= import('firebase/firestore').then((f) => {
      const db = f.getFirestore(app)
      if ($firebase.emulator) f.connectFirestoreEmulator(db, '127.0.0.1', 8080)
      return { f, db }
    })
    return loaded
  }
  const withId = <T>(id: string, data: DocumentData) => ({ id, ...data }) as T
  const byDateDesc = <T extends { createdAt: string }>(a: T, b: T) => b.createdAt.localeCompare(a.createdAt)

  // ---- users ----
  async function getProfile(uid: string): Promise<UserProfile | null> {
    const { f, db } = await load()
    const snap = await f.getDoc(f.doc(db, 'users', uid))
    return snap.exists() ? ({ uid, ...snap.data() } as UserProfile) : null
  }
  async function saveProfile(profile: UserProfile): Promise<void> {
    const { f, db } = await load()
    await f.setDoc(f.doc(db, 'users', profile.uid), { ...profile, updatedAt: f.serverTimestamp() }, { merge: true })
  }

  // ---- carts ----
  async function getCart(uid: string): Promise<CartItem[]> {
    const { f, db } = await load()
    const snap = await f.getDoc(f.doc(db, 'carts', uid))
    return snap.exists() ? ((snap.data().items ?? []) as CartItem[]) : []
  }
  async function saveCart(uid: string, items: CartItem[]): Promise<void> {
    const { f, db } = await load()
    await f.setDoc(f.doc(db, 'carts', uid), { uid, items, updatedAt: f.serverTimestamp() })
  }

  // ---- favorites ----
  async function getFavorites(uid: string): Promise<number[]> {
    const { f, db } = await load()
    const snap = await f.getDoc(f.doc(db, 'favorites', uid))
    return snap.exists() ? ((snap.data().productIds ?? []) as number[]) : []
  }
  async function saveFavorites(uid: string, productIds: number[]): Promise<void> {
    const { f, db } = await load()
    await f.setDoc(f.doc(db, 'favorites', uid), { uid, productIds, updatedAt: f.serverTimestamp() })
  }

  // ---- addresses ----
  async function listAddresses(uid: string): Promise<Address[]> {
    const { f, db } = await load()
    const snap = await f.getDocs(f.query(f.collection(db, 'addresses'), f.where('uid', '==', uid)))
    return snap.docs.map((d) => withId<Address>(d.id, d.data())).sort((a, b) => Number(b.isDefault) - Number(a.isDefault))
  }
  async function saveAddress(uid: string, input: AddressInput, id?: string): Promise<string> {
    const { f, db } = await load()
    const all = input.isDefault ? await listAddresses(uid) : []
    const batch = f.writeBatch(db)
    // Tek bir varsayılan adres olabilir
    for (const a of all) if (a.isDefault && a.id !== id) batch.update(f.doc(db, 'addresses', a.id), { isDefault: false })
    const ref = id ? f.doc(db, 'addresses', id) : f.doc(f.collection(db, 'addresses'))
    batch.set(ref, { ...input, uid })
    await batch.commit()
    return ref.id
  }
  async function deleteAddress(id: string): Promise<void> {
    const { f, db } = await load()
    await f.deleteDoc(f.doc(db, 'addresses', id))
  }

  // ---- orders ----
  async function listOrders(uid: string): Promise<Order[]> {
    const { f, db } = await load()
    const snap = await f.getDocs(f.query(f.collection(db, 'orders'), f.where('uid', '==', uid)))
    return snap.docs.map((d) => withId<Order>(d.id, d.data())).sort(byDateDesc)
  }
  async function getOrder(id: string): Promise<Order | null> {
    const { f, db } = await load()
    const snap = await f.getDoc(f.doc(db, 'orders', id))
    return snap.exists() ? withId<Order>(snap.id, snap.data()) : null
  }
  async function createOrder(order: Omit<Order, 'id'>): Promise<string> {
    const { f, db } = await load()
    const ref = await f.addDoc(f.collection(db, 'orders'), order)
    return ref.id
  }
  async function cancelOrder(id: string): Promise<void> {
    const { f, db } = await load()
    await f.updateDoc(f.doc(db, 'orders', id), { status: 'iptal' })
  }

  // ---- reviews ----
  async function listReviewsByProduct(productId: number): Promise<Review[]> {
    const { f, db } = await load()
    const snap = await f.getDocs(f.query(f.collection(db, 'reviews'), f.where('productId', '==', productId)))
    return snap.docs.map((d) => withId<Review>(d.id, d.data())).sort(byDateDesc)
  }
  async function listReviewsByUser(uid: string): Promise<Review[]> {
    const { f, db } = await load()
    const snap = await f.getDocs(f.query(f.collection(db, 'reviews'), f.where('uid', '==', uid)))
    return snap.docs.map((d) => withId<Review>(d.id, d.data())).sort(byDateDesc)
  }
  async function addReview(review: Omit<Review, 'id'>): Promise<string> {
    const { f, db } = await load()
    const ref = await f.addDoc(f.collection(db, 'reviews'), review)
    return ref.id
  }
  async function deleteReview(id: string): Promise<void> {
    const { f, db } = await load()
    await f.deleteDoc(f.doc(db, 'reviews', id))
  }

  return {
    getProfile, saveProfile, getCart, saveCart, getFavorites, saveFavorites,
    listAddresses, saveAddress, deleteAddress,
    listOrders, getOrder, createOrder, cancelOrder,
    listReviewsByProduct, listReviewsByUser, addReview, deleteReview,
  }
}
