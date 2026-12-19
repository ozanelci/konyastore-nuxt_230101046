<script setup lang="ts">
// Tüm layout'larda ortak: bildirimler ve global modallar. Açık bir pencere varken sayfa kaydırması kilitlenir.
const ui = useUiStore()
watch(() => ui.anyOverlayOpen, (open) => { if (import.meta.client) document.body.style.overflow = open ? 'hidden' : '' })
// Başka sayfaya geçilince açık çekmece/menü/modal kapanır (ör. mini sepetten "Sepeti görüntüle")
const route = useRoute()
watch(() => route.path, () => ui.closeAll())
</script>

<template>
  <NuxtLoadingIndicator color="#13875a" />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <ToastContainer />
  <LoginModal />
  <QuickViewModal />
  <AddressModal />
</template>
