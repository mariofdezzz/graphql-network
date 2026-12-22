import type { GqlRequest } from '@/types/gql-request'
import { faker } from '@faker-js/faker'
import type { Ref } from 'vue'

export function useMockRequests(requests: Ref<GqlRequest[]>) {
  requests.value = faker.helpers.multiple(
    () =>
      ({
        id: faker.string.uuid(),
        operation: faker.string.fromCharacters([
          'query',
          'mutation',
          'subscription',
          'unkown',
        ]) as GqlRequest['operation'],
        name: faker.database.column(),
        startedAt: Number(faker.date.recent()),
        url: faker.internet.url(),
        method: faker.string.fromCharacters(['POST']),
        transport: faker.string.fromCharacters([
          'http',
          'ws',
          'sse',
        ]) as GqlRequest['transport'],
      }) satisfies GqlRequest,
    {
      count: 100,
    },
  )
}
