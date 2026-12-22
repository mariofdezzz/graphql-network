<script setup lang="ts">
const recording = defineModel('recording', { type: Boolean })
</script>

<template>
  <button
    :title="
      recording ? $t('appHeader.stopRecording') : $t('appHeader.recordNetwork')
    "
    class="h-6.5 w-6.5 grid place-items-center rounded-full hover:bg-elevated active:bg-accented"
    @click="recording = !recording"
  >
    <UIcon
      v-if="recording"
      name="fluent:record-stop-12-regular"
      class="text-error"
    />

    <UIcon v-else name="fluent:record-24-regular" />
  </button>
</template>
