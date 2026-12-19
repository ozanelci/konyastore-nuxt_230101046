<script setup lang="ts">
const props = withDefaults(defineProps<{ src: string; alt?: string; ratio?: string; contain?: boolean; eager?: boolean }>(), {
  alt: '', ratio: undefined, contain: false, eager: false,
})
// Dosya bulunamazsa genel yer tutucuya düşer (sayfa düzeni bozulmaz)
const failed = ref(false)
const current = computed(() => (failed.value ? '/img/placeholder/kategori.svg' : props.src))
watch(() => props.src, () => { failed.value = false })
</script>

<template>
  <img
    :src="current"
    :alt="props.alt"
    :style="{ aspectRatio: props.ratio, objectFit: props.contain ? 'contain' : 'cover' }"
    :loading="props.eager ? 'eager' : 'lazy'"
    decoding="async"
    @error="failed = true"
  >
</template>
