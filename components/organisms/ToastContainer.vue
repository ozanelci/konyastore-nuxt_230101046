<script setup lang="ts">
const ui = useUiStore()
</script>

<template>
  <div class="toast-stack" aria-live="polite">
    <TransitionGroup name="toast">
      <div v-for="t in ui.toasts" :key="t.id" class="toast" :class="`toast--${t.type}`" role="status">
        <AppIcon :name="t.type === 'success' ? 'check-circle' : t.type === 'error' ? 'alert' : 'info'" />
        {{ t.message }}
        <button class="toast__close" aria-label="Bildirimi kapat" @click="ui.dismissToast(t.id)"><AppIcon name="x" :size="14" /></button>
      </div>
    </TransitionGroup>
  </div>
</template>
