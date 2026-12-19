<script setup lang="ts">
import type { Banner } from '~/types'

// Banner slider: 4 sn'de bir otomatik geçiş, oklarla elle geçişte otomatik oynatma durur
const props = defineProps<{ slides: Banner[] }>()
const index = ref(0)
const paused = ref(false)
let timer: ReturnType<typeof setInterval> | undefined

function start() {
  stop()
  if (props.slides.length > 1) timer = setInterval(() => { index.value = (index.value + 1) % props.slides.length }, 4000)
}
function stop() { if (timer) clearInterval(timer) }
function go(delta: number) {
  paused.value = true
  stop()
  index.value = (index.value + delta + props.slides.length) % props.slides.length
}
onMounted(start)
onBeforeUnmount(stop)
</script>

<template>
  <section v-if="props.slides.length" class="banner-slider" aria-roledescription="carousel" aria-label="Kampanya bannerları">
    <div class="banner-slider__track" :style="{ transform: `translateX(-${index * 100}%)` }">
      <NuxtLink v-for="(s, k) in props.slides" :key="s.id" :to="s.link" class="banner-slider__slide" :aria-hidden="k !== index" :tabindex="k === index ? 0 : -1">
        <AppImage :src="s.image" :alt="s.title" />
        <span class="banner-slider__caption"><b>{{ s.title }}</b><small>{{ s.subtitle }}</small></span>
      </NuxtLink>
    </div>
    <button class="banner-slider__nav prev" aria-label="Önceki slayt" @click="go(-1)"><AppIcon name="chevron-left" :size="30" /></button>
    <button class="banner-slider__nav next" aria-label="Sonraki slayt" @click="go(1)"><AppIcon name="chevron-right" :size="30" /></button>
  </section>
</template>
