<script setup lang="ts">
import { useLocalStorage } from '@vueuse/core'
import { ref } from 'vue'
import AppHeaderClear from './app-header/app-header-clear.vue'
import AppHeaderFilter from './app-header/app-header-filter.vue'
import AppHeaderRecord from './app-header/app-header-record.vue'
import AppHeaderReportBug from './app-header/app-header-report-bug.vue'
import AppHeaderSettings from './app-header/app-header-settings.vue'

const recording = ref(true)

const filterActive = useLocalStorage('filterActive', false)
</script>

<template>
  <div class="flex gap-1.5 items-center border-b border-default px-1">
    <div class="flex gap-0.5 items-center">
      <AppHeaderRecord :recording />

      <AppHeaderClear @clear="undefined" />
    </div>

    <USeparator orientation="vertical" class="h-4" />

    <div class="flex gap-0.5 items-center">
      <AppHeaderFilter v-model:filter-active="filterActive" />
    </div>

    <USeparator orientation="vertical" class="h-4" />

    <AppHeaderPreserveLog />

    <div class="flex-1"></div>

    <USeparator orientation="vertical" class="h-4" />

    <AppHeaderReportBug />

    <AppHeaderSettings />
  </div>
</template>
