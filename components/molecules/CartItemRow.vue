<script setup lang="ts">
import type { CartItem } from '~/types'

// Mini sepet satırı: görsel, ad, varyant, adet seçici ve kaldır butonu
const props = defineProps<{ item: CartItem }>()
const emit = defineEmits<{ quantity: [qty: number]; remove: []; navigate: [] }>()
const url = computed(() => (props.item.slug ? `/urun/${props.item.slug}` : '/forma-tasarla'))
const qty = computed({ get: () => props.item.quantity, set: (v: number) => emit('quantity', v) })
</script>

<template>
  <li class="mini-line">
    <NuxtLink :to="url" class="mini-line__img" @click="emit('navigate')"><AppImage :src="props.item.image" ratio="3 / 4" /></NuxtLink>
    <div class="mini-line__info">
      <NuxtLink :to="url" class="mini-line__name" @click="emit('navigate')">{{ props.item.name }}</NuxtLink>
      <small v-if="props.item.color || props.item.size">{{ [props.item.color, props.item.size].filter(Boolean).join(' / ') }}</small>
      <small v-if="props.item.customPrint">Baskı: {{ props.item.customPrint.name }} / {{ props.item.customPrint.number }}</small>
      <div class="mini-line__row">
        <QuantitySelector v-model="qty" small />
        <b>{{ formatPrice(props.item.unitPrice * props.item.quantity) }}</b>
      </div>
    </div>
    <button class="mini-line__rm" aria-label="Ürünü kaldır" @click="emit('remove')"><AppIcon name="x" :size="14" /></button>
  </li>
</template>
