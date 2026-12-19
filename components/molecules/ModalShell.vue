<script setup lang="ts">
// Ortak modal kabuğu: karartma, ortalanmış kutu, Esc ile kapatma, gövde kaydırmasını kilitleme
const props = withDefaults(defineProps<{ open: boolean; title?: string; wide?: boolean }>(), { title: undefined, wide: false })
const emit = defineEmits<{ close: [] }>()
const titleId = useId()

function onKey(e: KeyboardEvent) { if (e.key === 'Escape') emit('close') }
watch(() => props.open, (open) => {
  if (import.meta.server) return
  document.body.style.overflow = open ? 'hidden' : ''
  if (open) window.addEventListener('keydown', onKey)
  else window.removeEventListener('keydown', onKey)
}, { immediate: true })
onBeforeUnmount(() => { if (import.meta.client) { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' } })
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="props.open" class="modal" role="dialog" aria-modal="true" :aria-labelledby="props.title ? titleId : undefined" @click.self="emit('close')">
        <div class="modal__box" :class="{ 'modal__box--wide': props.wide }">
          <AppCloseButton class="modal__close" :size="20" @click="emit('close')" />
          <h3 v-if="props.title" :id="titleId">{{ props.title }}</h3>
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
