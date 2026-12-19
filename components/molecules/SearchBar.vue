<script setup lang="ts">
import type { SearchSuggestion } from '~/types'

// Arama kutusu: öneri verisi prop olarak gelir; sorgu değişimi ve arama olayları üst bileşene iletilir
const query = defineModel<string>({ default: '' })
const props = withDefaults(defineProps<{
  suggestions: SearchSuggestion | null
  loading?: boolean
  variant?: 'inline' | 'panel'
}>(), { loading: false, variant: 'inline' })
const emit = defineEmits<{ search: [term: string]; close: []; select: [] }>()

const focused = ref(false)
const input = ref<HTMLInputElement | null>(null)
const showDrop = computed(() => props.variant === 'panel' || (focused.value && query.value.trim().length >= 2))

onMounted(() => { if (props.variant === 'panel') input.value?.focus() })

function submit() {
  const term = query.value.trim()
  if (term.length < 2) return input.value?.focus()
  focused.value = false
  emit('search', term)
}
function onBlur() { setTimeout(() => { focused.value = false }, 180) }
</script>

<template>
  <div class="search" :class="`search--${props.variant}`">
    <form role="search" class="search__form" @submit.prevent="submit">
      <input
        ref="input" v-model="query" type="text" maxlength="60" placeholder="Ürün Arama" aria-label="Ürün Arama"
        @focus="focused = true" @blur="onBlur"
      >
      <button type="submit" aria-label="Ara"><AppIcon name="search" :size="20" /></button>
      <button v-if="props.variant === 'panel'" type="button" class="search__close" aria-label="Kapat" @click="emit('close')">
        <AppIcon name="x" :size="22" />
      </button>
    </form>
    <div v-if="showDrop" class="search__drop">
      <div v-if="query.trim().length < 2" class="search__popular">
        <h4>Popüler</h4>
        <button v-for="t in props.suggestions?.popular ?? []" :key="t" type="button" @click="emit('search', t)">{{ t }}</button>
      </div>
      <div v-else-if="props.loading" class="search__loading"><AppSpinner size="sm" /></div>
      <template v-else-if="props.suggestions && props.suggestions.products.length">
        <NuxtLink
          v-for="c in props.suggestions.categories" :key="c.slug" :to="`/kategori/${c.slug}`" class="search__cat" @click="emit('select')"
        >
          Kategori: <b>{{ c.name }}</b>
        </NuxtLink>
        <NuxtLink v-for="p in props.suggestions.products" :key="p.id" :to="`/urun/${p.slug}`" class="search__item" @click="emit('select')">
          <AppImage :src="p.image" ratio="3 / 4" />
          <span>{{ p.name }}</span>
          <b>{{ formatPrice(p.price) }}</b>
        </NuxtLink>
        <button type="button" class="search__all" @mousedown.prevent="submit">Tüm sonuçları gör</button>
      </template>
      <p v-else class="search__empty">Ürün bulunamadı.</p>
    </div>
  </div>
</template>
