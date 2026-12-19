<script setup lang="ts">
import type { BreadcrumbItem } from '~/types'

const props = withDefaults(defineProps<{ title: string; crumbs?: BreadcrumbItem[]; homeLabel?: string; showTitle?: boolean }>(), {
  crumbs: undefined, homeLabel: 'Anasayfa', showTitle: true,
})
</script>

<template>
  <div class="page-header container">
    <AppBreadcrumb :items="props.crumbs ?? [{ label: props.title }]" :home-label="props.homeLabel" />
    <h1 v-if="props.showTitle" class="page-title">{{ props.title }}</h1>
  </div>
</template>
