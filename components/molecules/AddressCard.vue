<script setup lang="ts">
import type { Address, AddressInput } from '~/types'

const props = withDefaults(defineProps<{ address: Address | AddressInput; selectable?: boolean; selected?: boolean; actions?: boolean }>(), {
  selectable: false, selected: false, actions: true,
})
const emit = defineEmits<{ select: []; edit: []; remove: [] }>()
</script>

<template>
  <article class="address-card" :class="{ 'is-selected': props.selected, 'is-selectable': props.selectable }" @click="props.selectable && emit('select')">
    <header class="address-card__head">
      <b>{{ props.address.title }}</b>
      <AppBadge v-if="props.address.isDefault" tone="primary">Varsayılan</AppBadge>
    </header>
    <p>{{ props.address.firstName }} {{ props.address.lastName }}<br>{{ props.address.line1 }}<br>{{ props.address.district }} / {{ props.address.city }} {{ props.address.postalCode }}<br>{{ props.address.phone }}</p>
    <footer v-if="props.actions" class="address-card__actions">
      <button type="button" @click.stop="emit('edit')"><AppIcon name="edit" :size="13" /> Düzenle</button>
      <button type="button" @click.stop="emit('remove')"><AppIcon name="trash" :size="13" /> Sil</button>
    </footer>
  </article>
</template>
