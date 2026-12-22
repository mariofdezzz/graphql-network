<script setup lang="ts">
import { storeToRefs } from 'pinia'
import AppHeader from './components/app-header.vue'
import SharedTable from './components/shared/shared-table.vue'
import { useNetworkStore } from './stores/network.ts'

const networkStore = useNetworkStore()
const { requests } = storeToRefs(networkStore)
</script>

<template>
  <UApp>
    <div class="h-full flex flex-col">
      <AppHeader />

      <SharedTable :data="requests" class="flex-1" />
    </div>
    <!-- <UTable :data="requests" sticky class="h-full" @select="onSelect" /> -->
  </UApp>
</template>
