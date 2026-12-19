<script setup lang="ts">
// Header kullanıcı ikonu: üzerine gelince giriş paneli (girişliyse hesap kısayolları)
const auth = useAuthStore()
const open = ref(false)
async function logout() { await auth.logout(); open.value = false; useToast().info('Çıkış yapıldı.') }
</script>

<template>
  <div class="account-dd" @mouseenter="open = true" @mouseleave="open = false">
    <NuxtLink to="/hesabim" class="icon-btn" aria-label="Hesabım"><AppIcon name="user" :size="22" :stroke-width="1.4" /></NuxtLink>
    <div v-if="open" class="account-dd__panel hide-mobile">
      <div v-if="auth.isLoggedIn" class="account-dd__user">
        <p class="small muted">Merhaba, {{ auth.displayName }}</p>
        <NuxtLink to="/hesabim">Hesabım</NuxtLink>
        <NuxtLink to="/hesabim/siparislerim">Siparişlerim</NuxtLink>
        <NuxtLink to="/hesabim/favorilerim">Beğendiklerim</NuxtLink>
        <button @click="logout">Çıkış</button>
      </div>
      <template v-else>
        <h4 class="account-dd__title">Giriş Yap / Üye Ol</h4>
        <LoginForm compact @done="open = false" />
        <p class="account-dd__create">Hesabınız yok mu? <NuxtLink to="/kayit">Hesap oluştur</NuxtLink></p>
      </template>
    </div>
  </div>
</template>
