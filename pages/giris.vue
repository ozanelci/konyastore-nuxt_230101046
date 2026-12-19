<script setup lang="ts">
// Giriş (CSR, auth layout): solda giriş, sağda üye ol formu (eski projedeki Hesabım misafir görünümü). Girişliyse guest middleware'i hesabım sayfasına yönlendirir.
definePageMeta({ layout: 'auth', middleware: ['guest'] })

const route = useRoute()
const back = computed(() => (typeof route.query.yonlendir === 'string' && route.query.yonlendir.startsWith('/') ? route.query.yonlendir : '/hesabim'))
const auth = useAuthStore()
// Giriş başarılı olunca dönüş adresine gidilir (formun "done" olayı modalı kapatmak için de kullanıldığından oturum izlenir)
watch(() => auth.isLoggedIn, (loggedIn) => { if (loggedIn) navigateTo(back.value, { replace: true }) })

useSeoMeta({ title: 'Giriş Yap', description: 'Konya Store hesabınıza giriş yapın.', robots: 'noindex' })
</script>

<template>
  <div>
    <p v-if="route.query.yonlendir" class="notice auth-notice">Devam etmek için lütfen giriş yapın veya üye olun.</p>
    <AuthPanels focus="login" />
  </div>
</template>
