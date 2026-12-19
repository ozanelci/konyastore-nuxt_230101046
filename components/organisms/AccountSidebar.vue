<script setup lang="ts">
// Hesap alanı yan menüsü (account layout)
const auth = useAuthStore()
const LINKS = [
  { to: '/hesabim', label: 'Profilim', icon: 'user' },
  { to: '/hesabim/siparislerim', label: 'Siparişlerim', icon: 'package' },
  { to: '/hesabim/adreslerim', label: 'Adreslerim', icon: 'pin' },
  { to: '/hesabim/favorilerim', label: 'Favorilerim', icon: 'heart' },
  { to: '/hesabim/yorumlarim', label: 'Yorumlarım', icon: 'star' },
] as const
async function logout() {
  await auth.logout()
  useToast().info('Çıkış yapıldı.')
  await navigateTo('/')
}
</script>

<template>
  <nav class="account-nav" aria-label="Hesap sayfaları">
    <p v-if="auth.user" class="account-nav__hello">Merhaba, <b>{{ auth.displayName }}</b></p>
    <NuxtLink v-for="l in LINKS" :key="l.to" :to="l.to" :exact-active-class="l.to === '/hesabim' ? 'router-link-active' : undefined" :class="{ 'is-exact': l.to === '/hesabim' }">
      <AppIcon :name="l.icon" :size="15" /> {{ l.label }}
    </NuxtLink>
    <button @click="logout"><AppIcon name="logout" :size="15" /> Çıkış</button>
  </nav>
</template>
