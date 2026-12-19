<script setup lang="ts">
import type { MenuItem } from '~/types'

// Mobil/tablet tam ekran menü: "+" ile açılan alt menüler (eski projedeki davranış)
const catalog = useCatalogStore()
const ui = useUiStore()
const top = ref(0)
const openKeys = ref<string[]>([])
const toggle = (key: string) => { openKeys.value = openKeys.value.includes(key) ? openKeys.value.filter((k) => k !== key) : [...openKeys.value, key] }

watch(() => ui.mobileMenuOpen, (open) => {
  if (!open) return
  const header = document.querySelector('.site-header')
  if (header) top.value = Math.max(0, Math.round(header.getBoundingClientRect().bottom))
})
const flat = (items: MenuItem[] | undefined, depth: number, parent: string): Array<{ item: MenuItem; depth: number; key: string; parent: string }> =>
  (items ?? []).flatMap((item) => {
    const key = `${parent}/${item.slug}-${item.name}`
    return [{ item, depth, key, parent }, ...(openKeys.value.includes(key) ? flat(item.children, depth + 1, key) : [])]
  })
const rows = computed(() => flat(catalog.menu, 0, ''))
</script>

<template>
  <nav v-if="ui.mobileMenuOpen" class="mobile-menu" aria-label="Mobil menü" :style="{ top: `${top}px` }">
    <ul>
      <li v-for="r in rows" :key="r.key" class="m-item" :class="[`depth-${r.depth}`, { 'is-open': openKeys.includes(r.key) }]">
        <div class="m-item__row">
          <NuxtLink :to="r.item.link">{{ r.item.name }}</NuxtLink>
          <button v-if="r.item.children?.length" :aria-expanded="openKeys.includes(r.key)" :aria-label="`${r.item.name} alt menüsü`" @click="toggle(r.key)">
            <AppIcon :name="openKeys.includes(r.key) ? 'minus' : 'plus'" :size="22" :stroke-width="1.2" />
          </button>
        </div>
      </li>
      <li class="m-item depth-0"><div class="m-item__row"><NuxtLink to="/markalar">Markalar</NuxtLink></div></li>
      <li class="m-item depth-0"><div class="m-item__row"><NuxtLink to="/begendiklerim">Beğendiklerim</NuxtLink></div></li>
      <li class="m-item depth-0"><div class="m-item__row"><NuxtLink to="/hesabim">Hesabım</NuxtLink></div></li>
    </ul>
  </nav>
</template>
