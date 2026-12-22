<script setup lang="ts">
import { ref } from 'vue'

const settingsOpen = ref(false)
</script>

<template>
  <button
    :title="$t('settings')"
    class="h-6.5 w-6.5 grid place-items-center rounded-full hover:bg-elevated active:bg-accented"
    @click="settingsOpen = true"
  >
    <UIcon name="mdi:cog-outline" />
  </button>

  <!-- <AppSettings v-model:open="settingsOpen" /> -->
</template>
