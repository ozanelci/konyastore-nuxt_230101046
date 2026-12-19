<script setup lang="ts">
const props = withDefaults(defineProps<{ label: string; active?: boolean }>(), { active: false })
const open = ref(false)
</script>

<template>
  <div class="dd" :class="{ 'is-open': open }" @mouseleave="open = false">
    <button type="button" class="dd__btn" :class="{ 'is-active': props.active }" :aria-expanded="open" @click="open = !open">
      {{ props.label }} <AppIcon name="chevron-down" :size="12" :stroke-width="2" />
    </button>
    <div v-if="open" class="dd__panel" @click="open = false"><slot /></div>
  </div>
</template>
