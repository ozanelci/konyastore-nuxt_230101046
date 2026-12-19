import {
  addDoc, collection, deleteDoc, doc, getDoc, getDocs, query, serverTimestamp, setDoc, updateDoc, where, writeBatch,
  type DocumentData, type Firestore,
} from 'firebase/firestore'
import type { Address, AddressInput, CartItem, Order, Review, UserProfile } from '~/types'

/**
 * Firestore koleksiyonları (güvenlik kuralları: firestore.rules):
 *   users/{uid}          profil
 *   carts/{uid}          sepet
 *   favorites/{uid}      favori ürün kimlikleri
 *   addresses/{id}       adresler (uid alanı ile sahiplik)
 *   orders/{id}          siparişler (uid alanı ile sahiplik)
 *   reviews/{id}         ürün yorumları (herkes okur, yalnızca sahibi yazar)
 * Sorgularda orderBy kullanılmaz (bileşik indeks gerektirmesin diye); sıralama istemcide yapılır.
 */
export function useFirestore() {
  const { $firebase } = useNuxtApp()

  function db(): Firestore {
    if (!$firebase.db) throw Object.assign(new Error('Firebase yapılandırılmadı'), { code: 'not-configured' })
    return $firebase.db
  }
  const withId = <T>(id: string, data: DocumentData) => ({ id, ...data }) as T
  const byDateDesc = <T extends { createdAt: string }>(a: T, b: T) => b.createdAt.localeCompare(a.createdAt)

  return {
    // ---- users ----
    async getProfile(uid: string): Promise<UserProfile | null> {
      const snap = await getDoc(doc(db(), 'users', uid))
      return snap.exists() ? ({ uid, ...snap.data() } as UserProfile) : null
    },
    saveProfile: (profile: UserProfile) => setDoc(doc(db(), 'users', profile.uid), { ...profile, updatedAt: serverTimestamp() }, { merge: true }),

    // ---- carts ----
    async getCart(uid: string): Promise<CartItem[]> {
      const snap = await getDoc(doc(db(), 'carts', uid))
      return snap.exists() ? ((snap.data().items ?? []) as CartItem[]) : []
    },
    saveCart: (uid: string, items: CartItem[]) => setDoc(doc(db(), 'carts', uid), { uid, items, updatedAt: serverTimestamp() }),

    // ---- favorites ----
    async getFavorites(uid: string): Promise<number[]> {
      const snap = await getDoc(doc(db(), 'favorites', uid))
      return snap.exists() ? ((snap.data().productIds ?? []) as number[]) : []
    },
    saveFavorites: (uid: string, productIds: number[]) => setDoc(doc(db(), 'favorites', uid), { uid, productIds, updatedAt: serverTimestamp() }),

    // ---- addresses ----
    async listAddresses(uid: string): Promise<Address[]> {
      const snap = await getDocs(query(collection(db(), 'addresses'), where('uid', '==', uid)))
      return snap.docs.map((d) => withId<Address>(d.id, d.data())).sort((a, b) => Number(b.isDefault) - Number(a.isDefault))
    },
    async saveAddress(uid: string, input: AddressInput, id?: string): Promise<string> {
      const all = input.isDefault ? await this.listAddresses(uid) : []
      const batch = writeBatch(db())
      // Tek bir varsayılan adres olabilir
      for (const a of all) if (a.isDefault && a.id !== id) batch.update(doc(db(), 'addresses', a.id), { isDefault: false })
      const ref = id ? doc(db(), 'addresses', id) : doc(collection(db(), 'addresses'))
      batch.set(ref, { ...input, uid })
      await batch.commit()
      return ref.id
    },
    deleteAddress: (id: string) => deleteDoc(doc(db(), 'addresses', id)),

    // ---- orders ----
    async listOrders(uid: string): Promise<Order[]> {
      const snap = await getDocs(query(collection(db(), 'orders'), where('uid', '==', uid)))
      return snap.docs.map((d) => withId<Order>(d.id, d.data())).sort(byDateDesc)
    },
    async getOrder(id: string): Promise<Order | null> {
      const snap = await getDoc(doc(db(), 'orders', id))
      return snap.exists() ? withId<Order>(snap.id, snap.data()) : null
    },
    async createOrder(order: Omit<Order, 'id'>): Promise<string> {
      const ref = await addDoc(collection(db(), 'orders'), order)
      return ref.id
    },
    cancelOrder: (id: string) => updateDoc(doc(db(), 'orders', id), { status: 'iptal' }),

    // ---- reviews ----
    async listReviewsByProduct(productId: number): Promise<Review[]> {
      const snap = await getDocs(query(collection(db(), 'reviews'), where('productId', '==', productId)))
      return snap.docs.map((d) => withId<Review>(d.id, d.data())).sort(byDateDesc)
    },
    async listReviewsByUser(uid: string): Promise<Review[]> {
      const snap = await getDocs(query(collection(db(), 'reviews'), where('uid', '==', uid)))
      return snap.docs.map((d) => withId<Review>(d.id, d.data())).sort(byDateDesc)
    },
    async addReview(review: Omit<Review, 'id'>): Promise<string> {
      const ref = await addDoc(collection(db(), 'reviews'), review)
      return ref.id
    },
    deleteReview: (id: string) => deleteDoc(doc(db(), 'reviews', id)),
  }
}
