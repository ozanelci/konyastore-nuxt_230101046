<script setup lang="ts">
// Eşleşmeyen tüm adresler: 404 hatası fırlatılır, error.vue "Sayfa bulunamadı" ekranını gösterir
throw createError({ statusCode: 404, statusMessage: 'Sayfa bulunamadı', fatal: true })
</script>

<template>
  <div />
</template>
