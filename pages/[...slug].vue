<script setup lang="ts">
// Eşleşmeyen tüm adresler: 404 hatası fırlatılır, error.vue "Sayfa bulunamadı" ekranını gösterir
throw pageError({ statusCode: 404 }, 'Aradığınız sayfa bulunamadı.')
</script>

<template>
  <div />
</template>
