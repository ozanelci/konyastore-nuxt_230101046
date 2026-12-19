<script setup lang="ts">
// Kayıt (CSR, auth layout): Firebase Auth hesabı + Firestore users/{uid} profil belgesi oluşturulur
definePageMeta({ layout: 'auth', middleware: ['guest'] })

const route = useRoute()
const back = computed(() => (typeof route.query.yonlendir === 'string' && route.query.yonlendir.startsWith('/') ? route.query.yonlendir : '/hesabim'))
const auth = useAuthStore()
// Giriş başarılı olunca dönüş adresine gidilir (formun "done" olayı modalı kapatmak için de kullanıldığından oturum izlenir)
watch(() => auth.isLoggedIn, (loggedIn) => { if (loggedIn) navigateTo(back.value, { replace: true }) })

useSeoMeta({ title: 'Üye Ol', description: 'Konya Store’a üye olun; siparişlerinizi, adreslerinizi ve favorilerinizi tek yerden yönetin.', robots: 'noindex' })
</script>

<template>
  <section>
    <h1 class="auth-card__title">Üye Ol</h1>
    <RegisterForm />
    <p class="auth-card__switch">Zaten üye misiniz? <NuxtLink :to="{ path: '/giris', query: route.query }" class="link-underline">Giriş yapın</NuxtLink></p>
  </section>
</template>
