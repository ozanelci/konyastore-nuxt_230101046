<script setup lang="ts">
import type { MenuItem } from '~/types'

const catalog = useCatalogStore()
const cart = useCartStore()
const favorites = useFavoritesStore()
const ui = useUiStore()
const route = useRoute()

// Menü SSR sırasında bir kez çekilir; Pinia durumu istemciye aktarılır
await useAsyncData('navigation', () => catalog.fetchNavigation().then(() => true))

const stuck = ref(false)
function onScroll() { stuck.value = window.scrollY > 200 }
onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }) })
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
watch(() => route.fullPath, () => ui.closeAll())

const menu = computed<MenuItem[]>(() => [...catalog.menu, { slug: 'markalar', name: 'Markalar', link: '/markalar', icon: null }])
</script>

<template>
  <AnnouncementBar />
  <div class="header-top hide-mobile">
    <div class="container header-top__inner">
      <ul class="header-top__social">
        <li><a :href="SITE.social.instagram" target="_blank" rel="noopener">Instagram</a></li>
        <li><a :href="SITE.social.x" target="_blank" rel="noopener">Twitter</a></li>
        <li><a :href="SITE.social.facebook" target="_blank" rel="noopener">Facebook</a></li>
      </ul>
      <ul class="header-top__links">
        <li v-for="l in SITE.topLinks" :key="l.label"><NuxtLink :to="l.to">{{ l.label }}</NuxtLink></li>
      </ul>
    </div>
  </div>

  <header class="site-header" :class="{ 'is-stuck': stuck }">
    <div class="container site-header__inner">
      <div class="site-header__mobile-left show-mobile">
        <button class="icon-btn" :class="{ 'is-close': ui.mobileMenuOpen }" :aria-label="ui.mobileMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'" :aria-expanded="ui.mobileMenuOpen" @click="ui.toggleMobileMenu()">
          <AppIcon :name="ui.mobileMenuOpen ? 'x' : 'menu'" :size="ui.mobileMenuOpen ? 26 : 30" :stroke-width="1.2" />
        </button>
        <button class="icon-btn" aria-label="Ürün Arama" @click="ui.openSearch()"><AppIcon name="search" :size="22" /></button>
      </div>

      <AppLogo class="site-header__logo" />

      <nav class="main-menu hide-tablet" aria-label="Ana menü">
        <ul>
          <li v-for="n in menu" :key="n.slug" class="menu-item" :class="{ 'has-sub': n.children, 'menu-item--highlight': n.highlight }">
            <NuxtLink :to="n.link" active-class="active">{{ n.name }}</NuxtLink>
            <ul v-if="n.children" class="sub-menu">
              <li v-for="c in n.children" :key="c.slug + c.name" :class="{ 'has-flyout': c.children }">
                <NuxtLink :to="c.link"><span>{{ c.name }}</span><AppIcon v-if="c.children" name="chevron-right" :size="14" /></NuxtLink>
                <ul v-if="c.children" class="sub-menu">
                  <li v-for="g in c.children" :key="g.slug + g.name"><NuxtLink :to="g.link"><span>{{ g.name }}</span></NuxtLink></li>
                </ul>
              </li>
            </ul>
          </li>
        </ul>
      </nav>

      <div class="site-header__right">
        <div class="header-search hide-mobile"><SiteSearch /></div>
        <button class="icon-btn only-tablet" aria-label="Menü" :aria-expanded="ui.mobileMenuOpen" @click="ui.toggleMobileMenu()">
          <AppIcon :name="ui.mobileMenuOpen ? 'x' : 'menu'" :size="ui.mobileMenuOpen ? 24 : 26" :stroke-width="1.2" />
        </button>
        <AccountDropdown />
        <NuxtLink to="/begendiklerim" class="icon-btn hide-mobile" aria-label="Beğendiklerim">
          <AppIcon name="heart" :size="22" :stroke-width="1.4" />
          <span v-if="favorites.count > 0" class="count">{{ favorites.count }}</span>
        </NuxtLink>
        <button class="icon-btn icon-btn--cart" aria-label="Sepet" @click="ui.openMiniCart()">
          <AppIcon name="cart" :size="22" :stroke-width="1.4" />
          <span class="count">{{ cart.count }}</span>
        </button>
      </div>
    </div>
  </header>

  <div v-if="ui.searchOpen" class="search-overlay" role="dialog" aria-label="Ürün Arama">
    <SiteSearch variant="panel" @close="ui.searchOpen = false" />
  </div>
</template>
