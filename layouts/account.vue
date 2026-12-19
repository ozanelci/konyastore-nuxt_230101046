<!-- Template: hesap alanı — header/footer + solda hesap menüsü, sağda alt sayfa içeriği -->
<template>
  <div class="layout layout--account">
    <a href="#main" class="skip-link">İçeriğe geç</a>
    <TheHeader />
    <MobileMenu />
    <main id="main" class="page-container">
      <PageHeader title="Hesabım" :show-title="false" />
      <div class="container">
        <div class="account-layout">
          <AccountSidebar />
          <div class="account-content"><slot /></div>
        </div>
      </div>
    </main>
    <TheFooter />
    <MiniCart />
    <CampaignPopup />
    <FloatingButtons />
  </div>
</template>
