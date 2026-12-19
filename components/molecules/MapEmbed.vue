<script setup lang="ts">
// Tıklayınca yüklenen harita: üçüncü taraf harita çerçevesi sayfa açılışında yüklenmez
// (sayfa hızlı açılır, konsol temiz kalır, ziyaretçi istemeden harita servisine istek gitmez)
const props = withDefaults(defineProps<{ query: string; title: string; extraClass?: string }>(), { extraClass: '' })
const loaded = ref(false)
const src = computed(() => `https://maps.google.com/maps?q=${encodeURIComponent(props.query)}&z=15&output=embed`)
const link = computed(() => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(props.query)}`)
</script>

<template>
  <iframe v-if="loaded" class="map-slot map-frame" :class="props.extraClass" :src="src" :title="props.title" loading="lazy" referrerpolicy="no-referrer-when-downgrade" />
  <div v-else class="map-slot map-placeholder" :class="props.extraClass">
    <AppIcon name="pin" :size="28" />
    <p>{{ props.title }}</p>
    <div class="map-placeholder__actions">
      <button type="button" class="btn btn--small" @click="loaded = true">Haritayı yükle</button>
      <a :href="link" target="_blank" rel="noopener" class="link-underline small">Google Haritalar'da aç</a>
    </div>
  </div>
</template>
