<!-- Template: üyelik sayfaları (giriş, kayıt, parola sıfırlama). Eski projedeki "Hesabım" misafir görünümü gibi
     header + "Hesabım" başlığı + dar içerik alanı + footer; içerik alanı ortak "Hesabım" çerçevesiyle gelir. -->
<template>
  <div class="layout layout--auth">
    <a href="#main" class="skip-link">İçeriğe geç</a>
    <TheHeader />
    <MobileMenu />
    <main id="main" class="page-container">
      <PageHeader title="Hesabım" home-label="Anasayfa" />
      <div class="container auth-container"><slot /></div>
    </main>
    <TheFooter />
    <MiniCart />
    <CampaignPopup />
    <FloatingButtons />
  </div>
</template>
