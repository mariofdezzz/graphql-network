import { useMockRequests } from '@/composables/use-mock-requests'
import type { GqlRequest } from '@/types/gql-request'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useNetworkStore = defineStore('network', () => {
  const requests = ref<GqlRequest[]>([])
  const filters = {
    name: ref(''),
    invertName: ref(false),
    types: ref([]),
  }
  const preserveLog = ref(false)

  useMockRequests(requests)

  return { requests, filters, preserveLog }
})
