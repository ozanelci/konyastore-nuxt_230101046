<script setup lang="ts">
// Giriş modalı: yorum yazma, favori senkronu gibi giriş gerektiren yerlerden açılır
const ui = useUiStore()
</script>

<template>
  <ModalShell :open="ui.activeModal === 'login'" title="Giriş Yap" @close="ui.closeModal()">
    <LoginForm @done="ui.closeModal()" />
    <p class="small">Hesabınız yok mu? <NuxtLink to="/kayit" class="link-primary" @click="ui.closeModal()">Üye olun</NuxtLink></p>
  </ModalShell>
</template>
