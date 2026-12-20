<script setup lang="ts">
const props = withDefaults(defineProps<{
  src: string; alt?: string; ratio?: string; contain?: boolean; eager?: boolean
  /** Görselin ekranda kaplayacağı genişlik (srcset seçimi için), ör. "(max-width: 767px) 50vw, 25vw" */
  sizes?: string
  /** Sayfanın en büyük görseli (LCP): hemen ve öncelikli indirilir */
  priority?: boolean
}>(), {
  alt: '', ratio: undefined, contain: false, eager: false, sizes: '100vw', priority: false,
})
// Dosya bulunamazsa genel yer tutucuya düşer (sayfa düzeni bozulmaz)
const failed = ref(false)
const current = computed(() => (failed.value ? '/img/placeholder/kategori.svg' : props.src))
const srcset = computed(() => (failed.value ? undefined : imageSrcset(props.src)))
watch(() => props.src, () => { failed.value = false })
</script>

<template>
  <img
    :src="current"
    :srcset="srcset"
    :sizes="srcset ? props.sizes : undefined"
    :alt="props.alt"
    :style="{ aspectRatio: props.ratio, objectFit: props.contain ? 'contain' : 'cover' }"
    :loading="props.eager || props.priority ? 'eager' : 'lazy'"
    :fetchpriority="props.priority ? 'high' : undefined"
    decoding="async"
    @error="failed = true"
  >
</template>
