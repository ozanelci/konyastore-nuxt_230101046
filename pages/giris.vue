<script setup lang="ts">
// Giriş (CSR, auth layout): Firebase e-posta/şifre girişi. Girişliyse guest middleware'i hesabım sayfasına yönlendirir.
definePageMeta({ layout: 'auth', middleware: ['guest'] })

const route = useRoute()
const back = computed(() => (typeof route.query.yonlendir === 'string' && route.query.yonlendir.startsWith('/') ? route.query.yonlendir : '/hesabim'))
const auth = useAuthStore()
// Giriş başarılı olunca dönüş adresine gidilir (formun "done" olayı modalı kapatmak için de kullanıldığından oturum izlenir)
watch(() => auth.isLoggedIn, (loggedIn) => { if (loggedIn) navigateTo(back.value, { replace: true }) })

useSeoMeta({ title: 'Giriş Yap', description: 'Konya Store hesabınıza giriş yapın.', robots: 'noindex' })
</script>

<template>
  <section>
    <h1 class="auth-card__title">Giriş Yap</h1>
    <p v-if="route.query.yonlendir" class="notice">Devam etmek için lütfen giriş yapın.</p>
    <LoginForm />
    <p class="auth-card__switch">Hesabınız yok mu? <NuxtLink :to="{ path: '/kayit', query: route.query }" class="link-underline">Üye olun</NuxtLink></p>
  </section>
</template>
