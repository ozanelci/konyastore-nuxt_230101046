<!-- Template: giriş, kayıt ve şifre sıfırlama için sade yerleşim (yalnızca logo ve ortalanmış kart) -->
<template>
  <div class="layout layout--auth">
    <header class="auth-header"><AppLogo /></header>
    <main id="main" class="auth-main"><div class="auth-card"><slot /></div></main>
    <footer class="auth-footer small muted">
      <NuxtLink to="/">Alışverişe dön</NuxtLink> ·
      <NuxtLink to="/sayfa/gizlilik-politikasi">Gizlilik Politikası</NuxtLink> ·
      <NuxtLink to="/sikca-sorulan-sorular">Yardım</NuxtLink>
    </footer>
  </div>
</template>
