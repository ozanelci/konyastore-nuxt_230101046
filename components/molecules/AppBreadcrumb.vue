<script setup lang="ts">
import type { BreadcrumbItem } from '~/types'

const props = withDefaults(defineProps<{ items: BreadcrumbItem[]; homeLabel?: string }>(), { homeLabel: 'Ana Sayfa' })
</script>

<template>
  <nav class="breadcrumb" aria-label="Breadcrumb">
    <ol>
      <li><NuxtLink to="/">{{ props.homeLabel }}</NuxtLink></li>
      <li v-for="(it, i) in props.items" :key="i">
        <AppIcon name="chevron-right" :size="11" :stroke-width="2" />
        <NuxtLink v-if="it.to && i < props.items.length - 1" :to="it.to">{{ it.label }}</NuxtLink>
        <span v-else aria-current="page">{{ it.label }}</span>
      </li>
    </ol>
  </nav>
</template>
