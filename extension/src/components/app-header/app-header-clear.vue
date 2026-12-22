<script setup lang="ts">
defineEmits<{
  (e: 'clear', value: void): void
}>()
</script>

<template>
  <button
    :title="$t('tooltips.clear')"
    class="h-6.5 w-6.5 grid place-items-center rounded-full hover:bg-elevated active:bg-accented"
    @click="$emit('clear')"
  >
    <UIcon name="jam:stop-sign" size="17" />
  </button>
</template>
