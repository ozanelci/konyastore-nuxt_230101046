// Firebase (Auth + Firestore) tarafındaki kullanıcıya özel veri tipleri.

export interface UserProfile {
  uid: string
  email: string
  firstName: string
  lastName: string
  phone: string
  createdAt: string
}

export interface Address {
  id: string
  uid: string
  title: string
  firstName: string
  lastName: string
  phone: string
  city: string
  district: string
  line1: string
  postalCode: string
  isDefault: boolean
}

export type AddressInput = Omit<Address, 'id' | 'uid'>

export interface CartItem {
  /** productId + beden + renk + baskı bilgisinden üretilen benzersiz satır anahtarı */
  key: string
  productId: number
  slug: string | null
  name: string
  image: string
  unitPrice: number
  quantity: number
  size: string | null
  color: string | null
  /** Forma baskısı: sırt ismi, numara, sponsor logosu ve birim fiyata eklenen ücret (eski kayıtlarda sponsor yok) */
  customPrint: { name: string; number: string; extra: number; sponsor?: boolean } | null
}

export interface CartTotals {
  count: number
  subtotal: number
  discount: number
  shipping: number
  total: number
}

export type OrderStatus = 'hazirlaniyor' | 'kargoda' | 'teslim-edildi' | 'iptal'

export type PaymentMethod = 'kart' | 'kapida' | 'havale'

export interface OrderLine {
  productId: number
  name: string
  image: string
  size: string | null
  color: string | null
  quantity: number
  unitPrice: number
  total: number
  customPrint: CartItem['customPrint']
}

export interface Order {
  id: string
  uid: string
  orderNo: string
  status: OrderStatus
  lines: OrderLine[]
  address: AddressInput
  email: string
  shippingMethod: string
  paymentMethod: PaymentMethod
  coupon: string | null
  totals: CartTotals
  createdAt: string
}

export interface Review {
  id: string
  uid: string
  productId: number
  productSlug: string
  productName: string
  authorName: string
  rating: number
  text: string
  createdAt: string
}

export interface FavoriteList {
  uid: string
  productIds: number[]
}
