<script setup lang="ts">
const show = ref(false)
const onScroll = () => { show.value = window.scrollY > 500 }
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
</script>

<template>
  <a class="fab-chat" :href="SITE.social.whatsapp" target="_blank" rel="noopener" aria-label="WhatsApp"><AppIcon name="chat" :size="30" :stroke-width="1.8" /></a>
  <button class="back-top" :class="{ 'is-visible': show }" aria-label="Yukarı" @click="toTop"><AppIcon name="chevron-up" :size="14" :stroke-width="2.5" /></button>
</template>
