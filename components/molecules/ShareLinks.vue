<script setup lang="ts">
// Paylaşım bağlantıları (LinkedIn, Facebook, Twitter, Pinterest, WhatsApp).
// variant="rail": masaüstünde ürün özetinin sağındaki dikey sütun; "row": tablet/mobilde yatay satır.
const props = withDefaults(defineProps<{ url: string; variant?: 'rail' | 'row' }>(), { variant: 'row' })
const encoded = computed(() => encodeURIComponent(props.url))
</script>

<template>
  <div :class="props.variant === 'rail' ? 'share-rail' : 'share-row'" aria-label="Paylaş">
    <a :href="`https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`" target="_blank" rel="noopener" aria-label="LinkedIn'de paylaş"><AppIcon name="linkedin" :size="13" /></a>
    <a class="is-fb" :href="`https://www.facebook.com/sharer/sharer.php?u=${encoded}`" target="_blank" rel="noopener" aria-label="Facebook'ta paylaş"><AppIcon name="facebook" :size="13" /></a>
    <a :href="`https://twitter.com/intent/tweet?url=${encoded}`" target="_blank" rel="noopener" aria-label="Twitter'da paylaş"><AppIcon name="twitter" :size="13" /></a>
    <a :href="`https://pinterest.com/pin/create/button/?url=${encoded}`" target="_blank" rel="noopener" aria-label="Pinterest'te paylaş"><span class="pin">P</span></a>
    <a :href="`https://wa.me/?text=${encoded}`" target="_blank" rel="noopener" aria-label="WhatsApp'ta paylaş"><AppIcon name="chat" :size="13" /></a>
  </div>
</template>
