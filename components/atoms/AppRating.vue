<script setup lang="ts">
// Salt okunur gösterim veya (editable) puan seçimi
const model = defineModel<number>({ default: 0 })
const props = withDefaults(defineProps<{ editable?: boolean; size?: number }>(), { editable: false, size: 16 })
const hover = ref(0)
const LABELS = ['Kötü', 'İyi değil', 'Ortalama', 'İyi', 'Mükemmel']
const filled = (n: number) => n <= (hover.value || Math.round(model.value))
</script>

<template>
  <div v-if="props.editable" class="stars" role="radiogroup" aria-label="Derecelendirme">
    <button
      v-for="n in 5" :key="n" type="button" role="radio" :aria-checked="model === n" :aria-label="LABELS[n - 1]" :title="LABELS[n - 1]"
      @mouseenter="hover = n" @mouseleave="hover = 0" @click="model = n"
    >
      <AppIcon name="star" :size="props.size" :stroke-width="1.2" :filled="filled(n)" />
    </button>
  </div>
  <div v-else class="stars" role="img" :aria-label="`5 üzerinden ${model} puan`">
    <AppIcon v-for="n in 5" :key="n" name="star" :size="props.size" :stroke-width="1.2" :filled="filled(n)" />
  </div>
</template>
