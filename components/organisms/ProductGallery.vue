<script setup lang="ts">
// Ürün galerisi: 2 sütunlu kare görsel ızgarası, tıklayınca klavye destekli lightbox
const props = defineProps<{ images: string[]; name: string }>()
const open = ref(-1)
function onKey(e: KeyboardEvent) {
  if (open.value < 0) return
  if (e.key === 'Escape') open.value = -1
  if (e.key === 'ArrowRight') open.value = (open.value + 1) % props.images.length
  if (e.key === 'ArrowLeft') open.value = (open.value - 1 + props.images.length) % props.images.length
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div class="gallery" :class="{ 'gallery--single': props.images.length === 1 }">
    <button v-for="(src, i) in props.images" :key="src + i" class="gallery__item" :aria-label="`${props.name} - Görsel ${i + 1}`" @click="open = i">
      <AppImage :src="src" :alt="i ? `${props.name} - Görsel ${i + 1}` : props.name" ratio="3 / 4" :eager="i === 0" />
    </button>
    <Teleport to="body">
      <div v-if="open >= 0" class="lightbox" role="dialog" aria-label="Ürün görseli" @click="open = -1">
        <button class="lightbox__close" aria-label="Kapat"><AppIcon name="x" :size="28" /></button>
        <div class="lightbox__img" @click.stop><AppImage :src="props.images[open] ?? ''" :alt="props.name" contain /></div>
        <p class="lightbox__count">{{ open + 1 }} / {{ props.images.length }}</p>
      </div>
    </Teleport>
  </div>
</template>
