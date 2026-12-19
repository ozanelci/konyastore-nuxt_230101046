import { defineStore } from 'pinia'
import type { Category, MenuItem } from '~/types'

/** Menü ve kategori adları: header, footer, mobil menü ve breadcrumb'lar ortak kullanır */
export const useCatalogStore = defineStore('catalog', () => {
  const menu = ref<MenuItem[]>([])
  const categories = ref<Category[]>([])
  const loaded = ref(false)

  const categoryNames = computed(() => {
    const map = new Map<string, string>([['urunler', 'Tüm Ürünler']])
    const walk = (nodes: Category[]) => nodes.forEach((n) => { if (!map.has(n.slug)) map.set(n.slug, n.name); walk(n.children) })
    walk(categories.value)
    return map
  })
  const categoryName = (slug: string) => categoryNames.value.get(slug) ?? slug

  /** SSR sırasında bir kez yüklenir; Pinia durumu istemciye aktarıldığı için tekrar istek atılmaz */
  async function fetchNavigation() {
    if (loaded.value) return
    const api = useApi()
    const [m, c] = await Promise.all([api.getData<MenuItem[]>('/menu'), api.getData<Category[]>('/categories')])
    menu.value = m
    categories.value = c
    loaded.value = true
  }

  return { menu, categories, loaded, categoryName, fetchNavigation }
})
