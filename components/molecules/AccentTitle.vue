<script setup lang="ts">
// "Bizimle İletişime Geçin!" gibi bir kelimesi dış hatlı başlıklar
const props = withDefaults(defineProps<{ before?: string; accent: string; after?: string; tag?: 'h1' | 'h2' | 'h3'; extraClass?: string }>(), {
  before: '', after: '', tag: 'h2', extraClass: '',
})
</script>

<template>
  <component :is="props.tag" class="accent-title" :class="props.extraClass">
    {{ props.before }} <span class="accent">{{ props.accent }}</span><template v-if="props.after">{{ " " + props.after }}</template>
  </component>
</template>
