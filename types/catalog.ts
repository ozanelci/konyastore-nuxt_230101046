// Katalog tipleri: Express API (server-api) ve Nuxt ön yüzü aynı tipleri kullanır.

export type ProductType = 'simple' | 'variable'

export interface ProductSize {
  value: string
  label: string
  inStock: boolean
}

export interface ProductColor {
  value: string
  label: string
  hex: string
}

export interface Product {
  id: number
  slug: string
  name: string
  sku: string
  price: number
  oldPrice: number | null
  categories: string[]
  /** Breadcrumb'da gösterilen ana kategori */
  primaryCategory: string
  brand: string
  image: string
  gallery: string[]
  type: ProductType
  sizes: ProductSize[]
  colors: ProductColor[]
  inStock: boolean
  description: string
  info: Array<[string, string]>
  rating: number
  reviewCount: number
  salesCount: number
  createdAt: string
  campaignIds: string[]
  /** Görsel yoksa hangi yer tutucu siluetin gösterileceği (forma, tisort, ev ...) */
  imageKind: string
}

/** Liste/kart görünümü için hafif ürün özeti */
export type ProductSummary = Pick<
  Product,
  'id' | 'slug' | 'name' | 'sku' | 'price' | 'oldPrice' | 'image' | 'type' | 'inStock' | 'brand' | 'rating' | 'reviewCount'
>

export interface Category {
  slug: string
  name: string
  icon: string | null
  parent: string | null
  highlight?: boolean
  children: Category[]
}

export interface Brand {
  slug: string
  name: string
  logo: string
  banner: string
  description: string
  productCount: number
}

export interface Campaign {
  id: string
  slug: string
  title: string
  subtitle: string
  banner: string
  discountRate: number
  startsAt: string
  endsAt: string
  productIds: number[]
}

export type BannerPlacement = 'hero' | 'category-strip' | 'slider' | 'popup' | 'closing'

export interface Banner {
  id: string
  placement: BannerPlacement
  image: string
  title: string
  subtitle: string
  link: string
}

export interface MenuItem {
  slug: string
  name: string
  link: string
  icon: string | null
  highlight?: boolean
  children?: MenuItem[]
}

export interface HomeTabs {
  newest: ProductSummary[]
  bestsellers: ProductSummary[]
  featured: ProductSummary[]
}

export interface SearchSuggestion {
  products: ProductSummary[]
  categories: Array<Pick<Category, 'slug' | 'name'>>
  popular: string[]
}

export type SortKey = 'popularity' | 'rating' | 'date' | 'price' | 'price-desc'

/** /api/products uç noktasının kabul ettiği sorgu parametreleri */
export interface ProductQuery {
  category?: string
  brand?: string
  campaign?: string
  q?: string
  sizes?: string
  minPrice?: number
  maxPrice?: number
  inStock?: boolean
  sort?: SortKey
  page?: number
  limit?: number
}

export interface StoreLocation {
  slug: string
  name: string
  image: string
  address: string
  phone: string
  email: string
  hours: string
  mapQuery: string
}

export interface FaqItem {
  question: string
  answer: string[]
}

export interface InfoPage {
  slug: string
  title: string
  updatedAt: string
  blocks: string[]
}

export interface ShippingMethod {
  id: 'kargo' | 'hizli-kargo' | 'magaza'
  name: string
  description: string
  price: number
  freeOver: number | null
  estimatedDays: string
}

/** Forma tasarla sayfasındaki forma şablonu (ön görsel + isim/numara basılacak arka görsel) */
export interface JerseyTemplate {
  id: number
  name: string
  image: string
  back: string
  basePrice: number
  printFee: number
}

/** Hakkımızda sayfası içeriği. lines: [metin, vurgulu mu] — başlıklar satır satır, dolu/dış hatlı yazılır */
export interface AboutContent {
  hero: { lines: Array<[string, boolean]>; text: string }
  blocks: Array<{ lines: Array<[string, boolean]>; text: string; image: string | null; imageAlt: string }>
  story: string[]
  values: Array<{ title: string; text: string }>
  /** quality: [metin, vurgulu mu] parçaları (vurgulu kısım dış hatlı yeşil yazılır) */
  banner: { title: string; subtitle: string; quality: Array<[string, boolean]>; text: string }
  stats: Array<{ label: string; value: number; prefix: string; suffix: string; image: string; imageAlt: string }>
}
