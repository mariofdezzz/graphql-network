<script setup lang="ts">
import { useNetworkStore } from '@/stores/network'
import { computed } from 'vue'

const filterActive = defineModel('filterActive', { type: Boolean })

const networkStore = useNetworkStore()

const hasFilter = computed(
  () =>
    networkStore.filters.name.length > 0 ||
    networkStore.filters.invertName ||
    networkStore.filters.types.length > 0,
)
</script>

<template>
  <button
    :title="$t('tooltips.filter')"
    class="h-6.5 w-6.5 grid place-items-center rounded-full hover:bg-elevated active:bg-accented relative"
    :class="{ 'text-primary': hasFilter || filterActive }"
    @click="filterActive = !filterActive"
  >
    <UIcon
      v-if="filterActive"
      name="ic:baseline-filter-alt"
      class="text-primary"
    />

    <UIcon v-else name="ic:outline-filter-alt" />

    <span
      v-if="hasFilter"
      class="absolute bottom-1.5 right-1.25 h-1 w-1 rounded-full bg-primary"
    />
  </button>
</template>
