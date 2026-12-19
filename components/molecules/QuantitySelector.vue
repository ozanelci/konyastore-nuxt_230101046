<script setup lang="ts">
const model = defineModel<number>({ required: true })
const props = withDefaults(defineProps<{ min?: number; max?: number; small?: boolean }>(), { min: 1, max: 10, small: false })
const clamp = (n: number) => Math.max(props.min, Math.min(props.max, Number.isFinite(n) ? n : props.min))
function onInput(e: Event) { model.value = clamp(Number.parseInt((e.target as HTMLInputElement).value, 10)) }
</script>

<template>
  <div class="qty" :class="{ 'qty--small': props.small }">
    <button type="button" :disabled="model <= props.min" aria-label="Azalt" @click="model = clamp(model - 1)"><AppIcon name="minus" :size="14" /></button>
    <input type="number" inputmode="numeric" :min="props.min" :max="props.max" :value="model" aria-label="Adet" @change="onInput">
    <button type="button" :disabled="model >= props.max" aria-label="Artır" @click="model = clamp(model + 1)"><AppIcon name="plus" :size="14" /></button>
  </div>
</template>
