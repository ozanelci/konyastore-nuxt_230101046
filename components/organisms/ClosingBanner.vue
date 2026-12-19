<script setup lang="ts">
import type { Banner } from '~/types'

const props = defineProps<{ banner: Banner | null }>()
</script>

<template>
  <section class="closing" :style="props.banner ? { '--bg': `url(${props.banner.image})` } : undefined">
    <div class="closing__inner">
      <h2 class="closing__title">{{ props.banner?.title ?? 'KENETLENME ZAMANI' }}</h2>
      <h2 class="closing__title closing__title--outline">{{ props.banner?.subtitle ?? 'TAKİP ET, DESTEK OL!' }}</h2>
      <h3 class="closing__text">Stadyumda, sokakta, sosyal medyada, <span>takımın her yerde!</span></h3>
      <ul class="closing__social">
        <li><a :href="SITE.social.instagram" aria-label="Instagram" target="_blank" rel="noopener"><AppIcon name="instagram" /></a></li>
        <li><a :href="SITE.social.facebook" aria-label="Facebook" target="_blank" rel="noopener"><AppIcon name="facebook" /></a></li>
        <li><a :href="SITE.social.x" aria-label="X" target="_blank" rel="noopener"><AppIcon name="twitter" /></a></li>
        <li><a :href="SITE.social.whatsapp" aria-label="WhatsApp" target="_blank" rel="noopener"><AppIcon name="chat" /></a></li>
      </ul>
    </div>
  </section>
</template>
