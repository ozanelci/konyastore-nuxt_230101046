<!-- Template (Atomic Design): header + içerik + footer. Veri içermez, yalnızca yerleşim ve slot sağlar. -->
<template>
  <div class="layout layout--default">
    <a href="#main" class="skip-link">İçeriğe geç</a>
    <TheHeader />
    <MobileMenu />
    <main id="main" class="page-container"><slot /></main>
    <TheFooter />
    <MiniCart />
    <CampaignPopup />
    <FloatingButtons />
  </div>
</template>
