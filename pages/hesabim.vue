<script setup lang="ts">
// Hesap alanının üst rotası (iç içe rota): tüm alt sayfalar account layout'unda ve giriş zorunlu (auth middleware)
definePageMeta({ layout: 'account', middleware: ['auth'] })
useSeoMeta({ title: 'Hesabım', robots: 'noindex' })
</script>

<template>
  <NuxtPage />
</template>
