<script setup lang="ts" generic="T extends { id: string }">
import { SplitterGroup, SplitterPanel, SplitterResizeHandle } from 'reka-ui'
import { ref } from 'vue'

defineProps<{
  data: T[]
}>()

const activeRow = ref<number>()
const selectedRow = ref(false)

function select(index: number) {
  activeRow.value = index
  selectedRow.value = true
}

function focusPrevious(event: KeyboardEvent) {
  if (activeRow.value === undefined) return

  const target = event.target as HTMLDivElement
  const previous = target.previousElementSibling as HTMLDivElement | null

  if (previous) {
    activeRow.value = activeRow.value - 1
    previous.focus()
  }
}

function focusNext(event: KeyboardEvent) {
  if (activeRow.value === undefined) return

  const target = event.target as HTMLDivElement
  const next = target.nextElementSibling as HTMLDivElement | null

  if (next) {
    activeRow.value = activeRow.value + 1
    next.focus()
  }
}
</script>

<template>
  <div class="overflow-auto relative">
    <div class="overflow-auto h-full">
      <table class="w-full table-fixed" role="grid" aria-label="">
        <thead class="sticky top-0">
          <tr>
            <th scope="col">Id</th>
            <th scope="col">Operation</th>
            <th scope="col">Name</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="(row, index) in data"
            :key="row.id"
            role="row"
            :tabindex="activeRow === index ? '0' : '-1'"
            :aria-selected="activeRow === index && selectedRow"
            @click="select(index)"
            @keydown.up.prevent="focusPrevious($event)"
            @keydown.down.prevent="focusNext($event)"
            @keydown.enter.prevent="select(index)"
          >
            <td role="gridcell">{{ row.id }}</td>
            <td role="gridcell">{{ row.operation }}</td>
            <td role="gridcell">{{ row.name }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <SplitterGroup
      :id="'table-splitter'"
      direction="horizontal"
      class="absolute top-0 h-full w-full pointer-events-none"
    >
      <SplitterPanel id="id" :minSize="30" sizeUnit="px" />

      <SplitterResizeHandle :id="'id-resize-handle'" />

      <SplitterPanel id="operation" :minSize="30" sizeUnit="px" />

      <SplitterResizeHandle :id="'operation-resize-handle'" />

      <SplitterPanel id="name" :minSize="30" sizeUnit="px" />
    </SplitterGroup>
  </div>
</template>
