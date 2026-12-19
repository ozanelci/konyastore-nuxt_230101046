<script setup lang="ts">
const props = defineProps<{ page: number; totalPages: number }>()
const emit = defineEmits<{ change: [page: number] }>()
// Çok sayfada 1 … 4 5 6 … 12 biçiminde kısaltılır
const pages = computed<Array<number | '…'>>(() => {
  const { page, totalPages } = props
  const out: Array<number | '…'> = []
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - page) <= 1) out.push(p)
    else if (out[out.length - 1] !== '…') out.push('…')
  }
  return out
})
</script>

<template>
  <nav v-if="props.totalPages > 1" class="pagination" aria-label="Ürün sayfaları">
    <button v-if="props.page > 1" @click="emit('change', props.page - 1)">Geri</button>
    <template v-for="(p, i) in pages" :key="i">
      <span v-if="p === '…'" class="pagination__gap">…</span>
      <button v-else :class="{ 'is-current': p === props.page }" :aria-current="p === props.page ? 'page' : undefined" @click="emit('change', p)">{{ p }}</button>
    </template>
    <button v-if="props.page < props.totalPages" class="next" @click="emit('change', props.page + 1)">İleri</button>
  </nav>
</template>
