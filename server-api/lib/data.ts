import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import type {
  AboutContent, Banner, Brand, Campaign, Category, FaqItem, InfoPage, MenuItem, Product, ProductSummary, JerseyTemplate, ShippingMethod, StoreLocation,
} from '../../types'
import { placeholder, productPlaceholder, resolveGallery, resolveImage } from './images'

const DATA_DIR = resolve(import.meta.dirname, '../data')
const load = <T>(file: string): T => JSON.parse(readFileSync(resolve(DATA_DIR, file), 'utf8')) as T

interface RawCategory { slug: string; name: string; icon: string | null; highlight?: boolean; children?: RawCategory[] }

// ---- Ürünler ----
export const products: Product[] = load<Product[]>('products.json').map((p) => {
  const fallback = productPlaceholder(p.imageKind, p.colors[0]?.value)
  return { ...p, image: resolveImage(p.image, fallback), gallery: resolveGallery(p.gallery[0] ?? p.image, fallback) }
})

export const toSummary = (p: Product): ProductSummary => ({
  id: p.id, slug: p.slug, name: p.name, sku: p.sku, price: p.price, oldPrice: p.oldPrice, image: p.image,
  type: p.type, inStock: p.inStock, brand: p.brand, rating: p.rating, reviewCount: p.reviewCount,
})

// ---- Kategoriler (menü ağacı + düz liste) ----
const rawCategories = load<{ menu: RawCategory[]; extraNames: Record<string, string> }>('categories.json')

function toCategory(node: RawCategory, parent: string | null): Category {
  return {
    slug: node.slug,
    name: node.name,
    icon: node.icon ? resolveImage(node.icon, placeholder('kategori')) : null,
    parent,
    highlight: node.highlight ?? false,
    children: (node.children ?? []).map((c) => toCategory(c, node.slug)),
  }
}
export const categoryTree: Category[] = rawCategories.menu.map((n) => toCategory(n, null))

export const categoryIndex = new Map<string, Category>()
function walk(nodes: Category[]): void {
  for (const n of nodes) {
    if (!categoryIndex.has(n.slug)) categoryIndex.set(n.slug, n)
    walk(n.children)
  }
}
walk(categoryTree)
for (const [slug, name] of Object.entries(rawCategories.extraNames)) {
  categoryIndex.set(slug, { slug, name, icon: null, parent: null, children: categoryTree })
}

export const menu: MenuItem[] = categoryTree.map(function toMenu(c: Category): MenuItem {
  return {
    slug: c.slug, name: c.name, link: `/kategori/${c.slug}`, icon: c.icon, highlight: c.highlight,
    children: c.children.length ? c.children.map(toMenu) : undefined,
  }
})

// ---- Marka, kampanya, banner ve içerik ----
export const brands: Brand[] = load<Omit<Brand, 'productCount'>[]>('brands.json').map((b) => ({
  ...b,
  logo: resolveImage(b.logo, placeholder('marka')),
  banner: resolveImage(b.banner, placeholder('banner')),
  productCount: products.filter((p) => p.brand === b.slug).length,
}))

export const campaigns: Campaign[] = load<Campaign[]>('campaigns.json').map((c) => ({
  ...c, banner: resolveImage(c.banner, placeholder('banner')),
}))

export const banners: Banner[] = load<Banner[]>('banners.json').map((b) => ({
  ...b, image: resolveImage(b.image, placeholder('banner')),
}))

export const stores: StoreLocation[] = load<StoreLocation[]>('stores.json').map((s) => ({
  ...s, image: resolveImage(s.image, placeholder('magaza')),
}))

export const faq = load<FaqItem[]>('faq.json')
export const shippingMethods = load<ShippingMethod[]>('shipping-methods.json')

const rawPages = load<Record<string, { title: string; blocks: string[] }>>('pages.json')
export const infoPages: InfoPage[] = Object.entries(rawPages).map(([slug, p]) => ({
  slug, title: p.title, blocks: p.blocks, updatedAt: '2026-12-19',
}))

// Forma şablonlarının görseli yoksa gösterilecek renkli yer tutucu (şablon id → forma rengi)
const TEMPLATE_COLORS: Record<number, string> = { 9001: 'yesil', 9002: 'beyaz', 9003: 'yesil' }
export const jerseyTemplates: JerseyTemplate[] = load<JerseyTemplate[]>('jersey-templates.json').map((t) => {
  const fallback = productPlaceholder('forma', TEMPLATE_COLORS[t.id])
  return { ...t, image: resolveImage(t.image, fallback), back: resolveImage(t.back, fallback) }
})

const rawAbout = load<AboutContent>('about.json')
export const about: AboutContent = {
  ...rawAbout,
  blocks: rawAbout.blocks.map((b) => ({ ...b, image: b.image ? resolveImage(b.image, placeholder('magaza')) : null })),
  stats: rawAbout.stats.map((s) => ({ ...s, image: resolveImage(s.image, placeholder('magaza')) })),
}
