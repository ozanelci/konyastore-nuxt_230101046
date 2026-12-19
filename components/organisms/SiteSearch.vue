<script setup lang="ts">
import type { SearchSuggestion } from '~/types'

// Arama organizması: SearchBar molekülüne API'den gelen önerileri (300 ms debounce) besler
const props = withDefaults(defineProps<{ variant?: 'inline' | 'panel' }>(), { variant: 'inline' })
const emit = defineEmits<{ close: [] }>()
const api = useApi()
const query = ref('')
const debounced = useDebounce(query, 300)
const suggestions = ref<SearchSuggestion | null>(null)
const loading = ref(false)

async function load(term: string) {
  loading.value = true
  try { suggestions.value = await api.getData<SearchSuggestion>('/search/suggestions', { q: term.trim() }) } catch { suggestions.value = null } finally { loading.value = false }
}
watch(debounced, (term) => load(term))
onMounted(() => load(''))

function search(term: string) {
  emit('close')
  navigateTo({ path: '/arama', query: { q: term } })
}
</script>

<template>
  <SearchBar v-model="query" :suggestions="suggestions" :loading="loading" :variant="props.variant" @search="search" @close="emit('close')" @select="emit('close')" />
</template>
