import type { PaginationMeta, ProductQuery, ProductSummary, SortKey } from '~/types'

export const SORT_OPTIONS: Array<{ key: SortKey; label: string }> = [
  { key: 'popularity', label: 'En çok satılana göre sırala' },
  { key: 'rating', label: 'Ortalama puana göre sırala' },
  { key: 'date', label: 'En yeniye göre sırala' },
  { key: 'price', label: 'Fiyata göre sırala: Düşükten yükseğe' },
  { key: 'price-desc', label: 'Fiyata göre sırala: Yüksekten düşüğe' },
]
export const PER_PAGE_OPTIONS = [25, 50, 75, 100]
export const PRICE_RANGES = [
  { key: '0-1000', label: '0₺ - 1.000₺', min: 0, max: 1000 },
  { key: '1000-2000', label: '1.000₺ - 2.000₺', min: 1000, max: 2000 },
  { key: '2000-3000', label: '2.000₺ - 3.000₺', min: 2000, max: 3000 },
  { key: '3000-100000', label: '3.000₺ +', min: 3000, max: 100000 },
]

/**
 * Listeleme sayfalarının ortak mantığı: URL sorgusu (beden, fiyat, sıralama, sayfa) ↔ API sorgusu.
 * Filtreler URL'de tutulduğu için sayfa yenilenince ve paylaşılınca korunur; SSR'da da aynı sonuç üretilir.
 */
export function useProducts(base: MaybeRefOrGetter<Pick<ProductQuery, 'category' | 'brand' | 'campaign' | 'q'>>) {
  const route = useRoute()
  const router = useRouter()
  const api = useApi()

  const str = (v: unknown) => (typeof v === 'string' ? v : '')
  const sizes = computed(() => str(route.query.beden).split(',').filter(Boolean))
  const price = computed(() => str(route.query.fiyat))
  const sort = computed<SortKey>(() => (SORT_OPTIONS.some((s) => s.key === route.query.sirala) ? (route.query.sirala as SortKey) : 'date'))
  const perPage = computed(() => (PER_PAGE_OPTIONS.includes(Number(route.query.goster)) ? Number(route.query.goster) : 25))
  const page = computed(() => Math.max(1, Number.parseInt(str(route.query.sayfa) || '1', 10) || 1))

  const query = computed<ProductQuery>(() => {
    const range = PRICE_RANGES.find((r) => r.key === price.value)
    return {
      ...toValue(base),
      sizes: sizes.value.join(',') || undefined,
      minPrice: range?.min,
      maxPrice: range?.max,
      sort: sort.value,
      page: page.value,
      limit: perPage.value,
    }
  })

  // Anahtar reaktif: sorgu değişince yeni anahtarla otomatik yeniden istek atılır (Nuxt 3.17+)
  const key = computed(() => `products:${JSON.stringify(query.value)}`)
  const request = useAsyncData(key, async () => {
    const res = await api.get<ProductSummary[]>('/products', { ...query.value })
    return { items: res.data, meta: res.meta as PaginationMeta }
  })
  const { data, status, error, refresh } = request
  /** Sayfalar SSR'da veriyi beklemek için `await listing.ready()` çağırır */
  const ready = async () => { await request }

  /** URL sorgusunu günceller; filtre değişince sayfa 1'e döner */
  function update(patch: Record<string, string | undefined>, keepPage = false) {
    const next: Record<string, string> = {}
    for (const [k, v] of Object.entries({ ...route.query, ...patch })) if (typeof v === 'string' && v) next[k] = v
    if (!keepPage) delete next.sayfa
    router.push({ query: next })
  }

  const toggleSize = (value: string) => {
    const next = sizes.value.includes(value) ? sizes.value.filter((s) => s !== value) : [...sizes.value, value]
    update({ beden: next.join(',') || undefined })
  }
  const setPrice = (key: string) => update({ fiyat: price.value === key ? undefined : key })
  const setSort = (key: string) => update({ sirala: key })
  const setPerPage = (n: string) => update({ goster: n })
  const goToPage = (n: number) => update({ sayfa: String(n) }, true)
  const clearFilters = () => update({ beden: undefined, fiyat: undefined })

  return {
    data, status, error, refresh, ready,
    sizes, price, sort, perPage, page,
    toggleSize, setPrice, setSort, setPerPage, goToPage, clearFilters,
  }
}
