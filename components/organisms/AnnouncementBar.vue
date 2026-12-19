<script setup lang="ts">
const ui = useUiStore()
</script>

<template>
  <div v-if="ui.announcementOpen" class="announcement">
    <p>{{ SITE.announcement }}</p>
    <button aria-label="Kapat" @click="ui.announcementOpen = false"><AppIcon name="x" :size="14" :stroke-width="3" /></button>
  </div>
</template>
